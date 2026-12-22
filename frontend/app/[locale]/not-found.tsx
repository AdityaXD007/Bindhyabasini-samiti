import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";

export default function NotFound() {
  const ne = getDictionary("ne");
  const en = getDictionary("en");

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-5">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-crimson">
        {ne.common.notFoundTitle} / {en.common.notFoundTitle}
      </h1>
      <p className="text-lg text-ink-muted">{ne.common.notFoundBody}</p>
      <p className="text-base text-ink-muted">{en.common.notFoundBody}</p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/ne"
          className="rounded-md bg-crimson px-5 py-3 text-base font-semibold text-white hover:bg-crimson-dark min-h-[48px] inline-flex items-center"
        >
          {ne.common.goHome}
        </Link>
        <Link
          href="/en"
          className="rounded-md border border-border bg-surface px-5 py-3 text-base font-semibold text-crimson hover:bg-crimson-soft min-h-[48px] inline-flex items-center"
        >
          {en.common.goHome}
        </Link>
      </div>
    </div>
  );
}
