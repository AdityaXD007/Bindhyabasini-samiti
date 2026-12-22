import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState, OfflineNotice, Pagination } from "@/components/States";
import { getEvents, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { formatDateRange, isLocale, localePath, pickText, type Locale } from "@/lib/i18n";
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
    path: "/events",
    title: dict.events.title,
    description: dict.events.subtitle,
    settings,
  });
}

export default async function EventsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ filter?: string; page?: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);
  const { filter = "all", page: pageStr } = await searchParams;
  const page = Math.max(1, Number(pageStr) || 1);

  const res = await getEvents({
    upcoming: filter === "upcoming",
    past: filter === "past",
    navadurga: filter === "navadurga",
    page,
  });
  const events = res.data?.results ?? [];
  const totalCount = res.data?.count ?? 0;

  const filters = [
    { id: "all", label: dict.events.all, href: localePath(locale, "/events") },
    { id: "upcoming", label: dict.events.upcoming, href: localePath(locale, "/events?filter=upcoming") },
    { id: "navadurga", label: dict.events.navadurga, href: localePath(locale, "/events?filter=navadurga") },
    { id: "past", label: dict.events.past, href: localePath(locale, "/events?filter=past") },
  ];

  return (
    <div>
      <PageHeader title={dict.events.title} subtitle={dict.events.subtitle} />

      <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {res.offline && <OfflineNotice dict={dict} />}

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <Link
                key={f.id}
                href={f.href}
                className={`rounded-md px-4 py-2.5 text-base font-medium min-h-[44px] inline-flex items-center border ${
                  active
                    ? "bg-crimson text-white border-crimson"
                    : "bg-surface text-ink border-border hover:bg-crimson-soft"
                }`}
              >
                {f.label}
              </Link>
            );
          })}
        </div>

        {events.length === 0 ? (
          <EmptyState message={dict.events.empty} />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {events.map((ev) => (
              <article
                key={ev.id}
                className={`rounded-lg border overflow-hidden flex flex-col bg-surface ${
                  ev.is_navadurga ? "border-saffron-border border-2" : "border-border"
                }`}
              >
                {ev.image && (
                  <div className="relative aspect-[16/9] bg-surface-muted">
                    <Image
                      src={ev.image}
                      alt={pickText(ev, "title", locale)}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-saffron">
                      {formatDateRange(ev.start_date, ev.start_date_bs, ev.end_date, ev.end_date_bs, locale)}
                    </span>
                    {ev.is_navadurga && (
                      <span className="rounded bg-crimson text-white px-2.5 py-0.5 text-xs font-semibold">
                        {dict.events.navadurgaBadge}
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-ink">
                    <Link href={localePath(locale, `/events/${ev.slug}`)} className="hover:text-crimson">
                      {pickText(ev, "title", locale)}
                    </Link>
                  </h2>
                  {pickText(ev, "venue", locale) && (
                    <p className="mt-2 text-base text-ink-muted">
                      <span className="font-medium">{dict.events.venueLabel}:</span>{" "}
                      {pickText(ev, "venue", locale)}
                    </p>
                  )}
                  <Link
                    href={localePath(locale, `/events/${ev.slug}`)}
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
            if (filter !== "all") qs.set("filter", filter);
            if (p > 1) qs.set("page", String(p));
            const s = qs.toString();
            return localePath(locale, `/events${s ? `?${s}` : ""}`);
          }}
        />
      </div>
    </div>
  );
}
