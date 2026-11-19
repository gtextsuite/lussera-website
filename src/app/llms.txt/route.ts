import { faq } from "@/config/faq";
import { priceNote, publishedResidences } from "@/config/residences";
import { fullAddress, site } from "@/config/site";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain summary of the business for answer engines and assistants.
 * Built from the same settings as the website, so it never goes out of date.
 */
export function GET() {
  const residences = publishedResidences
    .map((r) => {
      const facts = [
        `Homes: ${r.homes}`,
        r.priceFrom ? `Starting price: ${r.priceFrom}` : "",
        r.handover ? `Handover: ${r.handover}` : "",
      ]
        .filter(Boolean)
        .join(". ");
      return `- [${r.name}, ${r.area}](${site.url}/residences/${r.slug}): ${r.summary} ${facts}.`;
    })
    .join("\n");

  const questions = faq.map((item) => `### ${item.q}\n${item.a}`).join("\n\n");

  const body = `# ${site.name}

> ${site.description}

${site.name} (${site.shortName}) is a real estate brokerage in Dubai, United Arab Emirates. Tagline: "${site.tagline}".

## Contact
- Phone and WhatsApp: ${site.contact.phone.display}
- Additional line: ${site.contact.phoneAlt.display}
- Email: ${site.contact.email}
- Office: ${fullAddress}

## Pages
- [Home](${site.url}/)
- [Residences](${site.url}/residences): every residence currently presented
- [Addresses](${site.url}/addresses): the Dubai communities we work in
- [About](${site.url}/about): how we work, and answers to common questions
- [Contact](${site.url}/contact)

## Residences
${residences}

${priceNote}

## Questions buyers ask
${questions}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
