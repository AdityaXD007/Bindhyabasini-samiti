import type { Metadata } from "next";
import { SITE_URL } from "./api";
import { localePath, pickText, type Locale } from "./i18n";
import type { SiteSettings } from "./types";

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  settings,
}: {
  locale: Locale;
  path: string;
  title?: string;
  description?: string;
  settings: SiteSettings;
}): Metadata {
  const siteName = pickText(settings, "name", locale);
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const fallbackDesc =
    pickText(settings, "meta_description", locale) ||
    (locale === "ne"
      ? "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति, मिरुवा, पोखरा-२ को आधिकारिक वेबसाइट।"
      : "Official website of Bindhyabasini Religious Area Development Committee, Miruwa, Pokhara-2, Nepal.");
  const desc = description || fallbackDesc;
  const canonical = `${SITE_URL}${localePath(locale, path)}`;

  return {
    title: fullTitle,
    description: desc,
    alternates: {
      canonical,
      languages: {
        ne: `${SITE_URL}${localePath("ne", path)}`,
        en: `${SITE_URL}${localePath("en", path)}`,
        "x-default": `${SITE_URL}${localePath("ne", path)}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: canonical,
      siteName,
      locale: locale === "ne" ? "ne_NP" : "en_US",
      type: "website",
    },
  };
}
