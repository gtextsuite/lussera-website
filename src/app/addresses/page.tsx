import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import WhyDubai from "@/components/WhyDubai";
import ImageBand from "@/components/ImageBand";
import PageHero from "@/components/PageHero";
import { residences } from "@/config/residences";

export const metadata: Metadata = pageMeta({
  title: "Best Areas to Buy Property in Dubai",
  description:
    "Downtown Dubai, Dubai Marina, Palm Jumeirah, Business Bay, Jumeirah Lake Towers, Jumeirah Village Circle and Academic City: the communities where Lussera Properties clients live and invest.",
  path: "/addresses",
});

const featured = [
  {
    name: "Downtown Dubai",
    text: "Home of the Burj Khalifa and The Dubai Mall, at the centre of the city. Residences here look over the boulevard, the fountain lake and the skyline.",
    image: "/media/area-downtown.webp",
    alt: "A palm-lined boulevard leading to the Burj Khalifa in Downtown Dubai",
  },
  {
    name: "Dubai Marina",
    text: "Waterfront towers, yachts and promenades set along a canal that runs through the district, with the beach a short walk away.",
    image: "/media/area-marina.webp",
    alt: "Yachts moored along the canal between residential towers in Dubai Marina",
  },
  {
    name: "Palm Jumeirah",
    text: "The palm-shaped island of beachfront villas and residences, crowned by Atlantis The Palm.",
    image: "/media/area-palm.webp",
    alt: "Beachfront villas on the fronds of Palm Jumeirah with Atlantis The Palm beyond",
  },
];

const more = [
  {
    name: "Business Bay",
    text: "A central district of homes and offices along the Dubai Canal, next to Downtown Dubai.",
  },
  {
    name: "Jumeirah Lake Towers",
    text: "Towers set around a series of lakes, beside Dubai Marina.",
  },
  {
    name: "Jumeirah Village Circle",
    text: "A residential community of apartments, townhouses and villas between Al Khail Road and Sheikh Mohammed Bin Zayed Road.",
  },
  {
    name: "Dubai International Academic City",
    text: "A growing district home to university campuses and new villa communities.",
  },
];

export default function AddressesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Addresses", path: "/addresses" }])} />
      <PageHero
        eyebrow="Addresses"
        title="Dubai's defining addresses."
        intro="Every community has its own rhythm. Here is what living in each is like."
        image={{ src: "/media/area-palm.webp", alt: "Aerial view of Palm Jumeirah" }}
      />
      <section className="section" aria-label="Featured addresses">
        <div className="container area-list">
          {featured.map((a, i) => (
            <article key={a.name} className={`area${i % 2 ? " area--flip" : ""}`}>
              <div className="area__media" data-reveal>
                <Image src={a.image} alt={a.alt} fill sizes="(max-width: 899px) 100vw, 55vw" quality={80} />
              </div>
              <div className="area__body" data-reveal>
                <h2 className="display area__name">{a.name}</h2>
                <p className="area__text">{a.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ImageBand
        image={{ src: "/media/views/night-lake.webp", alt: "Downtown Dubai at night above the lake" }}
        caption="Downtown Dubai"
        title="The city, after dark."
      />
      <section className="section section--tight" aria-labelledby="more-areas">
        <div className="container">
          <h2 id="more-areas" className="display h2" data-reveal>
            More communities.
          </h2>
          <div className="glass-grid">
            {more.map((a) => {
              const here = residences.filter((r) => r.area === a.name);
              return (
                <article key={a.name} className="glass-card" data-reveal>
                  <h3 className="glass-card__title">{a.name}</h3>
                  <p className="glass-card__text">{a.text}</p>
                  {here.length ? (
                    <p className="glass-card__links">
                      {here.map((r) => (
                        <Link key={r.slug} href={`/residences/${r.slug}`} className="pill-link">
                          {r.name}
                        </Link>
                      ))}
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <WhyDubai />
      <CtaBand />
      <Footer />
    </>
  );
}
