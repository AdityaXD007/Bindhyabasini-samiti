"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
  siteName: string;
  address: string;
  logoUrl: string | null;
}

const NAV_ITEMS: Array<{ key: keyof Dictionary["nav"]; href: string }> = [
  { key: "home", href: "" },
  { key: "about", href: "/about" },
  { key: "committee", href: "/committee" },
  { key: "activities", href: "/activities" },
  { key: "events", href: "/events" },
  { key: "notices", href: "/notices" },
  { key: "gallery", href: "/gallery" },
  { key: "transparency", href: "/transparency" },
  { key: "temple", href: "/temple" },
  { key: "contact", href: "/contact" },
];

export function Header({ locale, dict, siteName, address, logoUrl }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const otherLocale: Locale = locale === "ne" ? "en" : "ne";

  const switchedPath = pathname.startsWith(`/${locale}`)
    ? `/${otherLocale}${pathname.slice(locale.length + 1)}`
    : `/${otherLocale}`;

  function isActive(href: string) {
    const target = localePath(locale, href);
    if (href === "") return pathname === target || pathname === `${target}/`;
    return pathname === target || pathname.startsWith(`${target}/`);
  }

  return (
    <header className="bg-surface border-b-2 border-crimson/20 shadow-xs">
      {/* Top bar with address and language switcher */}
      <div className="bg-crimson text-white">
        <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="font-normal text-white/95">{address}</p>
          <div className="flex items-center gap-3">
            <Link
              href={switchedPath}
              hrefLang={otherLocale}
              className="inline-flex items-center gap-1.5 rounded border border-white/40 bg-crimson-dark/60 px-3 py-1 text-sm font-medium text-white hover:bg-white hover:text-crimson transition-colors"
            >
              <span aria-hidden="true">🌐</span>
              <span>{dict.languageSwitchLabel}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Identity + mobile menu toggle */}
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link href={localePath(locale)} className="flex items-center gap-3.5 group min-w-0">
          {logoUrl ? (
            <div className="h-14 w-14 rounded-full bg-surface border-2 border-saffron-border p-1 flex items-center justify-center shrink-0 overflow-hidden">
              <Image
                src={logoUrl}
                alt={siteName}
                width={52}
                height={52}
                className="h-full w-full object-contain"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="h-14 w-14 rounded-full bg-crimson text-saffron-light border-2 border-saffron-border flex items-center justify-center font-serif text-2xl font-bold shrink-0"
            >
              वि
            </div>
          )}
          <div className="min-w-0">
            <span className="block font-serif text-lg sm:text-xl md:text-2xl font-bold text-crimson leading-snug group-hover:text-crimson-dark">
              {siteName}
            </span>
            <span className="block text-sm text-ink-muted">{address}</span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          className="lg:hidden inline-flex items-center justify-center rounded-md border border-border bg-surface-muted px-3.5 py-2.5 text-base font-medium text-ink hover:bg-crimson-soft min-h-[44px]"
        >
          {menuOpen ? dict.menuClose : dict.menuOpen}
        </button>
      </div>

      {/* Navigation bar */}
      <nav
        id="main-navigation"
        aria-label={locale === "ne" ? "मुख्य मेनु" : "Main navigation"}
        className={`${menuOpen ? "block" : "hidden"} lg:block border-t border-border bg-surface-muted/70`}
      >
        <ul className="max-w-6xl mx-auto px-4 py-2 flex flex-col lg:flex-row lg:flex-wrap gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.key}>
                <Link
                  href={localePath(locale, item.href)}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-md px-3 py-2 text-base font-medium min-h-[44px] flex items-center ${
                    active
                      ? "bg-crimson text-white"
                      : "text-ink hover:bg-crimson-soft hover:text-crimson"
                  }`}
                >
                  {dict.nav[item.key]}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
