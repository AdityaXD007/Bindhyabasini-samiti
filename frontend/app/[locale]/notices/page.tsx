import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState, OfflineNotice, Pagination } from "@/components/States";
import { getNotices, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { formatDate, formatFileSize, isLocale, localePath, pickText, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);
  const settings = await getSiteSettings();
  return buildPageMetadata({
    locale,
    path: "/notices",
    title: dict.notices.title,
    description: dict.notices.subtitle,
    settings,
  });
}

export default async function NoticesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; search?: string; page?: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);
  const { category = "", search = "", page: pageStr } = await searchParams;
  const page = Math.max(1, Number(pageStr) || 1);

  const res = await getNotices({
    category: category || undefined,
    search: search || undefined,
    page,
  });
  const notices = res.data?.results ?? [];
  const totalCount = res.data?.count ?? 0;

  const tabs = [
    { id: "", label: dict.notices.all },
    { id: "notice", label: dict.notices.notice },
    { id: "news", label: dict.notices.news },
  ];

  return (
    <div>
      <PageHeader title={dict.notices.title} subtitle={dict.notices.subtitle} />

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        {res.offline && <OfflineNotice dict={dict} />}

        {/* Filters + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = category === tab.id;
              const qs = new URLSearchParams();
              if (tab.id) qs.set("category", tab.id);
              if (search) qs.set("search", search);
              const qStr = qs.toString();
              return (
                <Link
                  key={tab.id || "all"}
                  href={localePath(locale, `/notices${qStr ? `?${qStr}` : ""}`)}
                  className={`rounded-md px-4 py-2.5 text-base font-medium min-h-[44px] inline-flex items-center border ${
                    active
                      ? "bg-crimson text-white border-crimson"
                      : "bg-surface text-ink border-border hover:bg-crimson-soft"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>

          <form action={localePath(locale, "/notices")} method="get" className="flex gap-2">
            {category && <input type="hidden" name="category" value={category} />}
            <label htmlFor="notice-search" className="sr-only">
              {dict.notices.searchPlaceholder}
            </label>
            <input
              id="notice-search"
              name="search"
              type="search"
              defaultValue={search}
              placeholder={dict.notices.searchPlaceholder}
              className="rounded-md border border-border bg-surface px-3.5 py-2 text-base text-ink min-h-[44px] w-full sm:w-64"
            />
            <button
              type="submit"
              className="rounded-md bg-crimson px-4 py-2 text-base font-medium text-white hover:bg-crimson-dark min-h-[44px] shrink-0"
            >
              {dict.notices.searchButton}
            </button>
          </form>
        </div>

        {notices.length === 0 ? (
          <EmptyState message={dict.notices.empty} />
        ) : (
          <ul className="space-y-4">
            {notices.map((notice) => (
              <li key={notice.id} className="rounded-lg border border-border bg-surface p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-sm text-ink-muted mb-2">
                  <time dateTime={notice.published_date}>
                    {formatDate(notice.published_date, notice.published_date_bs, locale)}
                  </time>
                  <span className="rounded bg-surface-muted px-2 py-0.5 text-xs font-medium text-ink">
                    {notice.category === "news" ? dict.notices.news : dict.notices.notice}
                  </span>
                  {notice.is_pinned && (
                    <span className="rounded bg-crimson text-white px-2 py-0.5 text-xs font-semibold">
                      {dict.notices.pinned}
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">
                  <Link href={localePath(locale, `/notices/${notice.slug}`)} className="hover:text-crimson">
                    {pickText(notice, "title", locale)}
                  </Link>
                </h2>

                {notice.attachments.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {notice.attachments.map((att) => {
                      const label = pickText(att, "label", locale) || dict.notices.downloadPdf;
                      const size = formatFileSize(att.size_bytes, locale);
                      return (
                        <a
                          key={att.id}
                          href={att.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-saffron-border/60 bg-saffron-light/60 px-3 py-1.5 text-sm font-medium text-crimson hover:bg-saffron-light"
                        >
                          <span aria-hidden="true">📄</span>
                          <span>{label}</span>
                          {size && <span className="text-ink-muted">({size})</span>}
                        </a>
                      );
                    })}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        <Pagination
          currentPage={page}
          totalCount={totalCount}
          locale={locale}
          dict={dict}
          buildHref={(p) => {
            const qs = new URLSearchParams();
            if (category) qs.set("category", category);
            if (search) qs.set("search", search);
            if (p > 1) qs.set("page", String(p));
            const s = qs.toString();
            return localePath(locale, `/notices${s ? `?${s}` : ""}`);
          }}
        />
      </div>
    </div>
  );
}
