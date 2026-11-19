"use client";

import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "./icons";
import { whatsappHref } from "@/config/site";
import { gsap, prefersReducedMotion, queueSetup } from "@/lib/motion";

/**
 * The film is written straight into the page so it starts the moment the page arrives,
 * before any script has loaded. It loops seamlessly: the last moment dissolves into the first.
 * Visitors who have "reduce motion" switched on see the still frame instead.
 */
const film = `<video class="hero__video" muted loop playsinline preload="none" poster="/media/film-poster.webp" aria-hidden="true" tabindex="-1" disablepictureinpicture><source data-src="/media/film-mobile.mp4" type="video/mp4" media="(max-width: 767px) and (orientation: portrait)"><source data-src="/media/film-desktop.mp4" type="video/mp4"></video><script>(function(){try{var v=document.currentScript.previousElementSibling;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;v.addEventListener('playing',function(){v.classList.add('is-playing')},{once:true});var start=function(){if(v.getAttribute('data-started'))return;v.setAttribute('data-started','1');var s=v.querySelectorAll('source[data-src]');for(var i=0;i<s.length;i++)s[i].src=s[i].getAttribute('data-src');v.preload='auto';v.load();var p=v.play();if(p&&p.catch)p.catch(function(){})};if(document.readyState==='complete')start();else{addEventListener('load',start,{once:true});setTimeout(start,2500)}}catch(e){}})()</script>`;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = filmRef.current?.querySelector("video");
    if (!video) return;
    video.muted = true;
    // Reaching the homepage from another page of the site skips the loader in the film markup,
    // so start the film here in that case (same steps: sources, load, play, fade in when playing)
    const begin = () => {
      if (video.dataset.started || prefersReducedMotion()) return;
      video.dataset.started = "1";
      video.addEventListener("playing", () => video.classList.add("is-playing"), { once: true });
      video.querySelectorAll<HTMLSourceElement>("source[data-src]").forEach((source) => {
        source.src = source.dataset.src ?? "";
      });
      video.preload = "auto";
      video.load();
      video.play().catch(() => undefined);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    if (prefersReducedMotion()) {
      video.pause();
      return;
    }

    // Rest the film while it is off screen, to save battery and data
    const section = sectionRef.current;
    const io =
      section && "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              // The film starts loading once the page has loaded (see the script in the film markup)
              if (entry.isIntersecting) {
                if (video.currentSrc) video.play().catch(() => undefined);
              }
              else video.pause();
            },
            { threshold: 0.05 },
          )
        : null;
    if (section) io?.observe(section);
    return () => {
      window.removeEventListener("load", begin);
      io?.disconnect();
    };
  }, []);

  // Scroll: the scene holds while the film is framed down into a window and the words step back.
  // The hero holds with CSS (position: sticky) rather than a scripted pin, so it is never moved in
  // the page: moving it would restart its opening animation on slower connections.
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        mm.add({ phone: "(max-width: 767px)", wide: "(min-width: 768px)" }, (context) => {
          const phone = Boolean(context.conditions?.phone);
          gsap
            .timeline({
              scrollTrigger: {
                trigger: track,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.8,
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
    // The track gives the scroll room in which the hero holds still (see .hero-track)
    <div ref={trackRef} className="hero-track">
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
