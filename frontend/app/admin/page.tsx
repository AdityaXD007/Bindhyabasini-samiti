"use client";

import Link from "next/link";
import { useAdmin } from "@/components/admin/AdminContext";
import {
  CalendarIcon,
  GalleryIcon,
  InboxIcon,
  NoticeIcon,
  PlusIcon,
  RefreshIcon,
  ShieldDocIcon,
  UsersIcon,
} from "@/components/admin/AdminIcons";
import { AdminCard, StatusBadge } from "@/components/admin/AdminUI";
import {
  INITIAL_ACTIVITIES,
  INITIAL_ALBUMS,
  INITIAL_COMMITTEE,
  INITIAL_EVENTS,
  INITIAL_MESSAGES,
  INITIAL_NOTICES,
  INITIAL_TRANSPARENCY_DOCS,
} from "@/lib/admin-mock-data";

export default function AdminDashboardPage() {
  const { t, notify, unreadCount } = useAdmin();

  const publishedNotices = INITIAL_NOTICES.filter((n) => n.is_published).length;
  const upcomingEvents = INITIAL_EVENTS.filter((e) => e.is_upcoming);
  const currentMembers = INITIAL_COMMITTEE.filter((m) => m.is_current).length;

  const stats = [
    {
      label: t("Published Notices", "प्रकाशित सूचनाहरू"),
      value: publishedNotices,
      sub: t(`${INITIAL_NOTICES.length - publishedNotices} draft pending`, `${INITIAL_NOTICES.length - publishedNotices} मस्यौदा बाँकी`),
      href: "/admin/notices",
      icon: NoticeIcon,
      accent: "bg-crimson-soft text-crimson",
    },
    {
      label: t("Upcoming Events", "आगामी कार्यक्रमहरू"),
      value: upcomingEvents.length,
      sub: t("Next: Maghe Sankranti", "अर्को: माघे संक्रान्ति"),
      href: "/admin/events",
      icon: CalendarIcon,
      accent: "bg-saffron-light text-saffron",
    },
    {
      label: t("Unread Messages", "नपढिएका सन्देशहरू"),
      value: unreadCount,
      sub: t(`${INITIAL_MESSAGES.length} total in inbox`, `जम्मा ${INITIAL_MESSAGES.length} सन्देश`),
      href: "/admin/messages",
      icon: InboxIcon,
      accent: "bg-amber-100 text-amber-900",
    },
    {
      label: t("Active Committee", "वर्तमान कार्यसमिति"),
      value: currentMembers,
      sub: t(`${INITIAL_COMMITTEE.length} members total`, `जम्मा ${INITIAL_COMMITTEE.length} सदस्य`),
      href: "/admin/committee",
      icon: UsersIcon,
      accent: "bg-emerald-50 text-emerald-800",
    },
  ];

  const quickActions = [
    { href: "/admin/notices", label: t("Post Notice", "सूचना प्रकाशन"), icon: NoticeIcon },
    { href: "/admin/events", label: t("Schedule Event", "कार्यक्रम थप्नुहोस्"), icon: CalendarIcon },
    { href: "/admin/gallery", label: t("Upload Album", "एल्बम अपलोड"), icon: GalleryIcon },
    { href: "/admin/transparency", label: t("Add Report PDF", "प्रतिवेदन थप्नुहोस्"), icon: ShieldDocIcon },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome hero strip */}
      <div className="rounded-2xl border border-crimson/20 bg-gradient-to-r from-[#541010] via-crimson to-[#8b2319] p-6 text-white shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-medium text-amber-100">
              <span>२०८३ पुस ६</span>
              <span className="opacity-50">•</span>
              <span>21 Dec 2026</span>
            </div>
            <h1 className="mt-2.5 font-serif text-2xl sm:text-[1.7rem] font-bold tracking-tight">
              {t("Namaste, Committee Admin", "नमस्ते, समिति प्रशासन")}
            </h1>
            <p className="mt-1 text-sm text-amber-100/90 max-w-2xl">
              {t(
                "Manage bilingual Nepali & English content, BS calendar events, temple details, and public transparency reports from one place.",
                "द्विभाषी नेपाली र अङ्ग्रेजी सामग्री, वि.सं. कार्यक्रमहरू, मन्दिर विवरण र पारदर्शिता प्रतिवेदनहरू एकै ठाउँबाट व्यवस्थापन गर्नुहोस्।",
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => notify(t("Public site cache revalidated across /ne and /en.", "सार्वजनिक वेबसाइट क्यास अद्यावधिक गरियो।"))}
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <RefreshIcon className="h-4 w-4" />
              <span>{t("Revalidate Site", "साइट रिफ्रेस")}</span>
            </button>
            <Link
              href="/admin/notices"
              className="inline-flex items-center gap-1.5 rounded-lg bg-saffron-light px-3.5 py-2 text-xs sm:text-sm font-bold text-crimson-dark hover:bg-white transition-colors"
            >
              <PlusIcon className="h-4 w-4" />
              <span>{t("New Notice", "नयाँ सूचना")}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href} className="group">
              <AdminCard className="p-5 hover:border-crimson/40 transition-colors h-full">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-serif text-3xl font-bold text-ink">{stat.value}</p>
                    <p className="mt-1 text-xs text-ink-muted">{stat.sub}</p>
                  </div>
                  <div className={`rounded-xl p-2.5 ${stat.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </AdminCard>
            </Link>
          );
        })}
      </div>

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 columns: Recent Notices + Upcoming Events */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Actions bar */}
          <AdminCard className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif text-base font-bold text-ink">
                {t("Quick Actions", "द्रुत कार्यहरू")}
              </h2>
              <span className="text-xs text-ink-muted">
                {t("Bilingual NE / EN ready", "नेपाली / अङ्ग्रेजी तयार")}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {quickActions.map((qa) => {
                const Icon = qa.icon;
                return (
                  <Link
                    key={qa.href}
                    href={qa.href}
                    className="flex items-center gap-2.5 rounded-lg border border-border bg-bg/70 px-3 py-2.5 text-xs font-semibold text-ink hover:border-crimson/40 hover:bg-crimson-soft/60 hover:text-crimson transition-colors"
                  >
                    <Icon className="h-4 w-4 text-crimson shrink-0" />
                    <span className="truncate">{qa.label}</span>
                  </Link>
                );
              })}
            </div>
          </AdminCard>

          {/* Latest Notices table */}
          <AdminCard className="overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div>
                <h2 className="font-serif text-base font-bold text-ink">
                  {t("Recent Notices & News", "पछिल्ला सूचना र समाचार")}
                </h2>
                <p className="text-xs text-ink-muted">
                  {t("Pinned items stay at the top of the public homepage", "पिन गरिएका सूचना मुख्य पृष्ठको शीर्षमा रहन्छन्")}
                </p>
              </div>
              <Link href="/admin/notices" className="text-xs font-semibold text-crimson hover:underline">
                {t("Manage all →", "सबै हेर्नुहोस् →")}
              </Link>
            </div>
            <div className="divide-y divide-border/70">
              {INITIAL_NOTICES.map((notice) => (
                <div
                  key={notice.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3.5 hover:bg-bg/50 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-ink truncate">
                        {t(notice.title_en, notice.title_ne)}
                      </p>
                      {notice.is_pinned && <StatusBadge tone="saffron">{t("Pinned", "पिन")}</StatusBadge>}
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5">
                      BS {notice.published_date_bs} • {notice.category === "notice" ? t("Notice", "सूचना") : t("News", "समाचार")}
                      {notice.attachments.length > 0 && ` • ${notice.attachments.length} PDF`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <StatusBadge tone={notice.is_published ? "emerald" : "amber"}>
                      {notice.is_published ? t("Published", "प्रकाशित") : t("Draft", "मस्यौदा")}
                    </StatusBadge>
                  </div>
                </div>
              ))}
            </div>
          </AdminCard>

          {/* Upcoming Events */}
          <AdminCard className="overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="font-serif text-base font-bold text-ink">
                {t("Events & Festivals Calendar", "कार्यक्रम तथा महोत्सव पात्रो")}
              </h2>
              <Link href="/admin/events" className="text-xs font-semibold text-crimson hover:underline">
                {t("View calendar →", "सबै कार्यक्रम →")}
              </Link>
            </div>
            <div className="divide-y divide-border/70">
              {INITIAL_EVENTS.map((ev) => (
                <div key={ev.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-16 shrink-0 rounded-lg border border-saffron-border/40 bg-saffron-light/60 px-2 py-1.5 text-center">
                      <span className="block text-[10px] font-bold uppercase text-saffron">BS</span>
                      <span className="block text-xs font-bold text-ink">{ev.start_date_bs.slice(5)}</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-ink truncate">
                          {t(ev.title_en, ev.title_ne)}
                        </p>
                        {ev.is_navadurga && <StatusBadge tone="crimson">Navadurga</StatusBadge>}
                      </div>
                      <p className="text-xs text-ink-muted truncate mt-0.5">
                        {t(ev.venue_en, ev.venue_ne)}
                      </p>
                    </div>
                  </div>
                  <StatusBadge tone={ev.is_upcoming ? "emerald" : "neutral"}>
                    {ev.is_upcoming ? t("Upcoming", "आगामी") : t("Past", "सम्पन्न")}
                  </StatusBadge>
                </div>
              ))}
            </div>
          </AdminCard>
        </div>

        {/* Right column: Inbox preview + Content Overview */}
        <div className="space-y-6">
          <AdminCard className="overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="font-serif text-base font-bold text-ink">
                {t("Recent Inquiries", "पछिल्ला सन्देशहरू")}
              </h2>
              <Link href="/admin/messages" className="text-xs font-semibold text-crimson hover:underline">
                {t("Open inbox →", "इनबक्स →")}
              </Link>
            </div>
            <div className="divide-y divide-border/70">
              {INITIAL_MESSAGES.slice(0, 3).map((msg) => (
                <Link
                  key={msg.id}
                  href="/admin/messages"
                  className="block px-5 py-3.5 hover:bg-bg/60 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink truncate">
                      {!msg.is_read && <span className="h-2 w-2 rounded-full bg-crimson shrink-0" />}
                      <span className="truncate">{msg.name}</span>
                    </span>
                    <span className="text-[11px] text-ink-muted shrink-0">{msg.created_at.split(" ")[0]}</span>
                  </div>
                  <p className="text-xs font-medium text-crimson/90 mt-0.5 truncate">{msg.subject}</p>
                  <p className="text-xs text-ink-muted mt-1 line-clamp-2">{msg.message}</p>
                </Link>
              ))}
            </div>
          </AdminCard>

          <AdminCard className="p-5 space-y-4">
            <h2 className="font-serif text-base font-bold text-ink">
              {t("Content Inventory", "सामग्री सारांश")}
            </h2>
            <dl className="space-y-2.5 text-sm">
              {[
                { label: t("Activities", "गतिविधिहरू"), count: INITIAL_ACTIVITIES.length, href: "/admin/activities" },
                { label: t("Photo Albums", "फोटो एल्बमहरू"), count: INITIAL_ALBUMS.length, href: "/admin/gallery" },
                { label: t("Transparency PDFs", "पारदर्शिता प्रतिवेदन"), count: INITIAL_TRANSPARENCY_DOCS.length, href: "/admin/transparency" },
                { label: t("Committee Members", "कार्यसमिति सदस्य"), count: INITIAL_COMMITTEE.length, href: "/admin/committee" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-1 border-b border-border/50 last:border-0">
                  <Link href={row.href} className="text-ink-muted hover:text-crimson transition-colors">
                    {row.label}
                  </Link>
                  <span className="font-semibold text-ink">{row.count}</span>
                </div>
              ))}
            </dl>
            <div className="rounded-lg border border-saffron-border/40 bg-saffron-light/50 p-3 text-xs text-ink">
              <p className="font-semibold text-saffron">
                {t("Next.js Admin UI Ready", "Next.js प्रशासन प्यानल तयार")}
              </p>
              <p className="mt-1 text-ink-muted">
                {t(
                  "All models from Django (core, content, organisation, temple, transparency) are mapped here.",
                  "वेबसाइटका सबै खण्डहरू यसै Next.js प्यानलमा समेटिएका छन्।",
                )}
              </p>
            </div>
          </AdminCard>
        </div>
      </div>
    </div>
  );
}
