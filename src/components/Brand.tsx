"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Tower from "./Tower";
import { getLenis, prefersReducedMotion } from "@/lib/motion";

/** Horizontal dark logo lock-up: tower, LUSSERA, PROPERTIES. On the homepage it glides back to the top. */
export default function Brand({ onClick }: { onClick?: () => void }) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      className="brand"
      aria-label="Lussera Properties, home"
      onClick={(event) => {
        onClick?.();
        if (pathname !== "/" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (window.location.hash) history.replaceState(history.state, "", window.location.pathname);
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.6, force: true });
        else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }}
    >
      <Tower className="brand__mark" />
      <span className="brand__text" aria-hidden="true">
        <span className="brand__word">LUSSERA</span>{" "}
        <span className="brand__sub">PROPERTIES</span>
      </span>
    </Link>
  );
}
