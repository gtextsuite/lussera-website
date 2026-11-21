import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import WhyDubai from "@/components/WhyDubai";
import ImageBand from "@/components/ImageBand";
import PageHero from "@/components/PageHero";
import ResidenceBrowser from "@/components/ResidenceBrowser";
import { priceNote, residences } from "@/config/residences";
import { site, whatsappHref } from "@/config/site";

export const metadata: Metadata = pageMeta({
  title: "Luxury Apartments & Villas for Sale in Dubai",
  description:
    "Handpicked residences across Dubai: villas, townhouses and apartments in Business Bay, Downtown Dubai, Jumeirah Lake Towers, Jumeirah Village Circle and Academic City.",
  path: "/residences",
});

export default function ResidencesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Residences", path: "/residences" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Residences in Dubai",
          itemListElement: residences.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: r.name,
            url: `${site.url}/residences/${r.slug}`,
          })),
        }}
      />
      <PageHero
        eyebrow="Residences"
        title="Handpicked residences."
        intro="Villas, townhouses and apartments across Dubai, each one seen from every angle before it is presented to you."
        image={{ src: "/media/views/marina.webp", alt: "Residential towers along the canal in Dubai Marina" }}
      />
      <section className="section residences" aria-label="All residences">
        <div className="container">
          <ResidenceBrowser list={residences} />
          <p className="price-note">{priceNote}</p>
          <div className="glass-band" data-reveal>
            <div>
              <h2 className="display glass-band__title">Looking for something specific?</h2>
              <p className="glass-band__text">Tell us the area, the size and the budget. We will come back with a shortlist.</p>
            </div>
            <a className="btn btn--solid" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Speak on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <ImageBand
        image={{ src: "/media/views/marina.webp", alt: "Residential towers along the canal in Dubai Marina" }}
        caption="Dubai Marina"
        title="From the water's edge to the heart of the city."
      />
      <WhyDubai />
      <CtaBand />
      <Footer />
    </>
  );
}
