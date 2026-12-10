// app/sitemap.ts (Next.js App Router)
import type { MetadataRoute } from "next";

const SITE = "https://example.com";
const PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/pricing", priority: 0.8 },
  { path: "/faq", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.map(p => ({ url: `${SITE}${p.path}`, lastModified: now, changeFrequency: "weekly", priority: p.priority }));
}
