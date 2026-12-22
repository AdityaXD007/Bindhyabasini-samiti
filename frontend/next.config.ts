import type { NextConfig } from "next";

const apiUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

function parseRemotePattern(rawUrl: string) {
  try {
    const u = new URL(rawUrl);
    return {
      protocol: u.protocol.replace(":", "") as "http" | "https",
      hostname: u.hostname,
      port: u.port || undefined,
      pathname: "/media/**",
    };
  } catch {
    return null;
  }
}

const remotePatterns: Array<{
  protocol: "http" | "https";
  hostname: string;
  port?: string;
  pathname: string;
}> = [
  { protocol: "http", hostname: "127.0.0.1", port: "8000", pathname: "/media/**" },
  { protocol: "http", hostname: "localhost", port: "8000", pathname: "/media/**" },
];

const configured = parseRemotePattern(apiUrl);
if (
  configured &&
  !remotePatterns.some(
    (p) =>
      p.protocol === configured.protocol &&
      p.hostname === configured.hostname &&
      (p.port ?? "") === (configured.port ?? ""),
  )
) {
  remotePatterns.push(configured);
}

const isLocalApi =
  apiUrl.includes("127.0.0.1") || apiUrl.includes("localhost");

const nextConfig: NextConfig = {
  images: {
    remotePatterns,
    // Next.js Image Optimizer blocks loopback IPs (127.0.0.1 / localhost) in production mode.
    unoptimized: process.env.NODE_ENV === "development" || isLocalApi,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
