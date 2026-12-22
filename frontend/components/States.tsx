import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import { toDevanagariDigits, type Locale } from "@/lib/i18n";

export function RichHtml({ html, className = "" }: { html: string; className?: string }) {
  if (!html) return null;
  return <div className={`rich-text ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-8 text-center text-ink-muted">
      <p className="text-lg">{message}</p>
    </div>
  );
}

export function OfflineNotice({ dict }: { dict: Dictionary }) {
  return (
    <div role="alert" className="rounded-lg border-2 border-saffron-border bg-saffron-light/60 p-6 text-ink">
      <h2 className="font-serif text-xl font-bold text-crimson">{dict.common.offlineTitle}</h2>
      <p className="mt-1 text-base text-ink-muted">{dict.common.offlineBody}</p>
    </div>
  );
}

interface PaginationProps {
  currentPage: number;
  totalCount: number;
  pageSize?: number;
  buildHref: (page: number) => string;
  locale: Locale;
  dict: Dictionary;
}

export function Pagination({
  currentPage,
  totalCount,
  pageSize = 12,
  buildHref,
  locale,
  dict,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  if (totalPages <= 1) return null;

  const fmt = (n: number) => (locale === "ne" ? toDevanagariDigits(n) : String(n));

  return (
    <nav
      aria-label={locale === "ne" ? "पृष्ठ नेभिगेसन" : "Pagination"}
      className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-6"
    >
      {currentPage > 1 ? (
        <Link
          href={buildHref(currentPage - 1)}
          className="inline-flex items-center rounded-md border border-border bg-surface px-4 py-2.5 text-base font-medium text-crimson hover:bg-crimson-soft min-h-[44px]"
        >
          ← {dict.common.previous}
        </Link>
      ) : (
        <span className="inline-flex items-center rounded-md border border-border/60 bg-surface-muted px-4 py-2.5 text-base text-ink-muted/60 min-h-[44px]">
          ← {dict.common.previous}
        </span>
      )}

      <span className="text-base text-ink-muted">
        {dict.common.pageOf} {fmt(currentPage)} / {fmt(totalPages)}
      </span>

      {currentPage < totalPages ? (
        <Link
          href={buildHref(currentPage + 1)}
          className="inline-flex items-center rounded-md border border-border bg-surface px-4 py-2.5 text-base font-medium text-crimson hover:bg-crimson-soft min-h-[44px]"
        >
          {dict.common.next} →
        </Link>
      ) : (
        <span className="inline-flex items-center rounded-md border border-border/60 bg-surface-muted px-4 py-2.5 text-base text-ink-muted/60 min-h-[44px]">
          {dict.common.next} →
        </span>
      )}
    </nav>
  );
}
