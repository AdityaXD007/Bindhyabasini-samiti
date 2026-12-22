"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ComponentType, type ReactNode, type SVGProps } from "react";
import { useAdmin } from "./AdminContext";
import {
  BookIcon,
  CalendarIcon,
  CloseIcon,
  DashboardIcon,
  ExternalLinkIcon,
  GalleryIcon,
  InboxIcon,
  LogOutIcon,
  MenuIcon,
  NoticeIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  ShieldDocIcon,
  SparkleIcon,
  TempleIcon,
  UsersIcon,
} from "./AdminIcons";

interface NavItem {
  href: string;
  labelEn: string;
  labelNe: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  badge?: "unread";
}

interface NavGroup {
  titleEn: string;
  titleNe: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    titleEn: "Overview",
    titleNe: "अवलोकन",
    items: [
      { href: "/admin", labelEn: "Dashboard", labelNe: "ड्यासबोर्ड", icon: DashboardIcon },
    ],
  },
  {
    titleEn: "Content & Media",
    titleNe: "सामग्री र मिडिया",
    items: [
      { href: "/admin/notices", labelEn: "Notices & News", labelNe: "सूचना र समाचार", icon: NoticeIcon },
      { href: "/admin/events", labelEn: "Events & Festivals", labelNe: "कार्यक्रम र महोत्सव", icon: CalendarIcon },
      { href: "/admin/activities", labelEn: "Activities", labelNe: "गतिविधिहरू", icon: SparkleIcon },
      { href: "/admin/gallery", labelEn: "Photo Gallery", labelNe: "फोटो ग्यालरी", icon: GalleryIcon },
    ],
  },
  {
    titleEn: "Organisation & Temple",
    titleNe: "संस्था र मन्दिर",
    items: [
      { href: "/admin/committee", labelEn: "Committee Members", labelNe: "कार्यसमिति सदस्य", icon: UsersIcon },
      { href: "/admin/temple", labelEn: "Temple & Deities", labelNe: "मन्दिर र देवीदेवता", icon: TempleIcon },
      { href: "/admin/about", labelEn: "About & History", labelNe: "परिचय र इतिहास", icon: BookIcon },
    ],
  },
  {
    titleEn: "Governance & Inbox",
    titleNe: "पारदर्शिता र सन्देश",
    items: [
      { href: "/admin/transparency", labelEn: "Transparency & Donations", labelNe: "पारदर्शिता र दान", icon: ShieldDocIcon },
      { href: "/admin/messages", labelEn: "Contact Messages", labelNe: "सम्पर्क सन्देशहरू", icon: InboxIcon, badge: "unread" },
    ],
  },
  {
    titleEn: "Configuration",
    titleNe: "सेटिङ्स",
    items: [
      { href: "/admin/settings", labelEn: "Site Settings", labelNe: "साइट सेटिङ्स", icon: SettingsIcon },
    ],
  },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/admin";
  const { lang, setLang, t, unreadCount } = useAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  // Render login page without the dashboard chrome
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#221413] text-[#f5ece4]">
      {/* Brand header */}
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10">
        <Link href="/admin" className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-full bg-crimson border-2 border-saffron-border flex items-center justify-center font-serif text-lg font-bold text-saffron-light shrink-0 shadow-xs">
            वि
          </div>
          <div className="min-w-0">
            <p className="font-serif text-sm font-bold text-white leading-tight truncate">
              {t("Bindhyabasini Samiti", "विन्ध्यवासिनी समिति")}
            </p>
            <p className="text-[11px] text-amber-200/80 tracking-wide uppercase">
              {t("Admin Console", "प्रशासन प्यानल")}
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden rounded-md p-1 text-white/70 hover:bg-white/10 hover:text-white"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation groups */}
      <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.titleEn}>
            <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200/50">
              {t(group.titleEn, group.titleNe)}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`group flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "bg-crimson text-white shadow-xs"
                          : "text-[#e7d8cc] hover:bg-white/8 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`h-4.5 w-4.5 shrink-0 ${
                            active ? "text-saffron-light" : "text-amber-200/65 group-hover:text-saffron-light"
                          }`}
                        />
                        <span className="truncate">{t(item.labelEn, item.labelNe)}</span>
                      </span>
                      {item.badge === "unread" && unreadCount > 0 && (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-saffron-border px-1.5 text-[11px] font-bold text-white">
                          {unreadCount}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Sidebar footer */}
      <div className="border-t border-white/10 p-3 space-y-2">
        <div className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5">
          <div className="h-8 w-8 rounded-full bg-saffron-border/25 border border-saffron-border/50 flex items-center justify-center text-xs font-bold text-saffron-light shrink-0">
            TA
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">Tirtha Raj Adhikari</p>
            <p className="text-[11px] text-amber-200/70 truncate">{t("Committee Secretary", "समिति सचिव")}</p>
          </div>
          <Link
            href="/admin/login"
            title={t("Sign out / Login screen", "लगआउट")}
            className="rounded-md p-1.5 text-amber-200/70 hover:bg-white/10 hover:text-white"
          >
            <LogOutIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      {/* Subtle heritage top stripe */}
      <div className="nepali-border-strip shrink-0" />

      <div className="flex flex-1 min-h-0">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-66 shrink-0 border-r border-border/60 sticky top-0 h-[calc(100vh-8px)]">
          {sidebarContent}
        </aside>

        {/* Mobile sidebar drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-ink/50"
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
              {sidebarContent}
            </div>
          </div>
        )}

        {/* Main workspace */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top utility bar */}
          <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur-xs">
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 h-15">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open menu"
                  className="lg:hidden rounded-lg border border-border bg-surface-muted p-2 text-ink hover:bg-crimson-soft"
                >
                  <MenuIcon className="h-5 w-5" />
                </button>

                <div className="relative hidden sm:block w-full max-w-sm">
                  <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                  <input
                    type="search"
                    placeholder={t("Search notices, events, members…", "सूचना, कार्यक्रम, सदस्य खोज्नुहोस्…")}
                    className="w-full rounded-lg border border-border bg-bg/80 pl-9 pr-3 py-1.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-crimson focus:bg-surface"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-2.5">
                {/* Quick create dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setQuickAddOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-3 py-1.5 text-xs sm:text-sm font-semibold text-white hover:bg-crimson-dark transition-colors shadow-2xs"
                  >
                    <PlusIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">{t("Quick Create", "नयाँ थप्नुहोस्")}</span>
                  </button>
                  {quickAddOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setQuickAddOpen(false)}
                        aria-hidden="true"
                      />
                      <div className="absolute right-0 mt-2 w-52 z-20 rounded-xl border border-border bg-surface p-1.5 shadow-xl">
                        {[
                          { href: "/admin/notices", en: "New Notice / News", ne: "नयाँ सूचना / समाचार" },
                          { href: "/admin/events", en: "New Event / Festival", ne: "नयाँ कार्यक्रम" },
                          { href: "/admin/activities", en: "New Activity", ne: "नयाँ गतिविधि" },
                          { href: "/admin/gallery", en: "New Photo Album", ne: "नयाँ फोटो एल्बम" },
                          { href: "/admin/transparency", en: "Upload Report PDF", ne: "प्रतिवेदन अपलोड" },
                        ].map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setQuickAddOpen(false)}
                            className="block rounded-lg px-3 py-2 text-xs font-medium text-ink hover:bg-crimson-soft hover:text-crimson"
                          >
                            {t(item.en, item.ne)}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Admin UI language toggle */}
                <div className="inline-flex rounded-lg border border-border bg-surface-muted p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    className={`rounded-md px-2 py-1 transition-colors ${
                      lang === "en" ? "bg-surface text-crimson shadow-2xs" : "text-ink-muted"
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("ne")}
                    className={`rounded-md px-2 py-1 transition-colors ${
                      lang === "ne" ? "bg-surface text-crimson shadow-2xs" : "text-ink-muted"
                    }`}
                  >
                    ने
                  </button>
                </div>

                {/* View live public site */}
                <Link
                  href="/ne"
                  target="_blank"
                  className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-muted transition-colors"
                >
                  <span>{t("Live Site", "वेबसाइट")}</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5 text-ink-muted" />
                </Link>
              </div>
            </div>
          </header>

          {/* Main page canvas */}
          <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1400px] w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
