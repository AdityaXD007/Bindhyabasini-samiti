import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NepaliBorderStrip, NepaliDivider } from "@/components/NepaliOrnament";
import { EmptyState, OfflineNotice, RichHtml } from "@/components/States";
import { FALLBACK_SETTINGS, getHomeData, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import {
  formatDate,
  formatDateRange,
  isLocale,
  localePath,
  pickText,
  toDevanagariDigits,
  type Locale,
} from "@/lib/i18n";
import { resolveImageUrl } from "@/lib/media";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const settings = await getSiteSettings();
  return buildPageMetadata({ locale, path: "", settings });
}

function isSafeEmbedUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);

  const res = await getHomeData();
  const data = res.data;
  const settings = data?.settings ?? FALLBACK_SETTINGS;
  const siteName = pickText(settings, "name", locale) || dict.siteNameFallback;
  const tagline = pickText(settings, "tagline", locale);
  const intro = pickText(settings, "intro", locale);
  const address = pickText(settings, "address", locale) || dict.addressFallback;
  const officeHours = pickText(settings, "office_hours", locale);

  const heroSrc = resolveImageUrl(settings.hero_image, "hero");
  const introSrc = resolveImageUrl(settings.intro_image, "intro");
  const cardFallbackSrc = resolveImageUrl(null, "card");

  const notices = data?.latest_notices ?? [];
  const events = data?.upcoming_events ?? [];
  const activities = data?.featured_activities ?? [];
  const albums = data?.recent_albums ?? [];
  const navadurga = data?.navadurga_event ?? null;
  const hasMap = Boolean(settings.map_embed_url && isSafeEmbedUrl(settings.map_embed_url));

  return (
    <div>
      {/* 1. Full-width Hero with dark maroon overlay and crisp white text */}
      <section className="relative overflow-hidden bg-[#3d0a0a] text-white">
        <div className="absolute inset-0">
          <Image
            src={heroSrc}
            alt={siteName}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#380909]/92 via-[#5b1111]/75 to-[#380909]/45"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-saffron-border/70 bg-[#2c0707]/75 px-4 py-1 text-sm sm:text-base font-medium text-saffron-light mb-4">
              <span>{address}</span>
              <span aria-hidden="true">•</span>
              <span>{dict.home.establishedBadge}</span>
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight drop-shadow-xs">
              {siteName}
            </h1>
            {tagline && (
              <p className="mt-4 text-lg sm:text-xl text-white/95 max-w-2xl leading-relaxed">
                {tagline}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localePath(locale, "/notices")}
                className="inline-flex items-center rounded-md bg-saffron-light px-6 py-3 text-base font-bold text-crimson-dark hover:bg-white min-h-[48px] shadow-xs"
              >
                {dict.nav.notices}
              </Link>
              <Link
                href={localePath(locale, "/transparency")}
                className="inline-flex items-center rounded-md border-2 border-white/85 bg-[#2c0707]/60 px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-crimson-dark min-h-[48px]"
              >
                {dict.nav.transparency}
              </Link>
              <Link
                href={localePath(locale, "/about")}
                className="inline-flex items-center rounded-md border border-saffron-light/60 bg-transparent px-5 py-3 text-base font-medium text-saffron-light hover:bg-white/15 hover:text-white min-h-[48px]"
              >
                {dict.nav.about}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <NepaliBorderStrip />

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        {res.offline && <OfflineNotice dict={dict} />}

        {/* 2. Short Introduction with Photo */}
        <section
          aria-labelledby="intro-heading"
          className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs"
        >
          <div className="grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <span className="inline-block self-start rounded bg-crimson-soft text-crimson text-sm font-semibold px-3 py-0.5 mb-3">
                {dict.home.establishedBadge}
              </span>
              <h2 id="intro-heading" className="font-serif text-2xl sm:text-3xl font-bold text-crimson">
                {dict.nav.about}
              </h2>
              <div className="mt-4">
                {intro ? (
                  <RichHtml html={intro} className="text-lg text-ink" />
                ) : (
                  <p className="text-lg text-ink-muted">{dict.about.subtitle}</p>
                )}
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href={localePath(locale, "/about")}
                  className="inline-flex items-center rounded-md bg-crimson px-5 py-2.5 text-base font-semibold text-white hover:bg-crimson-dark min-h-[44px]"
                >
                  {dict.home.readMoreAbout} →
                </Link>
                <Link
                  href={localePath(locale, "/committee")}
                  className="inline-flex items-center rounded-md border border-crimson/40 bg-surface px-5 py-2.5 text-base font-semibold text-crimson hover:bg-crimson-soft min-h-[44px]"
                >
                  {dict.nav.committee}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-surface-muted border-t lg:border-t-0 lg:border-l border-border">
              <Image
                src={introSrc}
                alt={siteName}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <NepaliDivider />

        {/* 3. Latest Notices */}
        <section aria-labelledby="notices-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <div>
              <h2 id="notices-heading" className="font-serif text-2xl sm:text-3xl font-bold text-crimson">
                {dict.home.latestNotices}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/notices")}
              className="text-base font-semibold text-crimson hover:underline underline-offset-4"
            >
              {dict.home.allNotices} →
            </Link>
          </div>

          {notices.length === 0 ? (
            <EmptyState message={dict.home.noNotices} />
          ) : (
            <ul className="divide-y divide-border rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
              {notices.map((notice) => (
                <li key={notice.id} className="p-5 sm:p-6 hover:bg-crimson-soft/40">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
                        <time dateTime={notice.published_date} className="font-medium text-saffron">
                          {formatDate(notice.published_date, notice.published_date_bs, locale)}
                        </time>
                        <span className="rounded bg-surface-muted px-2 py-0.5 text-xs font-medium text-ink">
                          {notice.category === "news" ? dict.notices.news : dict.notices.notice}
                        </span>
                        {notice.is_pinned && (
                          <span className="rounded bg-crimson text-white px-2 py-0.5 text-xs font-semibold">
                            {dict.home.pinned}
                          </span>
                        )}
                      </div>
                      <Link
                        href={localePath(locale, `/notices/${notice.slug}`)}
                        className="block font-serif text-lg sm:text-xl font-bold text-ink hover:text-crimson"
                      >
                        {pickText(notice, "title", locale)}
                      </Link>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {notice.attachments.length > 0 && (
                        <a
                          href={notice.attachments[0].file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-saffron-border bg-saffron-light px-3 py-2 text-sm font-semibold text-crimson-dark hover:bg-crimson hover:text-white min-h-[40px]"
                        >
                          <span aria-hidden="true">📄</span>
                          <span>PDF ({notice.attachments.length})</span>
                        </a>
                      )}
                      <Link
                        href={localePath(locale, `/notices/${notice.slug}`)}
                        className="inline-flex items-center rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-semibold text-crimson hover:bg-crimson-soft min-h-[40px]"
                      >
                        {dict.home.viewDetails} →
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <NepaliDivider />

        {/* 4. Event Cards with Images (including Navadurga Mahotsav highlight) */}
        <section aria-labelledby="events-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h2 id="events-heading" className="font-serif text-2xl sm:text-3xl font-bold text-crimson">
              {dict.home.upcomingEvents}
            </h2>
            <Link
              href={localePath(locale, "/events")}
              className="text-base font-semibold text-crimson hover:underline underline-offset-4"
            >
              {dict.home.allEvents} →
            </Link>
          </div>

          {navadurga && !events.some((e) => e.id === navadurga.id) && (
            <div className="mb-6 rounded-xl border-2 border-saffron-border bg-saffron-light/60 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-block rounded bg-crimson text-white px-2.5 py-0.5 text-xs font-semibold mb-2">
                  {dict.home.navadurgaHighlight}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-crimson">
                  <Link href={localePath(locale, `/events/${navadurga.slug}`)} className="hover:underline">
                    {pickText(navadurga, "title", locale)}
                  </Link>
                </h3>
                <p className="mt-1 text-base text-ink">
                  {formatDateRange(
                    navadurga.start_date,
                    navadurga.start_date_bs,
                    navadurga.end_date,
                    navadurga.end_date_bs,
                    locale,
                  )}
                </p>
              </div>
              <Link
                href={localePath(locale, `/events/${navadurga.slug}`)}
                className="inline-flex items-center rounded-md bg-crimson px-5 py-2.5 text-base font-semibold text-white hover:bg-crimson-dark shrink-0 min-h-[44px]"
              >
                {dict.home.viewDetails} →
              </Link>
            </div>
          )}

          {events.length === 0 ? (
            <EmptyState message={dict.home.noEvents} />
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {events.map((ev) => (
                <article
                  key={ev.id}
                  className={`rounded-xl overflow-hidden flex flex-col bg-surface shadow-xs border ${
                    ev.is_navadurga ? "border-saffron-border border-2" : "border-border"
                  }`}
                >
                  <div className="relative aspect-[16/9] bg-surface-muted">
                    <Image
                      src={ev.image || cardFallbackSrc}
                      alt={pickText(ev, "title", locale)}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    {ev.is_navadurga && (
                      <span className="absolute top-3 left-3 rounded bg-crimson text-white px-3 py-1 text-xs font-semibold shadow-xs">
                        {dict.home.navadurgaHighlight}
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-sm font-semibold text-saffron">
                      {formatDateRange(
                        ev.start_date,
                        ev.start_date_bs,
                        ev.end_date,
                        ev.end_date_bs,
                        locale,
                      )}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-bold text-ink">
                      <Link href={localePath(locale, `/events/${ev.slug}`)} className="hover:text-crimson">
                        {pickText(ev, "title", locale)}
                      </Link>
                    </h3>
                    {pickText(ev, "venue", locale) && (
                      <p className="mt-2 text-base text-ink-muted flex-1">
                        <span className="font-medium text-ink">{dict.events.venueLabel}:</span>{" "}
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
        </section>

        <NepaliDivider />

        {/* 5. Activity Cards with Images */}
        <section aria-labelledby="activities-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h2 id="activities-heading" className="font-serif text-2xl sm:text-3xl font-bold text-crimson">
              {dict.home.featuredActivities}
            </h2>
            <Link
              href={localePath(locale, "/activities")}
              className="text-base font-semibold text-crimson hover:underline underline-offset-4"
            >
              {dict.home.allActivities} →
            </Link>
          </div>

          {activities.length === 0 ? (
            <EmptyState message={dict.home.noActivities} />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((act) => (
                <article
                  key={act.id}
                  className="rounded-xl border border-border bg-surface overflow-hidden flex flex-col shadow-xs"
                >
                  <div className="relative aspect-[16/10] bg-surface-muted">
                    <Image
                      src={act.image || cardFallbackSrc}
                      alt={pickText(act, "title", locale)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-xs font-semibold uppercase tracking-wide text-saffron">
                      {dict.activities.categories[act.category] ?? act.category}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-bold text-ink">
                      <Link href={localePath(locale, `/activities/${act.slug}`)} className="hover:text-crimson">
                        {pickText(act, "title", locale)}
                      </Link>
                    </h3>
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
        </section>

        <NepaliDivider />

        {/* 6. Gallery Preview */}
        <section aria-labelledby="gallery-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h2 id="gallery-heading" className="font-serif text-2xl sm:text-3xl font-bold text-crimson">
              {dict.home.galleryPreview}
            </h2>
            <Link
              href={localePath(locale, "/gallery")}
              className="text-base font-semibold text-crimson hover:underline underline-offset-4"
            >
              {dict.home.allGallery} →
            </Link>
          </div>

          {albums.length === 0 ? (
            <EmptyState message={dict.home.noGallery} />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {albums.slice(0, 3).map((album) => {
                const title = pickText(album, "title", locale);
                const countStr =
                  locale === "ne" ? toDevanagariDigits(album.photo_count) : String(album.photo_count);
                return (
                  <article
                    key={album.id}
                    className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs"
                  >
                    <Link href={localePath(locale, `/gallery/${album.slug}`)} className="block group">
                      <div className="relative aspect-[4/3] bg-surface-muted">
                        <Image
                          src={album.cover_image || cardFallbackSrc}
                          alt={title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-serif text-xl font-bold text-ink group-hover:text-crimson">
                          {title}
                        </h3>
                        <div className="mt-2 flex items-center justify-between text-sm text-ink-muted">
                          <span>{formatDate(album.date, album.date_bs, locale)}</span>
                          <span className="font-medium text-crimson">
                            {countStr} {dict.gallery.photosCount}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <NepaliDivider />

        {/* 7. Contact Strip with Map */}
        <section
          aria-labelledby="contact-strip-heading"
          className="rounded-xl border-2 border-crimson/20 bg-surface overflow-hidden shadow-xs"
        >
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4">
              <h2 id="contact-strip-heading" className="font-serif text-2xl sm:text-3xl font-bold text-crimson">
                {dict.home.contactStripTitle}
              </h2>
              <dl className="space-y-2.5 text-base">
                <div>
                  <dt className="text-sm font-semibold text-ink-muted">{dict.contact.addressLabel}</dt>
                  <dd className="font-medium text-ink">{address}</dd>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <dt className="text-sm font-semibold text-ink-muted">{dict.contact.phoneLabel}</dt>
                    <dd className="text-ink">
                      {settings.phone ? (
                        <a href={`tel:${settings.phone}`} className="text-crimson hover:underline">
                          {settings.phone}
                        </a>
                      ) : (
                        <span className="text-ink-muted">{dict.contact.toBeAdded}</span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-ink-muted">{dict.contact.emailLabel}</dt>
                    <dd className="text-ink">
                      {settings.email ? (
                        <a href={`mailto:${settings.email}`} className="text-crimson hover:underline">
                          {settings.email}
                        </a>
                      ) : (
                        <span className="text-ink-muted">{dict.contact.toBeAdded}</span>
                      )}
                    </dd>
                  </div>
                </div>
                {officeHours && (
                  <div>
                    <dt className="text-sm font-semibold text-ink-muted">{dict.contact.officeHoursLabel}</dt>
                    <dd className="text-ink">{officeHours}</dd>
                  </div>
                )}
              </dl>
              <div className="pt-2">
                <Link
                  href={localePath(locale, "/contact")}
                  className="inline-flex items-center rounded-md bg-crimson px-5 py-3 text-base font-semibold text-white hover:bg-crimson-dark min-h-[48px]"
                >
                  {dict.home.contactStripCta} →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-surface-muted border-t lg:border-t-0 lg:border-l border-border min-h-[260px] flex items-center justify-center p-4">
              {hasMap ? (
                <iframe
                  src={settings.map_embed_url}
                  title={dict.contact.mapHeading}
                  className="h-full min-h-[260px] w-full rounded-lg border border-border"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="w-full h-full min-h-[240px] rounded-lg border border-dashed border-crimson/35 bg-surface p-6 flex flex-col items-center justify-center text-center">
                  <span className="inline-block rounded bg-saffron-light border border-saffron-border/60 px-3 py-0.5 text-xs font-bold text-crimson-dark mb-3">
                    SAMPLE MAP
                  </span>
                  <p className="font-serif text-lg font-bold text-crimson">{address}</p>
                  <p className="mt-1 text-sm text-ink-muted max-w-sm">{dict.contact.mapPlaceholder}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
