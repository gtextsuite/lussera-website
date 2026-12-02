import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import SummitForm from "@/components/SummitForm";
import s from "./summit.module.css";

/** The flyer's bold condensed lettering, loaded on this page only */
const oswald = localFont({
  src: [{ path: "../../fonts/oswald-latin-700-normal.woff2", weight: "700", style: "normal" }],
  variable: "--font-oswald",
  display: "swap",
});

const title = "The 2027 Growth & Business Summit";
const description =
  "Register for The 2027 Growth & Business Summit, 12 to 13 December 2026 at The George Hotel, Ikoyi, Lagos.";

/** Its own title and share preview, without the Lussera brand */
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/summit" },
  openGraph: { type: "website", url: "/summit", title, description, siteName: title, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export const viewport: Viewport = {
  themeColor: "#070c1d",
};

export default function SummitPage() {
  return (
    <div className={`${s.page} ${oswald.variable}`}>
      <section className={s.hero} aria-labelledby="summit-title">
        <div className={`container ${s.hero__inner}`}>
          <h1 id="summit-title" className={`${s.condensed} ${s.gold} ${s.title}`}>
            The 2027 Growth &amp; Business Summit
          </h1>
          <p className={s.subtitle}>Building strategy and structures that need you less to scale</p>
          <div className={s.when}>
            <p className={`${s.condensed} ${s.badge}`}>12th&ndash;13th December 2026 | 12PM</p>
            <p className={`${s.condensed} ${s.venue}`}>The George Hotel, Ikoyi, Lagos</p>
          </div>
        </div>
      </section>
      <section className={s.main} aria-label="Register for the summit">
        <div className={`container ${s.grid}`}>
          <SummitForm />
          <p className={s.rsvp}>
            Or RSVP by phone: Edith <a href="tel:+2347025004706">+234 702 500 4706</a>, Jessica{" "}
            <a href="tel:+2349155354748">+234 915 535 4748</a>
          </p>
        </div>
      </section>
      <footer className={s.foot}>
        <div className="container">The 2027 Growth &amp; Business Summit &middot; The George Hotel, Ikoyi, Lagos</div>
      </footer>
    </div>
  );
}
