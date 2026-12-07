import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://www.central-orbit.com";

// Indexable pages only. /skincare canonicalises to /china-skincare and
// /china-skincare-guides is noindex, so both are left out.
const PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/doing-business-in-china", priority: 0.95, changeFrequency: "monthly" },
  { path: "/china", priority: 0.9, changeFrequency: "monthly" },
  { path: "/china-skincare", priority: 0.8, changeFrequency: "monthly" },
  { path: "/latam", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/markets", priority: 0.6, changeFrequency: "yearly" },
  { path: "/clients", priority: 0.6, changeFrequency: "yearly" },
  { path: "/waste-to-energy", priority: 0.5, changeFrequency: "yearly" },
  { path: "/k-beauty-latam/", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-07");
  return PAGES.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
