"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, queueSetup } from "@/lib/motion";

const facts = [
  {
    value: 0,
    decimals: 0,
    suffix: "%",
    label: "Personal income tax",
    text: "The UAE levies no personal income tax.",
  },
  {
    value: 10,
    decimals: 0,
    suffix: "YR",
    label: "Golden Visa",
    text: "Renewable residency for owners of property valued at AED 2 million or more.",
  },
  {
    value: 3.6725,
    decimals: 4,
    suffix: "",
    label: "Dirhams to the dollar",
    text: "The UAE dirham has been pegged to the US dollar at this rate since 1997.",
  },
  {
    value: 100,
    decimals: 0,
    suffix: "%",
    label: "Freehold ownership",
    text: "International buyers can own property outright in Dubai's designated freehold areas.",
  },
];

export default function WhyDubai() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const decimals = Number(el.dataset.decimals || 0);
          // Whole numbers count up; exact figures (the dirham peg) are shown as they are
          if (target === 0 || decimals > 0) return;
          const state = { v: 0 };
          el.textContent = (0).toFixed(decimals);
          gsap.to(state, {
            v: target,
            duration: 2.2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onUpdate: () => {
              el.textContent = state.v.toFixed(decimals);
            },
            onComplete: () => {
              el.textContent = target.toFixed(decimals);
            },
          });
        });
      }, section);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={ref} id="why-dubai" data-anchor-offset="0" className="section why" aria-labelledby="why-title">
      <div className="container">
        <div className="why__head">
          <div>
            <p className="eyebrow" data-reveal>
              Why Dubai
            </p>
            <h2 id="why-title" className="display h2" data-reveal>
              A city built for owners.
            </h2>
          </div>
          <p className="lede" data-reveal>
            Stable currency, clear ownership rights and long-term residency make Dubai one of the most considered
            property markets in the world.
          </p>
        </div>

        <div className="why__grid">
          {facts.map((fact) => (
            <div key={fact.label} className="fact" data-reveal>
              <p className="fact__value">
                <span data-count={fact.value} data-decimals={fact.decimals}>
                  {fact.value.toFixed(fact.decimals)}
                </span>
                {fact.suffix ? <small>{fact.suffix}</small> : null}
              </p>
              <h3 className="fact__label">{fact.label}</h3>
              <p className="fact__text">{fact.text}</p>
            </div>
          ))}
        </div>

        <p className="why__note" data-reveal>
          General information only, correct at the time of writing and subject to change. Speak with us for advice on
          your own circumstances.
        </p>
      </div>
    </section>
  );
}
