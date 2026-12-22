import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState, OfflineNotice, Pagination } from "@/components/States";
import { getActivities, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, localePath, pickText, type Locale } from "@/lib/i18n";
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
    path: "/activities",
    title: dict.activities.title,
    description: dict.activities.subtitle,
    settings,
  });
}

const CATEGORIES = ["", "social", "religious", "development", "other"] as const;

export default async function ActivitiesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);
  const { category = "", page: pageStr } = await searchParams;
  const page = Math.max(1, Number(pageStr) || 1);

  const res = await getActivities({ category: category || undefined, page });
  const items = res.data?.results ?? [];
  const totalCount = res.data?.count ?? 0;

  return (
    <div>
      <PageHeader title={dict.activities.title} subtitle={dict.activities.subtitle} />

      <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {res.offline && <OfflineNotice dict={dict} />}

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const href = cat
              ? localePath(locale, `/activities?category=${cat}`)
              : localePath(locale, "/activities");
            const label = cat ? dict.activities.categories[cat] : dict.activities.allCategories;
            return (
              <Link
                key={cat || "all"}
                href={href}
                className={`rounded-md px-4 py-2.5 text-base font-medium min-h-[44px] inline-flex items-center border ${
                  active
                    ? "bg-crimson text-white border-crimson"
                    : "bg-surface text-ink border-border hover:bg-crimson-soft"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {items.length === 0 ? (
          <EmptyState message={dict.activities.empty} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((act) => (
              <article
                key={act.id}
                className="rounded-lg border border-border bg-surface overflow-hidden flex flex-col"
              >
                {act.image && (
                  <div className="relative aspect-[16/10] bg-surface-muted">
                    <Image
                      src={act.image}
                      alt={pickText(act, "title", locale)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-xs font-semibold uppercase tracking-wide text-saffron">
                    {dict.activities.categories[act.category] ?? act.category}
                  </span>
                  <h2 className="mt-1 font-serif text-xl font-bold text-ink">
                    <Link href={localePath(locale, `/activities/${act.slug}`)} className="hover:text-crimson">
                      {pickText(act, "title", locale)}
                    </Link>
                  </h2>
                  {pickText(act, "summary", locale) && (
                    <p className="mt-2 text-base text-ink-muted flex-1">
                      {pickText(act, "summary", locale)}
                    </p>
                  )}
                  <Link
                    href={localePath(locale, `/activities/${act.slug}`)}
                    className="mt-4 inline-block text-base font-semibold text-crimson hover:underline underline-offset-4"
                  >
                    {dict.home.viewDetails} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <Pagination
          currentPage={page}
          totalCount={totalCount}
          locale={locale}
          dict={dict}
          buildHref={(p) => {
            const qs = new URLSearchParams();
            if (category) qs.set("category", category);
            if (p > 1) qs.set("page", String(p));
            const s = qs.toString();
            return localePath(locale, `/activities${s ? `?${s}` : ""}`);
          }}
        />
      </div>
    </div>
  );
}
