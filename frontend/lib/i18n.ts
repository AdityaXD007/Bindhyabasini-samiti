export const LOCALES = ["ne", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ne";

export function isLocale(value: string): value is Locale {
  return value === "ne" || value === "en";
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path.startsWith("/") ? path : path ? `/${path}` : "";
  return `/${locale}${clean}`;
}

/** Pick `<field>_ne` or `<field>_en` with fallback to the other language. */
export function pickText<T extends object>(
  obj: T | null | undefined,
  field: string,
  locale: Locale,
): string {
  if (!obj) return "";
  const record = obj as Record<string, unknown>;
  const primary = record[`${field}_${locale}`];
  const fallback = record[`${field}_${locale === "ne" ? "en" : "ne"}`];
  if (typeof primary === "string" && primary.trim()) return primary;
  if (typeof fallback === "string" && fallback.trim()) return fallback;
  return "";
}

const DEVANAGARI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

export function toDevanagariDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)] ?? d);
}

const BS_MONTHS_NE = [
  "वैशाख",
  "जेठ",
  "असार",
  "साउन",
  "भदौ",
  "असोज",
  "कात्तिक",
  "मंसिर",
  "पुस",
  "माघ",
  "फागुन",
  "चैत",
];

/**
 * Format an API date pair:
 * - On Nepali (`ne`): displays BS date in Devanagari (e.g. `२०८३ पुस ६`).
 * - On English (`en`): displays AD date (e.g. `21 Dec 2026`).
 */
export function formatDate(
  adDate: string | null | undefined,
  bsDate: string | null | undefined,
  locale: Locale,
): string {
  if (locale === "ne" && bsDate) {
    const parts = bsDate.split("-");
    if (parts.length === 3) {
      const [y, m, d] = parts.map(Number);
      const monthName = BS_MONTHS_NE[m - 1];
      if (y && monthName && d) {
        return `${toDevanagariDigits(y)} ${monthName} ${toDevanagariDigits(d)}`;
      }
    }
    return toDevanagariDigits(bsDate);
  }
  if (!adDate) return "";
  const parsed = new Date(`${adDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return adDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function formatDateRange(
  startAd: string | null | undefined,
  startBs: string | null | undefined,
  endAd: string | null | undefined,
  endBs: string | null | undefined,
  locale: Locale,
): string {
  const start = formatDate(startAd, startBs, locale);
  if (!start) return "";
  if (!endAd || endAd === startAd) return start;
  const end = formatDate(endAd, endBs, locale);
  return end ? `${start} – ${end}` : start;
}

export function formatFileSize(bytes: number | null | undefined, locale: Locale): string {
  if (!bytes || bytes <= 0) return "";
  let text: string;
  if (bytes < 1024) {
    text = `${bytes} B`;
  } else if (bytes < 1024 * 1024) {
    text = `${Math.round(bytes / 1024)} KB`;
  } else {
    text = `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return locale === "ne" ? toDevanagariDigits(text) : text;
}

export function formatCurrencyNPR(amount: string | number | null | undefined, locale: Locale): string {
  if (amount === null || amount === undefined || amount === "") return "";
  const num = Number(amount);
  if (Number.isNaN(num)) return String(amount);
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
  }).format(num);
  return locale === "ne" ? `रु. ${toDevanagariDigits(formatted)}` : `NPR ${formatted}`;
}
