import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SampleBanner } from "@/components/SampleBanner";
import { SmoothScroll } from "@/components/SmoothScroll";
import { getSiteSettings, SITE_URL } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, pickText, type Locale } from "@/lib/i18n";
import { resolveImageUrl } from "@/lib/media";
import "../globals.css";

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-devanagari",
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["600", "700"],
  variable: "--font-noto-serif-devanagari",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const settings = await getSiteSettings();
  const siteName = pickText(settings, "name", locale);
  const desc =
    pickText(settings, "meta_description", locale) ||
    (locale === "ne"
      ? "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति, मिरुवा, पोखरा-२ को आधिकारिक वेबसाइट।"
      : "Official website of Bindhyabasini Religious Area Development Committee, Miruwa, Pokhara-2, Nepal.");

  return {
    metadataBase: new URL(SITE_URL),
    title: siteName,
    description: desc,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const settings = await getSiteSettings();
  const siteName = pickText(settings, "name", locale) || dict.siteNameFallback;
  const address = pickText(settings, "address", locale) || dict.addressFallback;
  const logoSrc = resolveImageUrl(settings.logo, "logo");

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.name_en || "Bindhyabasini Religious Area Development Committee",
    alternateName: settings.name_ne || "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति",
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Miruwa, Pokhara-2",
      addressLocality: "Pokhara",
      addressCountry: "NP",
    },
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.phone ? { telephone: settings.phone } : {}),
  };

  return (
    <html
      lang={locale}
      className={`${notoSansDevanagari.variable} ${notoSerifDevanagari.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <SmoothScroll />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-crimson focus:px-4 focus:py-2 focus:text-white focus:font-semibold"
        >
          {dict.skipToContent}
        </a>

        {settings.has_sample_content && <SampleBanner text={dict.sampleBanner} />}

        <Header
          locale={locale}
          dict={dict}
          siteName={siteName}
          address={address}
          logoUrl={logoSrc}
        />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer locale={locale} dict={dict} settings={settings} logoUrl={logoSrc} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
