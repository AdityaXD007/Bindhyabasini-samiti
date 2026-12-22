import Image from "next/image";
import Link from "next/link";
import { NepaliBorderStrip } from "./NepaliOrnament";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, pickText, type Locale } from "@/lib/i18n";
import type { SiteSettings } from "@/lib/types";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
  logoUrl: string;
}

export function Footer({ locale, dict, settings, logoUrl }: FooterProps) {
  const siteName = pickText(settings, "name", locale) || dict.siteNameFallback;
  const address = pickText(settings, "address", locale) || dict.addressFallback;
  const officeHours = pickText(settings, "office_hours", locale);
  const footerText = pickText(settings, "footer_text", locale);

  return (
    <footer className="mt-16 bg-crimson-dark text-white">
      <NepaliBorderStrip />
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-12 w-12 rounded-full bg-surface border border-saffron-border p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
              <Image
                src={logoUrl}
                alt={siteName}
                width={44}
                height={44}
                className="h-full w-full object-contain"
              />
            </div>
            <h2 className="font-serif text-xl font-bold text-saffron-light">{siteName}</h2>
          </div>
          <p className="text-base text-white/90">{address}</p>
          {officeHours && <p className="text-sm text-white/80 mt-2">{officeHours}</p>}
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            {settings.facebook_url && (
              <a
                href={settings.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-saffron-light hover:text-white"
              >
                Facebook
              </a>
            )}
            {settings.youtube_url && (
              <a
                href={settings.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-saffron-light hover:text-white"
              >
                YouTube
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-serif text-lg font-bold text-saffron-light mb-3">{dict.footer.organisationLinks}</h3>
          <ul className="space-y-2 text-base">
            <li>
              <Link href={localePath(locale, "/about")} className="text-white/90 hover:text-white underline-offset-4 hover:underline">
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/committee")} className="text-white/90 hover:text-white underline-offset-4 hover:underline">
                {dict.nav.committee}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/activities")} className="text-white/90 hover:text-white underline-offset-4 hover:underline">
                {dict.nav.activities}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/temple")} className="text-white/90 hover:text-white underline-offset-4 hover:underline">
                {dict.nav.temple}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-lg font-bold text-saffron-light mb-3">{dict.footer.publicInfo}</h3>
          <ul className="space-y-2 text-base">
            <li>
              <Link href={localePath(locale, "/notices")} className="text-white/90 hover:text-white underline-offset-4 hover:underline">
                {dict.nav.notices}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/events")} className="text-white/90 hover:text-white underline-offset-4 hover:underline">
                {dict.nav.events}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/transparency")} className="text-white/90 hover:text-white underline-offset-4 hover:underline">
                {dict.nav.transparency}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/contact")} className="text-white/90 hover:text-white underline-offset-4 hover:underline">
                {dict.nav.contact}
              </Link>
            </li>
          </ul>
          <div className="mt-4 text-sm text-white/85 space-y-1">
            <p>
              {dict.contact.phoneLabel}: {settings.phone || dict.contact.toBeAdded}
            </p>
            <p>
              {dict.contact.emailLabel}: {settings.email || dict.contact.toBeAdded}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 py-4 text-sm text-white/85 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p>{footerText || dict.footer.rightsNote}</p>
          <p>{address}</p>
        </div>
      </div>
    </footer>
  );
}
