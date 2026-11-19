"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { site, whatsappHref } from "@/config/site";
import { gsap, prefersReducedMotion, queueSetup } from "@/lib/motion";

export default function PrivateViewing() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const cancel = queueSetup(() => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".viewing__bg",
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }, section);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  const { phone, phoneAlt, email, address } = site.contact;

  return (
    <section
      ref={ref}
      id="private-viewing"
      data-anchor-offset="0"
      className="section viewing"
      aria-labelledby="viewing-title"
    >
      <div className="viewing__bg" aria-hidden="true">
        <Image src="/media/night.webp" alt="" fill sizes="100vw" quality={70} loading="lazy" />
      </div>
      <div className="viewing__glow" aria-hidden="true" />
      <div className="container viewing__inner">
        <p className="eyebrow" data-reveal>
          Private viewing
        </p>
        <h2 id="viewing-title" className="display h2" data-reveal>
          Begin with a conversation.
        </h2>
        <p className="lede" data-reveal>
          Tell us how you want to live and what matters most. We will return with a handpicked shortlist and arrange
          private viewings at your convenience.
        </p>
        <div className="viewing__actions" data-reveal>
          <a className="btn btn--solid" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp us
          </a>
          <a className="btn btn--line" href={`tel:${phone.tel}`}>
            <PhoneIcon />
            Call us
          </a>
          <a className="btn btn--line" href={`mailto:${email}`}>
            <MailIcon />
            Email us
          </a>
        </div>
        <dl className="viewing__details" data-reveal>
          <div className="viewing__detail">
            <dt>Telephone</dt>
            <dd>
              <a href={`tel:${phone.tel}`}>{phone.display}</a>
              <a href={`tel:${phoneAlt.tel}`}>{phoneAlt.display}</a>
            </dd>
          </div>
          <div className="viewing__detail">
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${email}`}>{email}</a>
            </dd>
          </div>
          <div className="viewing__detail">
            <dt>Office</dt>
            <dd>
              <span>{address.street}</span>
              <span>{address.city}</span>
            </dd>
          </div>
        </dl>
        <Link className="btn btn--line section-link" href="/contact" data-reveal>
          All contact details
        </Link>
      </div>
    </section>
  );
}
