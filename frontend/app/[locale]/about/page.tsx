import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState, OfflineNotice, RichHtml } from "@/components/States";
import { getAboutData, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, pickText, toDevanagariDigits, type Locale } from "@/lib/i18n";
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
    path: "/about",
    title: dict.about.title,
    description: dict.about.subtitle,
    settings,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);

  const res = await getAboutData();
  const page = res.data?.page;
  const objectives = res.data?.objectives ?? [];
  const milestones = res.data?.milestones ?? [];
  const formedYear = page?.formed_year_bs ?? 2043;
  const formedDisplay =
    locale === "ne" ? `वि.सं. ${toDevanagariDigits(formedYear)}` : `${formedYear} BS`;
  const aboutSrc = resolveImageUrl(page?.image, "intro");

  return (
    <div>
      <PageHeader title={dict.about.title} subtitle={dict.about.subtitle} />

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-12">
        {res.offline && <OfflineNotice dict={dict} />}

        {/* History */}
        <section aria-labelledby="history-heading" className="rounded-lg border border-border bg-surface overflow-hidden">
          <div className="relative aspect-[16/7] bg-surface-muted">
            <Image
              src={aboutSrc}
              alt={dict.about.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b border-border pb-3">
            <h2 id="history-heading" className="font-serif text-2xl font-bold text-crimson">
              {dict.about.historyHeading}
            </h2>
            <span className="rounded-md bg-saffron-light border border-saffron-border/50 px-3 py-1 text-sm font-semibold text-ink">
              {dict.about.formedLabel}: {formedDisplay}
            </span>
          </div>

          {page && pickText(page, "history", locale) ? (
            <RichHtml html={pickText(page, "history", locale)} className="text-lg" />
          ) : (
            <EmptyState message={dict.about.emptyHistory} />
          )}
          </div>
        </section>

        {/* Objectives */}
        <section aria-labelledby="objectives-heading">
          <h2 id="objectives-heading" className="font-serif text-2xl font-bold text-crimson mb-4">
            {dict.about.objectivesHeading}
          </h2>
          {objectives.length === 0 ? (
            <EmptyState message={dict.about.emptyObjectives} />
          ) : (
            <ol className="space-y-3">
              {objectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="rounded-lg border border-border bg-surface p-5 flex items-start gap-4"
                >
                  <span className="h-8 w-8 rounded-full bg-crimson text-white font-bold flex items-center justify-center shrink-0 text-sm">
                    {locale === "ne" ? toDevanagariDigits(idx + 1) : idx + 1}
                  </span>
                  <p className="text-lg text-ink">{pickText(obj, "text", locale)}</p>
                </li>
              ))}
            </ol>
          )}
        </section>

        {/* Milestones */}
        {milestones.length > 0 && (
          <section aria-labelledby="milestones-heading">
            <h2 id="milestones-heading" className="font-serif text-2xl font-bold text-crimson mb-4">
              {dict.about.milestonesHeading}
            </h2>
            <ol className="border-l-4 border-saffron-border pl-6 space-y-6">
              {milestones.map((m, idx) => (
                <li key={idx} className="rounded-lg border border-border bg-surface p-5">
                  <span className="inline-block rounded bg-crimson-soft text-crimson font-bold px-2.5 py-0.5 text-sm mb-2">
                    {locale === "ne"
                      ? `वि.सं. ${toDevanagariDigits(m.year_bs)}`
                      : `${m.year_bs} BS`}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-ink">
                    {pickText(m, "title", locale)}
                  </h3>
                  {pickText(m, "description", locale) && (
                    <RichHtml html={pickText(m, "description", locale)} className="mt-2 text-base text-ink-muted" />
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}
