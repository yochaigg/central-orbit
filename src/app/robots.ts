import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Private guides are kept out of the index with X-Robots-Tag: noindex in
// public/_headers. They are not disallowed here, because Google must be able
// to crawl a URL to see its noindex header.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://www.central-orbit.com/sitemap.xml",
  };
}
