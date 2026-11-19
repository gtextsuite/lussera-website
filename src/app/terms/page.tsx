import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { site } from "@/config/site";

export const metadata: Metadata = pageMeta({
  title: "Terms of Use",
  description:
    "The terms that apply to using the Lussera Properties website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Terms of use", path: "/terms" }])} />
      <PageHero eyebrow="Legal" title="Terms of use" intro="Last updated 18 November 2026" />
      <section className="section section--tight">
        <div className="container prose">
          <h2>Information only</h2>
          <p>
            This website is run by {site.name}. Everything on it is general information about residences and
            communities in Dubai. It is not an offer, a contract or financial, legal or tax advice. Prices,
            availability, payment plans and handover dates are set by developers and can change without notice; please
            confirm current details with us before making any decision.
          </p>
          <h2>Pictures and films</h2>
          <p>
            Photographs, films and renderings on this website are for illustration. They may show views, finishes or
            surroundings that differ from a specific residence.
          </p>
          <h2>Using this website</h2>
          <p>
            You may browse and share pages for personal use. The design, text, pictures and films belong to {site.name}{" "}
            or are used with permission, and may not be copied or reused without written consent.
          </p>
          <h2>Links</h2>
          <p>
            Links to WhatsApp, email and other services open those services, which are run by others under their own
            terms.
          </p>
          <h2>Liability</h2>
          <p>
            We take care to keep this website accurate, but we cannot guarantee that it is complete or free of errors.
            To the extent the law allows, {site.name} is not responsible for loss arising from use of this website.
          </p>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of the Emirate of Dubai and the United Arab Emirates.</p>
          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
