"use client";

import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "./icons";
import { whatsappHref } from "@/config/site";
import { gsap, pinType, prefersReducedMotion, queueSetup } from "@/lib/motion";

/**
 * The film is written straight into the page so it starts the moment the page arrives,
 * before any script has loaded. It loops seamlessly: the last moment dissolves into the first.
 * Visitors who have "reduce motion" switched on see the still frame instead.
 */
const film = `<video class="hero__video" autoplay muted loop playsinline preload="auto" poster="/media/film-poster.webp" aria-hidden="true" tabindex="-1" disablepictureinpicture><source src="/media/film-mobile.mp4" type="video/mp4" media="(max-width: 767px) and (orientation: portrait)"><source src="/media/film-desktop.mp4" type="video/mp4"></video><script>try{if(matchMedia('(prefers-reduced-motion: reduce)').matches){var v=document.currentScript.previousElementSibling;v.removeAttribute('autoplay');v.pause()}}catch(e){}</script>`;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = filmRef.current?.querySelector("video");
    if (!video) return;
    video.muted = true;
    if (prefersReducedMotion()) {
      video.pause();
      return;
    }
    if (video.paused) video.play().catch(() => undefined);

    // Rest the film while it is off screen, to save battery and data
    const section = sectionRef.current;
    const io =
      section && "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) video.play().catch(() => undefined);
              else video.pause();
            },
            { threshold: 0.05 },
          )
        : null;
    if (section) io?.observe(section);
    return () => {
      io?.disconnect();
    };
  }, []);

  // Scroll: the scene holds while the film is framed down into a window and the words step back
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        mm.add({ phone: "(max-width: 767px)", wide: "(min-width: 768px)" }, (context) => {
          const phone = Boolean(context.conditions?.phone);
          gsap
            .timeline({
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "+=90%",
                pin: true,
                pinType: pinType(),
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            })
            .to(".hero__content", { yPercent: -10, opacity: 0, ease: "power1.in", duration: 0.55 }, 0)
            .fromTo(
              ".hero__frame",
              { clipPath: "inset(0% 0% 0% 0% round 0px)" },
              {
                clipPath: phone ? "inset(14% 5% 14% 5% round 22px)" : "inset(11% 7% 11% 7% round 32px)",
                ease: "power2.inOut",
                duration: 1,
              },
              0,
            )
            .fromTo(".hero__scale", { scale: 1 }, { scale: 1.16, ease: "none", duration: 1 }, 0);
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
    <div className="pin-wrap">
      <section ref={sectionRef} className="hero" aria-labelledby="hero-title">
        <div className="hero__surround" aria-hidden="true" />
        <div className="hero__frame">
          <div className="hero__media">
            <div ref={filmRef} className="hero__scale" dangerouslySetInnerHTML={{ __html: film }} />
          </div>
          <div className="hero__shade" />
        </div>

        <div className="container hero__content">
          <p className="eyebrow hero__eyebrow">Lussera Properties</p>
          <h1 id="hero-title" className="display hero__title">
            <span className="hero__line">
              <span>A new era</span>
            </span>
            <span className="hero__line">
              <span>of luxury living.</span>
            </span>
          </h1>
          <p className="hero__sub">
            Handpicked residences across Dubai&rsquo;s finest addresses, seen from every angle.
          </p>
          <div className="hero__actions">
            <a className="btn btn--solid" href="#private-viewing">
              Book a private viewing
            </a>
            <a className="btn btn--line" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Speak on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
