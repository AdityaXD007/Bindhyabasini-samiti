import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LightboxGallery } from "@/components/LightboxGallery";
import { EmptyState, OfflineNotice, RichHtml } from "@/components/States";
import { getAlbumBySlug, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { formatDate, isLocale, localePath, pickText, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const [settings, res] = await Promise.all([getSiteSettings(), getAlbumBySlug(slug)]);
  const title = res.data ? pickText(res.data, "title", locale) : undefined;
  return buildPageMetadata({ locale, path: `/gallery/${slug}`, title, settings });
}

export default async function AlbumDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);

  const res = await getAlbumBySlug(slug);
  if (res.status === 404) notFound();

  const album = res.data;
  const photos = album?.photos ?? [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <Link
        href={localePath(locale, "/gallery")}
        className="inline-flex items-center text-base font-semibold text-crimson hover:underline underline-offset-4"
      >
        ← {dict.gallery.backToList}
      </Link>

      {res.offline || !album ? (
        <OfflineNotice dict={dict} />
      ) : (
        <>
          <header className="space-y-2 border-b border-border pb-6">
            {album.date && (
              <p className="text-sm font-medium text-saffron">
                {formatDate(album.date, album.date_bs, locale)}
              </p>
            )}
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-crimson">
              {pickText(album, "title", locale)}
            </h1>
            {pickText(album, "description", locale) && (
              <RichHtml html={pickText(album, "description", locale)} className="text-lg text-ink-muted max-w-3xl" />
            )}
          </header>

          {photos.length === 0 ? (
            <EmptyState message={dict.gallery.emptyPhotos} />
          ) : (
            <LightboxGallery photos={photos} locale={locale} dict={dict} />
          )}
        </>
      )}
    </div>
  );
}
