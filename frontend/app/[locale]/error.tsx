"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname() || "/ne";
  const locale: Locale = pathname.startsWith("/en") ? "en" : "ne";
  const dict = getDictionary(locale);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-5">
      <h1 className="font-serif text-3xl font-bold text-crimson">{dict.common.errorTitle}</h1>
      <p className="text-lg text-ink-muted">{dict.common.errorBody}</p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-md bg-crimson px-5 py-3 text-base font-semibold text-white hover:bg-crimson-dark min-h-[48px]"
        >
          {dict.common.tryAgain}
        </button>
        <Link
          href={localePath(locale)}
          className="rounded-md border border-border bg-surface px-5 py-3 text-base font-semibold text-crimson hover:bg-crimson-soft min-h-[48px] inline-flex items-center"
        >
          {dict.common.goHome}
        </Link>
      </div>
    </div>
  );
}
