import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OfflineNotice, RichHtml } from "@/components/States";
import { getNoticeBySlug, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { formatDate, formatFileSize, isLocale, localePath, pickText, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const [settings, res] = await Promise.all([getSiteSettings(), getNoticeBySlug(slug)]);
  const title = res.data ? pickText(res.data, "title", locale) : undefined;
  return buildPageMetadata({ locale, path: `/notices/${slug}`, title, settings });
}

export default async function NoticeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);

  const res = await getNoticeBySlug(slug);
  if (res.status === 404) notFound();

  const notice = res.data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <Link
        href={localePath(locale, "/notices")}
        className="inline-flex items-center text-base font-semibold text-crimson hover:underline underline-offset-4"
      >
        ← {dict.notices.backToList}
      </Link>

      {res.offline || !notice ? (
        <OfflineNotice dict={dict} />
      ) : (
        <article className="rounded-lg border border-border bg-surface p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            <time dateTime={notice.published_date}>
              {formatDate(notice.published_date, notice.published_date_bs, locale)}
            </time>
            <span className="rounded bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-ink">
              {notice.category === "news" ? dict.notices.news : dict.notices.notice}
            </span>
            {notice.is_pinned && (
              <span className="rounded bg-crimson text-white px-2.5 py-0.5 text-xs font-semibold">
                {dict.notices.pinned}
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-crimson">
            {pickText(notice, "title", locale)}
          </h1>

          {pickText(notice, "body", locale) && (
            <div className="border-t border-border pt-5">
              <RichHtml html={pickText(notice, "body", locale)} className="text-lg" />
            </div>
          )}

          {notice.attachments.length > 0 && (
            <section aria-labelledby="attachments-heading" className="border-t border-border pt-5">
              <h2 id="attachments-heading" className="font-serif text-xl font-bold text-ink mb-3">
                {dict.notices.attachments}
              </h2>
              <ul className="space-y-2.5">
                {notice.attachments.map((att) => {
                  const label = pickText(att, "label", locale) || dict.notices.downloadPdf;
                  const size = formatFileSize(att.size_bytes, locale);
                  return (
                    <li key={att.id}>
                      <a
                        href={att.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-saffron-border bg-saffron-light/60 px-4 py-3 text-base font-semibold text-crimson hover:bg-saffron-light min-h-[48px]"
                      >
                        <span aria-hidden="true">📄</span>
                        <span>{label}</span>
                        {size && <span className="text-sm font-normal text-ink-muted">({size})</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </article>
      )}
    </div>
  );
}
