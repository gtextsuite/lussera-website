"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { featuredResidences } from "@/config/residences";
import { gsap, pinType, prefersReducedMotion, queueSetup } from "@/lib/motion";

const steps = [
  {
    title: "The address",
    text: "The community, its connections and its outlook, understood before you ever arrive.",
  },
  {
    title: "The residence",
    text: "Light, layout and finish, seen in person and presented to you without exaggeration.",
  },
  {
    title: "The value",
    text: "The developer's record, the payment plan and the long-term case, laid out plainly.",
  },
];

/** Views of the city; residence photographs take their places as soon as they are added. */
const views = [
  { src: "/media/views/night-lake.webp", alt: "Downtown Dubai at night, the Burj Khalifa above the lake" },
  { src: "/media/views/marina.webp", alt: "Yachts along the canal in Dubai Marina" },
  { src: "/media/area-palm.webp", alt: "Beachfront villas on the fronds of Palm Jumeirah" },
  { src: "/media/views/boulevard.webp", alt: "A boulevard leading towards the Burj Khalifa by day" },
  { src: "/media/views/palm.webp", alt: "A palm-lined avenue on Palm Jumeirah leading to Atlantis The Palm" },
  { src: "/media/views/night-tower.webp", alt: "The Burj Khalifa lit at night" },
];

const residencePictures = featuredResidences.flatMap((r) => r.images.slice(0, 1));
const pictures = [...residencePictures, ...views].slice(0, 6);

/**
 * The Dimension: pictures swipe in from both sides until they fill the screen,
 * then the words arrive over them and the three angles follow one at a time.
 */
export default function Dimension() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        const tiles = gsap.utils.toArray<HTMLElement>(".wall__tile");
        const items = gsap.utils.toArray<HTMLElement>(".dimension__step");
        const dots = gsap.utils.toArray<HTMLElement>(".dimension__dot");
        gsap.set(items, { opacity: 0, y: 26 });

        // Pictures swipe in from alternating sides while the section rises into view,
        // so the screen is already full of pictures when it settles
        const enter = gsap.timeline({
          scrollTrigger: { trigger: ".dimension__stage", start: "top 95%", end: "top top", scrub: 0.6 },
        });
        tiles.forEach((tile, i) => {
          const fromLeft = Number(tile.dataset.side) < 0;
          enter.fromTo(
            tile,
            { xPercent: fromLeft ? -115 : 115, opacity: 0 },
            { xPercent: 0, opacity: 1, ease: "power3.out", duration: 0.6 },
            i * 0.08,
          );
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".dimension__stage",
            start: "top top",
            end: "+=170%",
            pin: true,
            pinType: pinType(),
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tiles.forEach((tile) => {
          const img = tile.querySelector("img");
          if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1.02, ease: "none", duration: 2.6 }, 0);
        });

        // The words arrive over the pictures
        tl.fromTo(".dimension__veil", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 0)
          .fromTo(
            [".dimension__head > *", ".dimension__cta", ".dimension__dots"],
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" },
            0.1,
          );

        // The three angles, one at a time
        items.forEach((step, i) => {
          const at = 0.6 + i * 0.6;
          tl.to(step, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, at);
          if (dots[i]) tl.to(dots[i], { backgroundColor: "#C9A96E", scale: 1.3, duration: 0.2 }, at);
          if (i < items.length - 1) {
            tl.to(step, { opacity: 0, y: -26, duration: 0.25, ease: "power2.in" }, at + 0.42);
            if (dots[i]) tl.to(dots[i], { backgroundColor: "rgba(247, 243, 234, 0.35)", scale: 1, duration: 0.2 }, at + 0.42);
          }
        });
        tl.to({}, { duration: 0.4 });
      }, section);
    });

    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={ref} id="dimension" className="dimension" data-anchor-offset="0" aria-labelledby="dimension-title">
      <div className="dimension__stage">
        <div className="wall" aria-hidden="true">
          {pictures.map((pic, i) => (
            <div key={pic.src} className="wall__tile" data-side={i % 2 === 0 ? -1 : 1}>
              <Image src={pic.src} alt="" fill sizes="(max-width: 767px) 60vw, 34vw" quality={78} />
            </div>
          ))}
        </div>
        <div className="dimension__veil" aria-hidden="true" />
        <div className="container dimension__copy">
          <div className="dimension__head">
            <p className="eyebrow">The Dimension</p>
            <h2 id="dimension-title" className="display h2">
              Seen from every angle.
            </h2>
          </div>
          <ol className="dimension__steps">
            {steps.map((step) => (
              <li key={step.title} className="dimension__step">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <Link className="btn btn--solid dimension__cta" href="/residences">
            View residences
          </Link>
          <div className="dimension__dots" aria-hidden="true">
            {steps.map((step) => (
              <span key={step.title} className="dimension__dot" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
