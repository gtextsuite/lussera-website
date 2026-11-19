import Image from "next/image";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import { site, whatsappHref } from "@/config/site";

/** Closing invitation used at the end of inner pages */
export default function CtaBand({ title = "Arrange a private viewing." }: { title?: string }) {
  return (
    <section className="cta-band" aria-label="Arrange a private viewing">
      <div className="container">
        <div className="cta-band__card" data-reveal>
          <Image src="/media/night.webp" alt="" fill sizes="100vw" quality={70} />
          <div className="cta-band__glass">
            <p className="eyebrow">Private viewing</p>
            <h2 className="display cta-band__title">{title}</h2>
            <p className="cta-band__text">Tell us what matters most. We will come back with a handpicked shortlist.</p>
            <div className="cta-band__actions">
              <a className="btn btn--solid" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                WhatsApp us
              </a>
              <a className="btn btn--line" href={`tel:${site.contact.phone.tel}`}>
                <PhoneIcon />
                {site.contact.phone.display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
