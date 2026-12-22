import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OfflineNotice, RichHtml } from "@/components/States";
import { getActivityBySlug, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, localePath, pickText, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const [settings, res] = await Promise.all([getSiteSettings(), getActivityBySlug(slug)]);
  const title = res.data ? pickText(res.data, "title", locale) : undefined;
  const description = res.data ? pickText(res.data, "summary", locale) : undefined;
  return buildPageMetadata({ locale, path: `/activities/${slug}`, title, description, settings });
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);

  const res = await getActivityBySlug(slug);
  if (res.status === 404) notFound();

  const act = res.data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <Link
        href={localePath(locale, "/activities")}
        className="inline-flex items-center text-base font-semibold text-crimson hover:underline underline-offset-4"
      >
        ← {dict.activities.backToList}
      </Link>

      {res.offline || !act ? (
        <OfflineNotice dict={dict} />
      ) : (
        <article className="rounded-lg border border-border bg-surface overflow-hidden">
          {act.image && (
            <div className="relative aspect-[16/9] bg-surface-muted">
              <Image
                src={act.image}
                alt={pickText(act, "title", locale)}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          )}
          <div className="p-6 sm:p-8 space-y-4">
            <span className="inline-block rounded bg-saffron-light border border-saffron-border/50 px-3 py-0.5 text-sm font-semibold text-ink">
              {dict.activities.categories[act.category] ?? act.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-crimson">
              {pickText(act, "title", locale)}
            </h1>
            {pickText(act, "summary", locale) && (
              <p className="text-lg text-ink-muted">{pickText(act, "summary", locale)}</p>
            )}
            {pickText(act, "body", locale) && (
              <div className="pt-4 border-t border-border">
                <RichHtml html={pickText(act, "body", locale)} className="text-lg" />
              </div>
            )}
          </div>
        </article>
      )}
    </div>
  );
}
