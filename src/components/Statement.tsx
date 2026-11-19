"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, queueSetup } from "@/lib/motion";

type Part = { text: string; accent?: boolean };

const statement: Part[] = [
  { text: "Every residence we present is chosen for its" },
  { text: "light,", accent: true },
  { text: "its" },
  { text: "view", accent: true },
  { text: "and its" },
  { text: "future value.", accent: true },
];

export default function Statement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        // The words light up as the statement passes through the screen; nothing holds still
        gsap.to(".statement__text .w", {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ".statement__text", start: "top 85%", end: "bottom 45%", scrub: 0.6 },
        });
      }, section);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  let key = 0;
  return (
    <section ref={ref} id="statement" className="statement" data-anchor-offset="0" aria-labelledby="statement-title">
      <div className="statement__stage">
        <div className="container statement__inner">
          <h2 id="statement-title" className="eyebrow" data-reveal>
            The Lussera standard
          </h2>
          <p className="statement__text">
            {statement.map((part) =>
              part.text.split(" ").map((word) => {
                key += 1;
                return (
                  <Fragment key={key}>
                    <span className="w">{part.accent ? <em>{word}</em> : word}</span>{" "}
                  </Fragment>
                );
              }),
            )}
          </p>
          <div data-reveal>
            <Link className="btn btn--line" href="/about">
              About Lussera Properties
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
