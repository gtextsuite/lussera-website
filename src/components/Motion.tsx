"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import {
  gsap,
  getLenis,
  ScrollTrigger,
  prefersReducedMotion,
  queueSetup,
  scrollToTarget,
  setLenis,
  whenSetupDone,
} from "@/lib/motion";

/**
 * Site-wide motion layer:
 * - smooth momentum scrolling on desktop (phones keep their native scrolling)
 * - in-page links that land headings just below the header
 * - fade-up reveals for anything marked with data-reveal
 * Everything is skipped when the visitor has "reduce motion" switched on.
 */
export default function Motion() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);
  const fromHistory = useRef(false);

  const positions = useRef<Record<string, number>>({});

  // A new page always opens at the top. Back and Forward return the visitor to where
  // they were, once that page's scenes are built (so the page is its full height again).
  useEffect(() => {
    // Positions are noted against the address showing at that moment, and not while
    // Back or Forward is bringing a page back (the browser moves the page about then)
    let frame = 0;
    const remember = () => {
      if (frame || fromHistory.current) return;
      const path = window.location.pathname;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!fromHistory.current && path === window.location.pathname) positions.current[path] = window.scrollY;
      });
    };
    // Jumping between #sections also fires popstate: only a change of page counts
    const onPop = () => {
      if (window.location.pathname !== lastPath.current) fromHistory.current = true;
    };
    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("popstate", onPop);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", remember);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // Once a page has loaded, fetch the rest of its photos quietly in the background,
  // so every photo is already there by the time the visitor scrolls to it
  useEffect(() => {
    let timer = 0;
    const warm = () => {
      timer = window.setTimeout(() => {
        document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
          img.loading = "eager";
        });
      }, 0);
    };
    if (document.readyState === "complete") warm();
    else window.addEventListener("load", warm, { once: true });
    return () => {
      window.removeEventListener("load", warm);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  useEffect(() => {
    const previous = lastPath.current;
    lastPath.current = pathname;
    if (previous === null || previous === pathname) return;
    const go = (y: number) => {
      const lenis = getLenis();
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(y, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: y, left: 0, behavior: "instant" });
      }
    };
    if (fromHistory.current) {
      const saved = positions.current[pathname] ?? 0;
      let cancelled = false;
      // Scenes queue their setup in the frames after the page appears: wait for them all
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          whenSetupDone().then(() =>
            requestAnimationFrame(() => {
              if (cancelled) return;
              ScrollTrigger.refresh();
              go(saved);
              fromHistory.current = false;
            }),
          ),
        ),
      );
      return () => {
        cancelled = true;
        fromHistory.current = false;
      };
    }
    if (window.location.hash.length > 1) return;
    go(0);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = prefersReducedMotion();
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    // Smooth scrolling is for mouse and trackpad only. Phones and tablets keep the browser's own
    // touch scrolling, which is smoother there and keeps pinned scenes perfectly still.
    const touch = window.matchMedia("(pointer: coarse)").matches;

    if (!reduced && !touch) {
      lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.9,
        smoothWheel: true,
        syncTouch: false,
      });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // In-page links (#section or /#section on this page)
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      if (window.location.hash !== url.hash) history.replaceState(history.state, "", url.hash);
      scrollToTarget(target);
      // Move keyboard focus to the section for screen reader and keyboard users
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    // Going to another page: end any smooth scroll still gliding, so it cannot carry over.
    // Runs first (capture), before the page link takes over the click.
    const onLeave = (event: MouseEvent) => {
      if (!lenis || event.button !== 0) return;
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin === window.location.origin && url.pathname !== window.location.pathname) {
        lenis.stop();
        lenis.start();
      }
    };
    document.addEventListener("click", onLeave, true);

    root.classList.add("motion-ready");

    // Measure once fonts and media are in, then put the visitor exactly where they should be
    let cancelled = false;
    const storageKey = () => `lussera:scroll:${window.location.pathname}`;
    const save = () => {
      try {
        sessionStorage.setItem(storageKey(), String(Math.round(window.scrollY)));
      } catch {
        /* storage unavailable: nothing to restore later */
      }
    };
    // ScrollTrigger measures everything itself when the page finishes loading. Measure again
    // here only if the fonts arrived after that, so slower phones are not asked to do it twice.
    let fontsLate = false;
    const restore = () => {
      if (cancelled) return;
      if (fontsLate) ScrollTrigger.refresh();
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      let saved = 0;
      try {
        saved = Number(sessionStorage.getItem(storageKey())) || 0;
      } catch {
        saved = 0;
      }
      const hashTarget =
        window.location.hash.length > 1
          ? document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
          : null;
      if ((nav?.type === "reload" || nav?.type === "back_forward") && saved > 0) {
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(saved, { immediate: true, force: true });
        } else window.scrollTo({ top: saved, left: 0, behavior: "instant" });
      } else if (hashTarget) {
        scrollToTarget(hashTarget, true);
      }
      requestAnimationFrame(() => {
        ScrollTrigger.update();
        if (root.classList.contains("is-restoring")) {
          root.classList.remove("is-restoring");
          root.classList.add("restored");
        }
        if ("scrollRestoration" in history) history.scrollRestoration = "auto";
      });
    };
    const whenLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    whenLoaded
      .then(() => {
        if (document.fonts && document.fonts.status !== "loaded") {
          fontsLate = true;
          return document.fonts.ready;
        }
        return undefined;
      })
      .then(() => whenSetupDone())
      .then(() => requestAnimationFrame(restore));
    window.addEventListener("pagehide", save);

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick);
      document.removeEventListener("click", onLeave, true);
      window.removeEventListener("pagehide", save);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
      root.classList.remove("motion-ready");
    };
  }, []);

  // Reveals are set up for each page, and for any content that arrives later,
  // so they also work after moving between pages
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => undefined);
    const show = (batch: Element[]) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.09,
        overwrite: true,
      });
    let queued = 0;
    const register = () => {
      queued = 0;
      const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal-bound])"));
      if (!items.length) return;
      items.forEach((el) => el.setAttribute("data-reveal-bound", ""));
      ctx.add(() => {
        ScrollTrigger.batch(items, {
          start: "top 92%",
          end: "bottom top",
          onEnter: show,
          onEnterBack: show,
          onLeave: show,
        });
      });
    };
    // Reveals join the end of the build queue, after every scene above them exists
    let cancelRegister: (() => void) | null = null;
    const schedule = () => {
      if (!queued)
        queued = requestAnimationFrame(() => {
          cancelRegister = queueSetup(register);
        });
    };
    schedule();
    const main = document.getElementById("main");
    // Only new, not-yet-revealed content needs a pass (pinning also moves elements around)
    const observer = new MutationObserver(() => {
      if (document.querySelector("[data-reveal]:not([data-reveal-bound])")) schedule();
    });
    if (main) observer.observe(main, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      if (queued) cancelAnimationFrame(queued);
      cancelRegister?.();
      ctx.revert();
      document.querySelectorAll("[data-reveal-bound]").forEach((el) => el.removeAttribute("data-reveal-bound"));
    };
  }, [pathname]);

  return null;
}
