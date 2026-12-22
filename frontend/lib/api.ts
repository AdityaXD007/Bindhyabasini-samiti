import type {
  AboutResponse,
  Activity,
  Album,
  CommitteeMember,
  DonationSummary,
  EventItem,
  HomeResponse,
  Notice,
  Paginated,
  SiteSettings,
  SitemapResponse,
  TempleResponse,
  TransparencyDocument,
} from "./types";

const API_BASE = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(
  /\/+$/,
  "",
);

export const PUBLIC_API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(
  /\/+$/,
  "",
);

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

const DEFAULT_REVALIDATE = 300; // 5-minute ISR backup (admin saves also trigger immediate revalidation)
const FETCH_TIMEOUT_MS = 6000;

export const FALLBACK_SETTINGS: SiteSettings = {
  name_ne: "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति",
  name_en: "Bindhyabasini Religious Area Development Committee",
  tagline_ne: "",
  tagline_en: "",
  logo: null,
  hero_image: null,
  intro_image: null,
  intro_ne: "",
  intro_en: "",
  address_ne: "मिरुवा, पोखरा-२",
  address_en: "Miruwa, Pokhara-2",
  phone: "",
  email: "",
  office_hours_ne: "",
  office_hours_en: "",
  map_latitude: null,
  map_longitude: null,
  map_embed_url: "",
  facebook_url: "",
  youtube_url: "",
  footer_text_ne: "",
  footer_text_en: "",
  meta_description_ne: "",
  meta_description_en: "",
  has_sample_content: false,
};

export interface FetchResult<T> {
  data: T | null;
  status: number | null;
  offline: boolean;
}

async function apiGet<T>(path: string, tags: string[]): Promise<FetchResult<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  const cacheOptions: RequestInit =
    process.env.NODE_ENV === "development"
      ? { cache: "no-store" }
      : { next: { revalidate: DEFAULT_REVALIDATE, tags } };
  try {
    const res = await fetch(`${API_BASE}/api/v1/${path}`, {
      headers: { Accept: "application/json" },
      ...cacheOptions,
      signal: controller.signal,
    });
    if (!res.ok) {
      return { data: null, status: res.status, offline: res.status >= 500 };
    }
    const data = (await res.json()) as T;
    return { data, status: res.status, offline: false };
  } catch {
    return { data: null, status: null, offline: true };
  } finally {
    clearTimeout(timer);
  }
}

function buildQuery(params: Record<string, string | number | boolean | undefined | null>): string {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") {
      qs.set(k, String(v));
    }
  }
  const str = qs.toString();
  return str ? `?${str}` : "";
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const res = await apiGet<SiteSettings>("site-settings/", ["settings"]);
  return res.data ?? FALLBACK_SETTINGS;
}

export function getHomeData() {
  return apiGet<HomeResponse>("home/", ["home", "settings", "notices", "events", "activities", "albums"]);
}

export function getAboutData() {
  return apiGet<AboutResponse>("about/", ["about"]);
}

export function getCommitteeMembers(params: { current?: string; page?: number } = {}) {
  const q = buildQuery({ current: params.current, page: params.page, page_size: 48 });
  return apiGet<Paginated<CommitteeMember>>(`committee-members/${q}`, ["committee"]);
}

export function getActivities(params: { category?: string; page?: number } = {}) {
  const q = buildQuery({ category: params.category, page: params.page });
  return apiGet<Paginated<Activity>>(`activities/${q}`, ["activities"]);
}

export function getActivityBySlug(slug: string) {
  return apiGet<Activity>(`activities/${encodeURIComponent(slug)}/`, ["activities"]);
}

export function getEvents(params: { upcoming?: boolean; past?: boolean; navadurga?: boolean; page?: number } = {}) {
  const q = buildQuery({
    upcoming: params.upcoming ? "true" : undefined,
    past: params.past ? "true" : undefined,
    navadurga: params.navadurga ? "true" : undefined,
    page: params.page,
  });
  return apiGet<Paginated<EventItem>>(`events/${q}`, ["events"]);
}

export function getEventBySlug(slug: string) {
  return apiGet<EventItem>(`events/${encodeURIComponent(slug)}/`, ["events"]);
}

export function getNotices(params: { category?: string; search?: string; page?: number } = {}) {
  const q = buildQuery({ category: params.category, search: params.search, page: params.page });
  return apiGet<Paginated<Notice>>(`notices/${q}`, ["notices"]);
}

export function getNoticeBySlug(slug: string) {
  return apiGet<Notice>(`notices/${encodeURIComponent(slug)}/`, ["notices"]);
}

export function getAlbums(params: { page?: number } = {}) {
  const q = buildQuery({ page: params.page });
  return apiGet<Paginated<Album>>(`albums/${q}`, ["albums"]);
}

export function getAlbumBySlug(slug: string) {
  return apiGet<Album>(`albums/${encodeURIComponent(slug)}/`, ["albums"]);
}

export function getTransparencyDocs(params: { type?: string; fiscal_year?: string; page?: number } = {}) {
  const q = buildQuery({ type: params.type, fiscal_year: params.fiscal_year, page: params.page, page_size: 24 });
  return apiGet<Paginated<TransparencyDocument>>(`transparency/${q}`, ["transparency"]);
}

export function getDonationSummaries(params: { fiscal_year?: string; page?: number } = {}) {
  const q = buildQuery({ fiscal_year: params.fiscal_year, page: params.page, page_size: 24 });
  return apiGet<Paginated<DonationSummary>>(`donation-summaries/${q}`, ["donations"]);
}

export function getTempleData() {
  return apiGet<TempleResponse>("temple/", ["temple"]);
}

export function getSitemapData() {
  return apiGet<SitemapResponse>("sitemap/", ["sitemap"]);
}
