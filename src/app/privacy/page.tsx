import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { site } from "@/config/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How the Lussera Properties website handles personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Privacy policy", path: "/privacy" }])} />
      <PageHero eyebrow="Legal" title="Privacy policy" intro="Last updated 18 November 2026" />
      <section className="section section--tight">
        <div className="container prose">
          <h2>Who we are</h2>
          <p>
            This website is run by {site.name}, {site.contact.address.street}, {site.contact.address.city},{" "}
            {site.contact.address.country}. For any question about your information, email{" "}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
          </p>
          <h2>What this website collects</h2>
          <p>
            Nothing you type on this website is sent to us or stored by us. The enquiry form on the contact page only
            prepares a message; it opens in WhatsApp or in your own email app, and you choose whether to send it.
          </p>
          <p>
            The website uses no advertising or analytics cookies and no tracking tools. It keeps one small note in your
            browser for the length of your visit (your scroll position, so a reload returns you to the same place). It
            never leaves your device.
          </p>
          <p>
            Like every website, our hosting provider (Vercel) processes technical information such as your IP address
            and browser type to deliver pages and keep the service secure.
          </p>
          <h2>When you contact us</h2>
          <p>
            If you message us on WhatsApp, call or email, we receive the details you share, such as your name, number,
            email address and what you are looking for. We use them only to answer you and to help with your property
            search, and we keep them only as long as needed for that or as the law requires.
          </p>
          <p>
            We do not sell your information. We share it only when needed to help you, for example with a developer
            when you reserve a residence, and only with your agreement. WhatsApp and email providers handle messages
            under their own privacy policies.
          </p>
          <h2>Your choices</h2>
          <p>
            You can ask to see, correct or delete the information we hold about you at any time by writing to{" "}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>. We handle personal information in line
            with the laws of the United Arab Emirates.
          </p>
          <h2>Changes</h2>
          <p>If this policy changes, the new version will appear on this page with a new date.</p>
        </div>
      </section>
      <Footer />
    </>
  );
}
