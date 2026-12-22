import crypto from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

const ALLOWED_TAGS = new Set([
  "home",
  "settings",
  "about",
  "committee",
  "activities",
  "events",
  "notices",
  "albums",
  "transparency",
  "donations",
  "temple",
  "sitemap",
]);

function secretsMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  const expected = process.env.REVALIDATE_SECRET || "";
  const provided = request.headers.get("x-revalidate-secret") || "";

  if (!expected || !provided || !secretsMatch(provided, expected)) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  let body: { tags?: unknown } = {};
  try {
    body = (await request.json()) as { tags?: unknown };
  } catch {
    return NextResponse.json({ detail: "Invalid JSON" }, { status: 400 });
  }

  const rawTags = Array.isArray(body.tags) ? body.tags : [];
  const validTags = rawTags
    .filter((t): t is string => typeof t === "string" && ALLOWED_TAGS.has(t));

  for (const tag of validTags) {
    // Immediate expiry so urgent notices appear on the very next request.
    revalidateTag(tag, { expire: 0 });
  }

  return NextResponse.json({ revalidated: validTags, now: Date.now() });
}
