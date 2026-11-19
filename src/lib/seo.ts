import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMetaInput = {
  /** Page title without the brand; the brand is added automatically */
  title: string;
  description: string;
  /** Path of the page, e.g. "/residences" */
  path: string;
  /** Optional share image, e.g. a residence photo */
  image?: { src: string; alt: string };
};

/** Default share image for every page without its own (1200 x 630). */
export const shareImage = {
  url: "/media/share.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name}: a new era of luxury living in Dubai.`,
};

/** Title, description, canonical link and share previews for one page. */
export function pageMeta({ title, description, path, image }: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  const images = image ? [{ url: image.src, alt: image.alt }] : [shareImage];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_GB",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}

/** Breadcrumb trail for search results. Home is added automatically. */
export function breadcrumbs(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/** Safe JSON for a <script type="application/ld+json"> tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
