"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "./icons";
import { featuredResidences, priceNote } from "@/config/residences";
import { site } from "@/config/site";
import { gsap, prefersReducedMotion, queueSetup } from "@/lib/motion";

const enquire = (name: string) =>
  `https://wa.me/${site.contact.whatsapp.number}?text=${encodeURIComponent(
    `Hello Lussera Properties, I would like details of ${name}.`,
  )}`;

/**
 * Featured residences: each takes the full stage, and the next one glides over it.
 * The cards hold with CSS (position: sticky), so the browser keeps them perfectly still on
 * every device; script only darkens the card underneath and eases each one in.
 */
export default function Featured() {
  const ref = useRef<HTMLElement>(null);
  const list = featuredResidences;

  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion() || !list.length) return;
    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        const panels = gsap.utils.toArray<HTMLElement>(".residence");
        panels.forEach((panel, i) => {
          const media = panel.querySelector(".residence__media");
          const body = panel.querySelector(".residence__body");
          if (media) {
            gsap.fromTo(
              media,
              { scale: 1.18 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: true },
              },
            );
          }
          if (body) {
            gsap.fromTo(
              body,
              { opacity: 0, y: 48 },
              {
                opacity: 1,
                y: 0,
                ease: "power2.out",
                scrollTrigger: { trigger: panel, start: "top 55%", end: "top 5%", scrub: 0.6 },
              },
            );
          }
          if (i < panels.length - 1) {
            ScrollTriggerPin(panel);
          }
        });
      }, section);
    });

    function ScrollTriggerPin(panel: HTMLElement) {
      gsap.to(panel, {
        "--shade": 0.65,
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }

    return () => {
      cancel();
      ctx?.revert();
    };
  }, [list.length]);

  if (!list.length) return null;

  return (
    <section ref={ref} id="residences" className="featured" aria-labelledby="residences-title">
      <div className="container featured__intro">
        <p className="eyebrow" data-reveal>
          Featured residences
        </p>
        <h2 id="residences-title" className="display h2" data-reveal>
          Handpicked residences.
        </h2>
        <p className="lede" data-reveal>
          A selection of residences available through Lussera Properties, each one seen from every angle.
        </p>
        <Link className="btn btn--line featured__all" href="/residences" data-reveal>
          View all residences
        </Link>
      </div>
      <div className="featured__list">
        {list.map((r, i) => (
          <article key={r.slug} className="residence" style={{ zIndex: i + 1 }} aria-labelledby={`res-${r.slug}`}>
            <div className="residence__media">
              <Image src={r.images[0].src} alt={r.images[0].alt} fill sizes="(max-width: 767px) 80vw, 100vw" />
            </div>
            <div className="residence__veil" aria-hidden="true" />
            <div className="container residence__body">
              <h3 id={`res-${r.slug}`} className="residence__name">
                {r.name}
              </h3>
              <p className="residence__facts">
                <span>{r.area}</span>
                <span>{r.homes}</span>
                {r.priceFrom ? <span>From {r.priceFrom}</span> : null}
                {r.handover ? <span>Handover {r.handover}</span> : null}
              </p>
              <p className="residence__summary">{r.summary}</p>
              <div className="residence__actions">
                <a className="btn btn--solid" href={enquire(r.name)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Enquire
                </a>
                <Link className="btn btn--line" href={`/residences/${r.slug}`}>
                  View residence
                </Link>
              </div>
              {r.priceFrom ? <p className="residence__permit">{priceNote}</p> : null}
              {r.permit ? <p className="residence__permit">Permit {r.permit}</p> : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
