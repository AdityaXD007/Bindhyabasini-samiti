import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OfflineNotice, RichHtml } from "@/components/States";
import { getEventBySlug, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { formatDateRange, isLocale, localePath, pickText, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const [settings, res] = await Promise.all([getSiteSettings(), getEventBySlug(slug)]);
  const title = res.data ? pickText(res.data, "title", locale) : undefined;
  return buildPageMetadata({ locale, path: `/events/${slug}`, title, settings });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);

  const res = await getEventBySlug(slug);
  if (res.status === 404) notFound();

  const ev = res.data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <Link
        href={localePath(locale, "/events")}
        className="inline-flex items-center text-base font-semibold text-crimson hover:underline underline-offset-4"
      >
        ← {dict.events.backToList}
      </Link>

      {res.offline || !ev ? (
        <OfflineNotice dict={dict} />
      ) : (
        <article className="rounded-lg border border-border bg-surface overflow-hidden">
          {ev.image && (
            <div className="relative aspect-[16/9] bg-surface-muted">
              <Image
                src={ev.image}
                alt={pickText(ev, "title", locale)}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          )}
          <div className="p-6 sm:p-8 space-y-5">
            {ev.is_navadurga && (
              <span className="inline-block rounded bg-crimson text-white px-3 py-1 text-sm font-semibold">
                {dict.events.navadurgaBadge}
              </span>
            )}
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-crimson">
              {pickText(ev, "title", locale)}
            </h1>

            <dl className="grid gap-3 sm:grid-cols-2 rounded-md bg-surface-muted p-4 text-base">
              <div>
                <dt className="text-sm font-semibold text-ink-muted">{dict.events.dateLabel}</dt>
                <dd className="font-medium text-ink">
                  {formatDateRange(ev.start_date, ev.start_date_bs, ev.end_date, ev.end_date_bs, locale)}
                </dd>
              </div>
              {pickText(ev, "venue", locale) && (
                <div>
                  <dt className="text-sm font-semibold text-ink-muted">{dict.events.venueLabel}</dt>
                  <dd className="font-medium text-ink">{pickText(ev, "venue", locale)}</dd>
                </div>
              )}
            </dl>

            {pickText(ev, "description", locale) && (
              <div className="pt-2">
                <RichHtml html={pickText(ev, "description", locale)} className="text-lg" />
              </div>
            )}
          </div>
        </article>
      )}
    </div>
  );
}
