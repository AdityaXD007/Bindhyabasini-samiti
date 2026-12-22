import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState, OfflineNotice, RichHtml } from "@/components/States";
import { getDonationSummaries, getSiteSettings, getTransparencyDocs } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import {
  formatCurrencyNPR,
  formatDate,
  formatFileSize,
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
    path: "/transparency",
    title: dict.transparency.title,
    description: dict.transparency.subtitle,
    settings,
  });
}

export default async function TransparencyPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ type?: string; fiscal_year?: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);
  const { type = "", fiscal_year = "" } = await searchParams;

  const [docsRes, donationsRes] = await Promise.all([
    getTransparencyDocs({ type: type || undefined, fiscal_year: fiscal_year || undefined }),
    getDonationSummaries({ fiscal_year: fiscal_year || undefined }),
  ]);

  const docs = docsRes.data?.results ?? [];
  const donations = donationsRes.data?.results ?? [];
  const offline = docsRes.offline || donationsRes.offline;

  const typeTabs = [
    { id: "", label: dict.transparency.allTypes },
    { id: "annual", label: dict.transparency.annual },
    { id: "financial", label: dict.transparency.financial },
  ];

  const fmtFy = (fy: string) => (locale === "ne" ? toDevanagariDigits(fy) : fy);

  return (
    <div>
      <PageHeader title={dict.transparency.title} subtitle={dict.transparency.subtitle} />

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-14">
        {offline && <OfflineNotice dict={dict} />}

        {/* Annual & Financial Reports */}
        <section aria-labelledby="reports-heading" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-crimson/20 pb-3">
            <h2 id="reports-heading" className="font-serif text-2xl sm:text-3xl font-bold text-crimson">
              {dict.transparency.reportsHeading}
            </h2>
            <div className="flex flex-wrap gap-2">
              {typeTabs.map((tab) => {
                const active = type === tab.id;
                const qs = new URLSearchParams();
                if (tab.id) qs.set("type", tab.id);
                if (fiscal_year) qs.set("fiscal_year", fiscal_year);
                const qStr = qs.toString();
                return (
                  <Link
                    key={tab.id || "all"}
                    href={localePath(locale, `/transparency${qStr ? `?${qStr}` : ""}`)}
                    className={`rounded-md px-4 py-2 text-base font-medium min-h-[44px] inline-flex items-center border ${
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
          </div>

          {docs.length === 0 ? (
            <EmptyState message={dict.transparency.emptyReports} />
          ) : (
            <ul className="space-y-4">
              {docs.map((doc) => {
                const size = formatFileSize(doc.size_bytes, locale);
                return (
                  <li
                    key={doc.id}
                    className="rounded-lg border border-border bg-surface p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="rounded bg-crimson-soft text-crimson font-semibold px-2.5 py-0.5">
                          {doc.doc_type === "annual"
                            ? dict.transparency.annual
                            : dict.transparency.financial}
                        </span>
                        <span className="rounded bg-surface-muted text-ink font-medium px-2.5 py-0.5">
                          {dict.transparency.fiscalYear}: {fmtFy(doc.fiscal_year)}
                        </span>
                        <time dateTime={doc.published_date} className="text-ink-muted">
                          {formatDate(doc.published_date, doc.published_date_bs, locale)}
                        </time>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-ink">
                        {pickText(doc, "title", locale)}
                      </h3>
                      {pickText(doc, "description", locale) && (
                        <RichHtml
                          html={pickText(doc, "description", locale)}
                          className="text-base text-ink-muted"
                        />
                      )}
                    </div>

                    <a
                      href={doc.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-saffron-border bg-saffron-light px-4 py-3 text-base font-semibold text-crimson hover:bg-crimson hover:text-white shrink-0 min-h-[48px]"
                    >
                      <span aria-hidden="true">📄</span>
                      <span>{dict.transparency.downloadPdf}</span>
                      {size && <span className="text-sm font-normal opacity-80">({size})</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Donation Summaries */}
        <section aria-labelledby="donations-heading" className="space-y-6">
          <h2
            id="donations-heading"
            className="font-serif text-2xl sm:text-3xl font-bold text-crimson border-b-2 border-crimson/20 pb-3"
          >
            {dict.transparency.donationsHeading}
          </h2>

          {donations.length === 0 ? (
            <EmptyState message={dict.transparency.emptyDonations} />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {donations.map((item) => (
                <article
                  key={item.id}
                  className="rounded-lg border border-border bg-surface p-6 space-y-3"
                >
                  <span className="inline-block rounded bg-surface-muted text-ink font-semibold px-2.5 py-0.5 text-sm">
                    {dict.transparency.fiscalYear}: {fmtFy(item.fiscal_year)}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-ink">
                    {pickText(item, "title", locale)}
                  </h3>
                  {item.total_amount !== null && item.total_amount !== "" && (
                    <p className="text-lg font-bold text-crimson">
                      {dict.transparency.totalDonations}: {formatCurrencyNPR(item.total_amount, locale)}
                    </p>
                  )}
                  {pickText(item, "description", locale) && (
                    <RichHtml
                      html={pickText(item, "description", locale)}
                      className="text-base text-ink-muted"
                    />
                  )}
                  {item.file && (
                    <div className="pt-2">
                      <a
                        href={item.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-saffron-border bg-saffron-light/60 px-4 py-2 text-base font-semibold text-crimson hover:bg-saffron-light"
                      >
                        <span aria-hidden="true">📄</span>
                        <span>{dict.transparency.downloadPdf}</span>
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
