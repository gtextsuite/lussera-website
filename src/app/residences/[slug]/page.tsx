import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import ImageBand from "@/components/ImageBand";
import PageHero from "@/components/PageHero";
import ResidenceCard from "@/components/ResidenceCard";
import { WhatsAppIcon, PhoneIcon } from "@/components/icons";
import { priceNote, residences } from "@/config/residences";
import { site } from "@/config/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return residences.map((r) => ({ slug: r.slug }));
}

export const dynamicParams = false;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const r = residences.find((x) => x.slug === slug);
  if (!r) return {};
  return pageMeta({
    title: `${r.name} in ${r.area}`,
    description: `${r.name}: ${r.homes.toLowerCase()} in ${r.area}, Dubai. ${r.summary} Enquire with Lussera Properties.`,
    path: `/residences/${r.slug}`,
    image: { src: `/media/share/${r.slug}.jpg`, alt: r.images[0]?.alt ?? r.name },
  });
}

export default async function ResidencePage({ params }: Params) {
  const { slug } = await params;
  const r = residences.find((x) => x.slug === slug);
  if (!r) notFound();
  const others = residences.filter((x) => x.slug !== r.slug).slice(0, 3);
  const message = encodeURIComponent(`Hello Lussera Properties, I would like details of ${r.name}.`);
  const wa = `https://wa.me/${site.contact.whatsapp.number}?text=${message}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Residence",
    "@id": `${site.url}/residences/${r.slug}#residence`,
    name: r.name,
    description: r.summary,
    url: `${site.url}/residences/${r.slug}`,
    image: r.images.map((img) => `${site.url}${img.src}`),
    address: {
      "@type": "PostalAddress",
      addressLocality: r.area,
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd
        data={breadcrumbs([
          { name: "Residences", path: "/residences" },
          { name: r.name, path: `/residences/${r.slug}` },
        ])}
      />
      <PageHero eyebrow={r.area} title={r.name} intro={r.summary} image={r.images[0]} />
      <section className="section detail" aria-label={`About ${r.name}`}>
        <div className="container detail__grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/residences">Residences</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{r.name}</span>
            </nav>
            <dl className="facts-list" data-reveal>
              <div>
                <dt>Area</dt>
                <dd>{r.area}</dd>
              </div>
              <div>
                <dt>Homes</dt>
                <dd>{r.homes}</dd>
              </div>
              {r.priceFrom ? (
                <div>
                  <dt>Starting from</dt>
                  <dd>{r.priceFrom}</dd>
                </div>
              ) : null}
              {r.handover ? (
                <div>
                  <dt>Handover</dt>
                  <dd>{r.handover}</dd>
                </div>
              ) : null}
              {r.permit ? (
                <div>
                  <dt>Advertising permit</dt>
                  <dd>{r.permit}</dd>
                </div>
              ) : null}
            </dl>
            {r.priceFrom ? <p className="price-note">{priceNote}</p> : null}
            <div className="receive" data-reveal>
              <h2 className="display receive__title">What we send you</h2>
              <ul className="receive__list">
                <li>Floor plans and current availability</li>
                <li>Prices and the developer&rsquo;s payment plan</li>
                <li>Expected handover and service charges</li>
                <li>A private viewing, arranged around your time</li>
              </ul>
            </div>
            {r.images.length > 1 ? (
              <div className="gallery">
                {r.images.slice(1).map((img) => (
                  <div key={img.src} className="gallery__item" data-reveal>
                    <Image src={img.src} alt={img.alt} fill sizes="(max-width: 899px) 100vw, 50vw" quality={80} />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          <aside className="glass-panel detail__aside" data-reveal>
            <h2 className="display glass-panel__title">Arrange a private viewing</h2>
            <p className="glass-panel__text">
              Floor plans, availability, prices and payment plans for {r.name}, sent to you directly.
            </p>
            <a className="btn btn--solid" href={wa} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Enquire on WhatsApp
            </a>
            <a className="btn btn--line" href={`tel:${site.contact.phone.tel}`}>
              <PhoneIcon />
              Call {site.contact.phone.display}
            </a>
          </aside>
        </div>
      </section>
      <ImageBand
        image={{ src: "/media/views/night-tower.webp", alt: "The Burj Khalifa lit at night" }}
        caption="Lussera Properties"
        title="Seen from every angle."
      />
      {others.length ? (
        <section className="section more" aria-labelledby="more-title">
          <div className="container">
            <h2 id="more-title" className="display h2 more__title" data-reveal>
              More residences
            </h2>
            <div className="res-grid">
              {others.map((o) => (
                <ResidenceCard key={o.slug} residence={o} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <CtaBand title={`See ${r.name} in person.`} />
      <Footer />
    </>
  );
}
