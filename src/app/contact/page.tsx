import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Composer from "@/components/Composer";
import Footer from "@/components/Footer";
import ImageBand from "@/components/ImageBand";
import PageHero from "@/components/PageHero";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { site, whatsappHref } from "@/config/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Us",
  description:
    `Contact Lussera Properties on WhatsApp or by phone on ${site.contact.phone.display}, by email at ${site.contact.email}, or visit us on Sheikh Zayed Road, Dubai.`,
  path: "/contact",
});

export default function ContactPage() {
  const { phone, phoneAlt, email, address } = site.contact;
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Contact", path: "/contact" }])} />
      <PageHero
        eyebrow="Contact"
        title="Begin with a conversation."
        intro="WhatsApp, a call or an email. However you prefer, you will hear back from us personally."
        image={{ src: "/media/night.webp", alt: "Downtown Dubai at night" }}
      />
      <section className="section contact" aria-label="Ways to reach us">
        <div className="container contact__grid">
          <div className="contact__ways">
            <a className="way glass-card" href={whatsappHref} target="_blank" rel="noopener noreferrer" data-reveal>
              <span className="way__icon">
                <WhatsAppIcon />
              </span>
              <span className="way__label">WhatsApp</span>
              <span className="way__value">{phone.display}</span>
            </a>
            <div className="way glass-card" data-reveal>
              <span className="way__icon">
                <PhoneIcon />
              </span>
              <span className="way__label">Call</span>
              <a className="way__value" href={`tel:${phone.tel}`}>
                {phone.display}
              </a>
              <a className="way__value" href={`tel:${phoneAlt.tel}`}>
                {phoneAlt.display}
              </a>
            </div>
            <a className="way glass-card" href={`mailto:${email}`} data-reveal>
              <span className="way__icon">
                <MailIcon />
              </span>
              <span className="way__label">Email</span>
              <span className="way__value">{email}</span>
            </a>
            <div className="way glass-card" data-reveal>
              <span className="way__icon">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" strokeLinejoin="round" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
              </span>
              <span className="way__label">Office</span>
              <span className="way__value">
                {address.street}, {address.city}
              </span>
            </div>
          </div>
          <div data-reveal>
            <Composer />
          </div>
        </div>
      </section>
      <ImageBand
        image={{ src: "/media/night.webp", alt: "Downtown Dubai at night" }}
        caption="Our office"
        title={`${address.street}, ${address.city}.`}
      >
        <div className="band__actions">
          <a className="btn btn--solid" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp us
          </a>
          <a className="btn btn--line" href={`tel:${phone.tel}`}>
            <PhoneIcon />
            {phone.display}
          </a>
        </div>
      </ImageBand>
      <section className="section section--tight" aria-labelledby="next-title">
        <div className="container">
          <h2 id="next-title" className="display h2" data-reveal>
            What happens next.
          </h2>
          <ol className="journey__list next-steps">
            {[
              ["We reply personally", "On the channel you chose: WhatsApp, phone or email."],
              ["We listen", "How you want to live or invest, your timing and your budget."],
              ["Your shortlist", "A handful of residences that fit, with plans and payment details."],
              ["Private viewings", "Arranged around your time."],
            ].map(([t, d]) => (
              <li key={t} className="glass-card" data-reveal>
                <h3 className="glass-card__title">{t}</h3>
                <p className="glass-card__text">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Footer />
    </>
  );
}
