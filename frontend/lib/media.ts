import fs from "node:fs";
import path from "node:path";
import credits from "./photoCredits.json";

const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "images");
const IMAGE_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".svg"];

export type LocalImageBase = "hero" | "intro" | "card" | "temple" | "logo";

export interface PhotoCredit {
  file: string;
  usage: string;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

/**
 * Look for a local photo in `frontend/public/images/` (e.g. `hero.jpg`),
 * falling back to the designed SAMPLE SVG placeholder.
 */
export function resolveLocalImage(baseName: LocalImageBase): string {
  for (const ext of IMAGE_EXTS) {
    if (fs.existsSync(path.join(PUBLIC_IMAGES_DIR, `${baseName}${ext}`))) {
      return `/images/${baseName}${ext}`;
    }
  }
  if (baseName === "logo") return "/images/logo.svg";
  const placeholder = baseName === "temple" ? "intro" : baseName;
  return `/images/${placeholder}-placeholder.svg`;
}

/** Prefer an image uploaded in Django admin, then a local photo, then the SAMPLE placeholder. */
export function resolveImageUrl(adminUrl: string | null | undefined, fallbackBase: LocalImageBase): string {
  if (adminUrl && adminUrl.trim()) return adminUrl;
  return resolveLocalImage(fallbackBase);
}

/** Attribution for a bundled Creative Commons photo, or null for admin uploads / placeholders. */
export function creditFor(src: string): PhotoCredit | null {
  return (credits as PhotoCredit[]).find((c) => c.file === src) ?? null;
}
