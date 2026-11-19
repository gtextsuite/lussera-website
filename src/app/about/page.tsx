import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import ImageBand from "@/components/ImageBand";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "About Us",
  description:
    "Lussera Properties is a private property advisor in Dubai. Every residence we present is seen from every angle: the address, the residence and the value.",
  path: "/about",
});

const principles = [
  { title: "Assured, never loud", text: "We present fewer residences and know each one well. No pressure, no hurry." },
  { title: "Precise, never cold", text: "Clear facts on every home: the layout, the light, the payment plan, the handover." },
  { title: "Private by design", text: "Your enquiry handled personally, with viewings arranged around your time." },
];

const steps = [
  { title: "Conversation", text: "We listen first: how you want to live, invest, or both." },
  { title: "Shortlist", text: "A handful of residences that genuinely fit, each with the details that matter." },
  { title: "Private viewings", text: "We walk you through each home and its community in person." },
  { title: "Through to the keys", text: "Guidance on reservation, payment plan and registration until handover." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="About Lussera Properties"
        title="A new era of luxury living."
        intro="A private property advisor in Dubai, for buyers and investors who expect more than a listing."
        image={{ src: "/media/views/night-tower.webp", alt: "The Burj Khalifa lit at night" }}
      />
      <section className="section" aria-labelledby="principles-title">
        <div className="container split">
          <div className="split__media" data-reveal>
            <Image src="/media/views/night-lake.webp" alt="Downtown Dubai at night above the lake" fill sizes="(max-width: 899px) 100vw, 45vw" quality={80} />
          </div>
          <div>
            <p className="eyebrow" data-reveal>
              How we think
            </p>
            <h2 id="principles-title" className="display h2" data-reveal>
              Seen from every angle.
            </h2>
            <p className="lede split__lede" data-reveal>
              Every residence we present is chosen for its light, its view and its future value. We look at the address,
              the residence itself and the long-term case before it ever reaches you.
            </p>
            <div className="principles">
              {principles.map((p) => (
                <div key={p.title} className="glass-card" data-reveal>
                  <h3 className="glass-card__title">{p.title}</h3>
                  <p className="glass-card__text">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section section--tight journey" aria-labelledby="journey-title">
        <div className="container">
          <p className="eyebrow" data-reveal>
            How we work
          </p>
          <h2 id="journey-title" className="display h2" data-reveal>
            From the first conversation to the keys.
          </h2>
          <ol className="journey__list">
            {steps.map((s) => (
              <li key={s.title} className="journey__step glass-card" data-reveal>
                <h3 className="glass-card__title">{s.title}</h3>
                <p className="glass-card__text">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="journey__cta" data-reveal>
            <Link className="btn btn--solid" href="/residences">
              View residences
            </Link>
            <Link className="btn btn--line" href="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>
      <ImageBand
        image={{ src: "/media/views/boulevard.webp", alt: "A boulevard leading to the Burj Khalifa by day" }}
        caption="Downtown Dubai"
        title="Chosen for the light, the view and the future value."
      />
      <Faq />
      <Marquee />
      <CtaBand />
      <Footer />
    </>
  );
}
