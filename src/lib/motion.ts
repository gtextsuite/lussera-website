"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Prevents refreshes (and visible jumps) when a phone's address bar shows or hides.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Header height in px, read from the CSS variable so it always matches the layout. */
export function headerOffset() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--header-h");
  const value = parseFloat(raw);
  return (Number.isFinite(value) ? value : 72) + 16;
}

/** Scrolls to an element so its heading sits just below the fixed header. */
export function scrollToTarget(target: HTMLElement, immediate = false) {
  const lenis = getLenis();
  const custom = target.dataset.anchorOffset;
  const offset = custom !== undefined ? Number(custom) : headerOffset();
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  if (lenis) {
    lenis.resize(); // make sure the scroll limit reflects the current page height
    lenis.scrollTo(Math.max(0, top), { immediate, duration: immediate ? 0 : 1.4, force: true });
  } else {
    window.scrollTo({ top: Math.max(0, top), behavior: immediate || prefersReducedMotion() ? "instant" : "smooth" });
  }
}

/**
 * How pinned scenes are held in place. With smooth scrolling the scene is held with a
 * transform (rock steady, no layout shift); with native scrolling (phones) it is fixed.
 */
/**
 * How pinned scenes are held: by transform while smooth scrolling runs (mouse and trackpad),
 * otherwise natively by the browser (phones and tablets), which never shakes on touch.
 */
export function pinType(): "transform" | "fixed" {
  return getLenis() ? "transform" : "fixed";
}

/**
 * Scroll scenes are built one at a time, each in its own small task, in page order.
 * This keeps phones responsive while the page starts up (no single long freeze).
 * Returns a cancel function for when a section unmounts before its turn.
 */
const setupQueue: Array<{ run: () => void; cancelled: boolean }> = [];
let flushing = false;
let idleWaiters: Array<() => void> = [];

/** Resolves once every queued scene has been built. */
export function whenSetupDone(): Promise<void> {
  if (!flushing && !setupQueue.length) return Promise.resolve();
  return new Promise((resolve) => idleWaiters.push(resolve));
}

function flushNext() {
  const job = setupQueue.shift();
  if (job && !job.cancelled) job.run();
  if (setupQueue.length) {
    window.setTimeout(flushNext, 0);
  } else {
    flushing = false;
    // Scenes built after the page finished loading need one shared measurement
    if (document.readyState === "complete") {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }
    const waiters = idleWaiters;
    idleWaiters = [];
    waiters.forEach((resolve) => resolve());
  }
}

export function queueSetup(run: () => void): () => void {
  const job = { run, cancelled: false };
  setupQueue.push(job);
  if (!flushing) {
    flushing = true;
    window.setTimeout(flushNext, 0);
  }
  return () => {
    job.cancelled = true;
  };
}

export { gsap, ScrollTrigger };
