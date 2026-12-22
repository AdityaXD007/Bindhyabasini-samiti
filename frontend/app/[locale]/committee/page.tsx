import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState, OfflineNotice, RichHtml } from "@/components/States";
import { getCommitteeMembers, getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { formatDate, isLocale, localePath, pickText, type Locale } from "@/lib/i18n";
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
    path: "/committee",
    title: dict.committee.title,
    description: dict.committee.subtitle,
    settings,
  });
}

export default async function CommitteePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ view?: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);
  const { view = "current" } = await searchParams;

  const currentParam = view === "past" ? "false" : view === "all" ? undefined : "true";
  const res = await getCommitteeMembers({ current: currentParam });
  const members = res.data?.results ?? [];

  const tabs = [
    { id: "current", label: dict.committee.currentTab, href: localePath(locale, "/committee") },
    { id: "all", label: dict.committee.allTab, href: localePath(locale, "/committee?view=all") },
    { id: "past", label: dict.committee.pastTab, href: localePath(locale, "/committee?view=past") },
  ];

  return (
    <div>
      <PageHeader title={dict.committee.title} subtitle={dict.committee.subtitle} />

      <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {res.offline && <OfflineNotice dict={dict} />}

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={dict.committee.title}>
          {tabs.map((tab) => {
            const active = view === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`rounded-md px-4 py-2.5 text-base font-medium min-h-[44px] inline-flex items-center border ${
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

        {members.length === 0 ? (
          <EmptyState message={dict.committee.empty} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member) => {
              const name = pickText(member, "name", locale);
              const position = pickText(member, "position", locale);
              const bio = pickText(member, "bio", locale);
              const startStr = formatDate(member.tenure_start, member.tenure_start_bs, locale);
              const endStr = formatDate(member.tenure_end, member.tenure_end_bs, locale);
              const tenure = startStr
                ? `${startStr} – ${endStr || dict.committee.present}`
                : endStr || "";

              return (
                <article
                  key={member.id}
                  className="rounded-lg border border-border bg-surface overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-square bg-surface-muted">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-ink-muted font-serif text-4xl">
                        {name.slice(0, 1)}
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex-1">
                    <h2 className="font-serif text-xl font-bold text-ink">{name}</h2>
                    <p className="text-base font-semibold text-crimson mt-0.5">{position}</p>
                    {tenure && (
                      <p className="text-sm text-ink-muted mt-2">
                        <span className="font-medium">{dict.committee.tenureLabel}:</span> {tenure}
                      </p>
                    )}
                    {bio && <RichHtml html={bio} className="mt-3 text-base text-ink-muted" />}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
