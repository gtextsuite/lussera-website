"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, queueSetup } from "@/lib/motion";

type Props = {
  image: { src: string; alt: string };
  title: string;
  caption?: string;
  children?: React.ReactNode;
};

/** A wide picture that drifts gently as the page moves, with a line of text over it */
export default function ImageBand({ image, title, caption, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".band__media",
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }, el);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={ref} className="band" aria-label={title}>
      <div className="container">
        <div className="band__frame">
          <div className="band__media">
            <Image src={image.src} alt={image.alt} fill sizes="100vw" quality={78} />
          </div>
          <div className="band__content">
            {caption ? (
              <p className="eyebrow band__caption" data-reveal>
                {caption}
              </p>
            ) : null}
            <h2 className="display band__title" data-reveal>
              {title}
            </h2>
            {children ? (
              <div className="band__extra" data-reveal>
                {children}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
