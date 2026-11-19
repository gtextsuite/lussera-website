"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, queueSetup } from "@/lib/motion";

const rows = [
  { text: "A new era of luxury living", solid: false, dir: -1 },
  { text: "Lussera Properties", solid: true, dir: 1 },
];

/** Two bands of lettering that drift in opposite directions as the page moves. */
export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".marquee__row").forEach((row) => {
          const dir = Number(row.dataset.dir || -1);
          gsap.fromTo(
            row,
            { xPercent: dir < 0 ? 0 : -25 },
            {
              xPercent: dir < 0 ? -25 : 0,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
            },
          );
        });
      }, el);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={ref} className="marquee" aria-hidden="true">
      {rows.map((row) => (
        <div key={row.text} className={`marquee__row${row.solid ? " marquee__row--solid" : ""}`} data-dir={row.dir}>
          {[0, 1, 2, 3].map((n) => (
            <span key={n} className="marquee__text">
              {row.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
