import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState, OfflineNotice, RichHtml } from "@/components/States";
import { getSiteSettings, getTempleData } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, pickText, type Locale } from "@/lib/i18n";
import { resolveImageUrl } from "@/lib/media";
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
    path: "/temple",
    title: dict.temple.title,
    description: dict.temple.subtitle,
    settings,
  });
}

export default async function TemplePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);

  const res = await getTempleData();
  const temple = res.data?.temple;
  const deities = res.data?.deities ?? [];
  const templeSrc = resolveImageUrl(temple?.image, "temple");

  return (
    <div>
      <PageHeader title={dict.temple.title} subtitle={dict.temple.subtitle} />

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {res.offline && <OfflineNotice dict={dict} />}

        {/* Brief history + image */}
        <section aria-labelledby="temple-history-heading" className="rounded-lg border border-border bg-surface overflow-hidden">
          <div className="relative aspect-[16/7] bg-surface-muted">
            <Image
              src={templeSrc}
              alt={dict.temple.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-[center_35%]"
            />
          </div>
          <div className="p-6 sm:p-8">
            <h2 id="temple-history-heading" className="font-serif text-2xl font-bold text-crimson mb-4">
              {dict.temple.historyHeading}
            </h2>
            {temple && pickText(temple, "history", locale) ? (
              <RichHtml html={pickText(temple, "history", locale)} className="text-lg" />
            ) : (
              <p className="text-ink-muted">{dict.temple.subtitle}</p>
            )}
          </div>
        </section>

        {/* Deities */}
        <section aria-labelledby="deities-heading">
          <h2 id="deities-heading" className="font-serif text-2xl font-bold text-crimson mb-5">
            {dict.temple.deitiesHeading}
          </h2>
          {deities.length === 0 ? (
            <EmptyState message={dict.temple.emptyDeities} />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {deities.map((deity) => (
                <article
                  key={deity.id}
                  className="rounded-lg border border-border bg-surface overflow-hidden flex flex-col"
                >
                  {deity.image && (
                    <div className="relative aspect-[16/10] bg-surface-muted">
                      <Image
                        src={deity.image}
                        alt={pickText(deity, "name", locale)}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-bold text-ink">
                      {pickText(deity, "name", locale)}
                    </h3>
                    {pickText(deity, "description", locale) && (
                      <RichHtml
                        html={pickText(deity, "description", locale)}
                        className="mt-2 text-base text-ink-muted"
                      />
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Visiting information & Etiquette */}
        {temple && (
          <section aria-labelledby="visiting-heading" className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-6">
              <h2 id="visiting-heading" className="font-serif text-2xl font-bold text-crimson mb-3">
                {dict.temple.visitingHeading}
              </h2>
              {pickText(temple, "darshan_hours", locale) && (
                <div className="mb-4 rounded-md bg-saffron-light/60 border border-saffron-border/50 px-4 py-3">
                  <p className="text-sm font-semibold text-crimson">{dict.temple.darshanHours}</p>
                  <p className="text-base text-ink">{pickText(temple, "darshan_hours", locale)}</p>
                </div>
              )}
              {pickText(temple, "visiting_info", locale) && (
                <RichHtml html={pickText(temple, "visiting_info", locale)} className="text-base" />
              )}
            </div>

            {pickText(temple, "etiquette", locale) && (
              <div className="rounded-lg border border-border bg-surface p-6">
                <h2 className="font-serif text-2xl font-bold text-crimson mb-3">
                  {dict.temple.etiquetteHeading}
                </h2>
                <RichHtml html={pickText(temple, "etiquette", locale)} className="text-base" />
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
