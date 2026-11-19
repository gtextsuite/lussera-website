import type { MetadataRoute } from "next";
import { publishedResidences } from "@/config/residences";
import { site } from "@/config/site";

/** Pages and their main photographs, so search engines can index both. */
const pageImages: Record<string, string[]> = {
  "": ["/media/share.jpg", "/media/film-poster.webp"],
  "/addresses": ["/media/area-downtown.webp", "/media/area-marina.webp", "/media/area-palm.webp"],
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/residences", "/addresses", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/privacy" || path === "/terms" ? 0.3 : 0.8,
      ...(pageImages[path] ? { images: pageImages[path].map((src) => `${site.url}${src}`) } : {}),
    })),
    ...publishedResidences.map((r) => ({
      url: `${site.url}/residences/${r.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      images: r.images.map((img) => `${site.url}${img.src}`),
    })),
  ];
}
