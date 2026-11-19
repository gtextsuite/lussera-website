"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Brand from "./Brand";
import { WhatsAppIcon } from "./icons";
import { site, whatsappHref } from "@/config/site";
import { getLenis } from "@/lib/motion";

export default function Header() {
  const pathname = usePathname() || "/";
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Close the menu whenever the page changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Solid once the page moves; steps aside while reading down, returns on the way up
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setSolid(y > 24);
      if (y < window.innerHeight * 0.6) setHidden(false);
      else if (y > lastY + 6) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      if (Math.abs(y - lastY) > 6 || y < 4) lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Keyboard users always see the header when they tab into it
  const reveal = () => setHidden(false);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus({ preventScroll: true });
  }, []);

  // Lock page scroll while the menu is open; Escape closes; Tab stays inside
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;
      const focusable = [toggleRef.current, ...menuRef.current.querySelectorAll<HTMLElement>("a, button")].filter(
        Boolean,
      ) as HTMLElement[];
      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) close(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [open, close]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className={`header${solid || open ? " is-solid" : ""}${hidden && !open ? " is-hidden" : ""}`}
        onFocusCapture={reveal}
      >
        <div className="container header__inner">
          <Brand onClick={() => close(false)} />
          <nav className="nav" aria-label="Main">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                className={`nav__link${isCurrent(item.href) ? " is-current" : ""}`}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a className="btn btn--line header__cta" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-toggle__lines" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="mobile-menu__list">
          {site.nav.map((item) => (
            <li key={item.href} className="mobile-menu__item">
              <Link className="mobile-menu__link" href={item.href} onClick={() => close(false)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-menu__foot">
          <a className="btn btn--solid" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp us
          </a>
          <a className="btn btn--line" href={`tel:${site.contact.phone.tel}`}>
            Call {site.contact.phone.display}
          </a>
          <div className="mobile-menu__contact">
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            <span>
              {site.contact.address.street}, {site.contact.address.city}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
