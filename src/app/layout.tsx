import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { site } from "@/config/site";
import { jsonLd, shareImage } from "@/lib/seo";
import "./globals.css";

const cinzel = localFont({
  src: [{ path: "../fonts/cinzel-latin-700-normal.woff2", weight: "700", style: "normal" }],
  variable: "--font-cinzel",
  display: "swap",
  preload: true,
});

const montserrat = localFont({
  src: [
    { path: "../fonts/montserrat-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/montserrat-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  verification: {
    ...(site.verification.google ? { google: site.verification.google } : {}),
    ...(site.verification.bing ? { other: { "msvalidate.01": site.verification.bing } } : {}),
  },
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Luxury Real Estate & Off-Plan Property in Dubai`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    url: "/",
    title: `${site.name} | Luxury Real Estate & Off-Plan Property in Dubai`,
    description: site.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Luxury Real Estate & Off-Plan Property in Dubai`,
    description: site.description,
    images: [shareImage],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0A2A21",
  colorScheme: "dark",
};

const organisation = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: [site.shortName, "Lussera Properties Dubai", "Lussera Real Estate"],
      url: site.url,
      image: `${site.url}/media/share.jpg`,
      description: site.description,
      slogan: site.tagline,
      email: site.contact.email,
      telephone: site.contact.phone.tel,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.contact.address.street,
        addressLocality: site.contact.address.city,
        addressCountry: site.contact.address.countryCode,
      },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        ...[
          "Downtown Dubai",
          "Business Bay",
          "Dubai Marina",
          "Palm Jumeirah",
          "Jumeirah Lake Towers",
          "Jumeirah Village Circle",
          "Dubai International Academic City",
        ].map((name) => ({ "@type": "Place", name })),
      ],
      ...(site.profiles.length ? { sameAs: site.profiles } : {}),
      knowsAbout: [
        "Dubai real estate",
        "Off-plan property in Dubai",
        "Luxury apartments in Dubai",
        "Villas and townhouses in Dubai",
        "UAE Golden Visa through property",
      ],
      logo: `${site.url}/icons/icon-512.png`,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: site.contact.phone.tel,
          email: site.contact.email,
          areaServed: "AE",
          availableLanguage: ["English"],
        },
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: site.contact.phoneAlt.tel,
          areaServed: "AE",
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: site.shortName,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

/**
 * Runs before first paint:
 * - marks the page for entrance animations (unless reduce motion is on), so nothing flashes
 * - takes over scroll restoration on reloads and #links, so pinned scenes never make the page jump
 * - on phones and tablets, notes the screen height once, so sections sized to the screen
 *   do not change size (and move the page) when the address bar slides in and out
 */
const bootScript = `try{var d=document.documentElement,m=!matchMedia('(prefers-reduced-motion: reduce)').matches;if(m){d.classList.add('js-motion')}if('scrollRestoration' in history){history.scrollRestoration='manual'}var n=performance.getEntriesByType('navigation')[0],t=n&&n.type,s=0;try{s=+sessionStorage.getItem('lussera:scroll:'+location.pathname)||0}catch(e){}if(((t==='reload'||t==='back_forward')&&s>0)||location.hash.length>1){d.classList.add('is-restoring')}if(matchMedia('(pointer: coarse)').matches){var w=innerWidth,f=function(){d.style.setProperty('--screen-h',innerHeight+'px')};f();addEventListener('resize',function(){if(innerWidth!==w){w=innerWidth;f()}})}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${cinzel.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {/* The film's still frame is the first thing seen: fetch it ahead of everything else */}
        <link rel="preload" as="image" href="/media/film-poster.webp" fetchPriority="high" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(organisation)}
        />
      </head>
      <body>
        <Motion />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
