import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState, OfflineNotice, Pagination } from "@/components/States";
import { getAlbums, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import {
  formatDate,
  isLocale,
  localePath,
  pickText,
  toDevanagariDigits,
  type Locale,
} from "@/lib/i18n";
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
    path: "/gallery",
    title: dict.gallery.title,
    description: dict.gallery.subtitle,
    settings,
  });
}

export default async function GalleryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);
  const { page: pageStr } = await searchParams;
  const page = Math.max(1, Number(pageStr) || 1);

  const res = await getAlbums({ page });
  const albums = res.data?.results ?? [];
  const totalCount = res.data?.count ?? 0;

  return (
    <div>
      <PageHeader title={dict.gallery.title} subtitle={dict.gallery.subtitle} />

      <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {res.offline && <OfflineNotice dict={dict} />}

        {albums.length === 0 ? (
          <EmptyState message={dict.gallery.empty} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album) => {
              const title = pickText(album, "title", locale);
              const countStr =
                locale === "ne" ? toDevanagariDigits(album.photo_count) : String(album.photo_count);
              return (
                <article
                  key={album.id}
                  className="rounded-lg border border-border bg-surface overflow-hidden flex flex-col"
                >
                  <Link href={localePath(locale, `/gallery/${album.slug}`)} className="block group">
                    <div className="relative aspect-[4/3] bg-surface-muted">
                      {album.cover_image ? (
                        <Image
                          src={album.cover_image}
                          alt={title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-ink-muted text-base">
                          {dict.gallery.title}
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h2 className="font-serif text-xl font-bold text-ink group-hover:text-crimson">
                        {title}
                      </h2>
                      <div className="mt-2 flex items-center justify-between text-sm text-ink-muted">
                        <span>{formatDate(album.date, album.date_bs, locale)}</span>
                        <span>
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

        <Pagination
          currentPage={page}
          totalCount={totalCount}
          locale={locale}
          dict={dict}
          buildHref={(p) => localePath(locale, p > 1 ? `/gallery?page=${p}` : "/gallery")}
        />
      </div>
    </div>
  );
}
