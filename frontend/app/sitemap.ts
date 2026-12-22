import type { MetadataRoute } from "next";
import { getSitemapData, SITE_URL } from "@/lib/api";
import { LOCALES, localePath } from "@/lib/i18n";

const STATIC_PATHS = [
  "",
  "/about",
  "/committee",
  "/activities",
  "/events",
  "/notices",
  "/gallery",
  "/transparency",
  "/temple",
  "/contact",
];

function entryForPath(path: string, lastModified?: Date): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: `${SITE_URL}${localePath(locale, path)}`,
    lastModified,
    alternates: {
      languages: {
        ne: `${SITE_URL}${localePath("ne", path)}`,
        en: `${SITE_URL}${localePath("en", path)}`,
      },
    },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  for (const p of STATIC_PATHS) {
    entries.push(...entryForPath(p));
  }

  const res = await getSitemapData();
  if (res.data) {
    const dynamicGroups: Array<[string, Array<{ slug: string; updated_at: string }>]> = [
      ["/activities", res.data.activities],
      ["/events", res.data.events],
      ["/notices", res.data.notices],
      ["/gallery", res.data.albums],
    ];
    for (const [prefix, items] of dynamicGroups) {
      for (const item of items) {
        const dt = item.updated_at ? new Date(item.updated_at) : undefined;
        entries.push(
          ...entryForPath(
            `${prefix}/${item.slug}`,
            dt && !Number.isNaN(dt.getTime()) ? dt : undefined,
          ),
        );
      }
    }
  }

  return entries;
}
