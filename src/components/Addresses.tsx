"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, queueSetup, ScrollTrigger } from "@/lib/motion";

const areas = [
  {
    name: "Downtown Dubai",
    text: "Home of the Burj Khalifa and The Dubai Mall, at the centre of the city.",
    image: "/media/area-downtown.webp",
    alt: "Aerial view along a palm-lined boulevard towards the Burj Khalifa in Downtown Dubai",
  },
  {
    name: "Dubai Marina",
    text: "Waterfront towers, yachts and promenades set along a canal that runs through the district.",
    image: "/media/area-marina.webp",
    alt: "Yachts moored along the canal between residential towers in Dubai Marina",
  },
  {
    name: "Palm Jumeirah",
    text: "The palm-shaped island of beachfront villas and residences, crowned by Atlantis The Palm.",
    image: "/media/area-palm.webp",
    alt: "Aerial view of beachfront villas on the fronds of Palm Jumeirah with Atlantis The Palm beyond",
  },
];

export default function Addresses() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        // Every screen: the section holds and the addresses travel sideways
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const track = section.querySelector<HTMLElement>(".addresses__track");
          if (!track) return;
          const cards = track.querySelectorAll<HTMLElement>(".address-card");
          const last = cards[cards.length - 1];
          // Travel until the last picture sits one page margin from the right edge
          const distance = () => {
            if (!last) return 0;
            const gutter = parseFloat(getComputedStyle(track).paddingLeft) || 0;
            return Math.max(0, last.offsetLeft + last.offsetWidth + gutter - document.documentElement.clientWidth);
          };
          // The section holds with CSS (sticky) inside its wrapper, which is given exactly the
          // scroll room the sideways travel needs: the browser keeps it still on every device
          const wrap = section.parentElement;
          const size = () => {
            if (wrap) wrap.style.height = `${section.offsetHeight + distance()}px`;
          };
          size();
          ScrollTrigger.addEventListener("refreshInit", size);
          const move = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap ?? section,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
          gsap.utils.toArray<HTMLElement>(".address-card").forEach((card) => {
            const media = card.querySelector(".address-card__media");
            if (!media) return;
            gsap.fromTo(
              media,
              { xPercent: -6 },
              {
                xPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: move,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              },
            );
          });
          return () => {
            ScrollTrigger.removeEventListener("refreshInit", size);
            if (wrap) wrap.style.height = "";
          };
        });
      }, section);
    });

    return () => {
      cancel();
      ctx?.revert();
      mm.revert();
    };
  }, []);

  return (
    // React owns this wrapper; the pinned section inside may be moved by the scroll engine
    <div className="addresses-track">
      <section ref={ref} id="addresses" className="addresses" data-anchor-offset="0" aria-labelledby="addresses-title">
        <div className="container addresses__head">
          <div>
            <p className="eyebrow" data-reveal>
              Addresses
            </p>
            <h2 id="addresses-title" className="display h2" data-reveal>
              Dubai&rsquo;s defining addresses.
            </h2>
          </div>
          <div className="addresses__aside">
            <p className="lede" data-reveal>
              From the city centre to the water&rsquo;s edge, the communities where our clients choose to live and
              invest.
            </p>
            <Link className="btn btn--line" href="/addresses" data-reveal>
              Explore all addresses
            </Link>
          </div>
        </div>
        <div className="addresses__track">
          {areas.map((area) => (
            <article key={area.name} className="address-card">
              <div className="address-card__media">
                <Image src={area.image} alt={area.alt} fill sizes="(max-width: 1023px) 100vw, 75vw" quality={80} />
              </div>
              <div className="address-card__body">
                <h3 className="address-card__name">{area.name}</h3>
                <p className="address-card__desc">{area.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
