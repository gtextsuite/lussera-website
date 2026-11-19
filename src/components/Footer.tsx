import Link from "next/link";
import Brand from "./Brand";
import { site, whatsappHref } from "@/config/site";

export default function Footer({ showCredit = true }: { showCredit?: boolean }) {
  const { phone, phoneAlt, email, address } = site.contact;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Brand />
            <p className="footer__tagline">A new era of luxury living.</p>
          </div>
          <nav aria-label="Footer">
            <p className="footer__title">Explore</p>
            <ul className="footer__list">
              {site.footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="footer__title">Contact</p>
            <ul className="footer__list">
              <li>
                <a href={`tel:${phone.tel}`}>{phone.display}</a>
              </li>
              <li>
                <a href={`tel:${phoneAlt.tel}`}>{phoneAlt.display}</a>
              </li>
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li>
                {address.street}, {address.city}
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <ul className="footer__legal">
            {site.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
          {showCredit ? (
            <p className="footer__credit">
              Designed by{" "}
              <a href={site.developer.url} target="_blank" rel="noopener">
                {site.developer.name}
              </a>
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
