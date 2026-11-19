import { site } from "@/config/site";

/**
 * Questions buyers ask. Shown on the About page and given to search and answer engines
 * as structured data, so keep every answer factual and current.
 */
export const faq = [
  {
    q: "Who is Lussera Properties?",
    a: `${site.name} is a real estate brokerage in Dubai, based on Sheikh Zayed Road. We present a small number of handpicked residences, off-plan and ready, and arrange private viewings for buyers and investors.`,
  },
  {
    q: "Which areas of Dubai do you cover?",
    a: "Downtown Dubai, Business Bay, Dubai Marina, Palm Jumeirah, Jumeirah Lake Towers, Jumeirah Village Circle and Dubai International Academic City, among others.",
  },
  {
    q: "Can foreigners buy property in Dubai?",
    a: "Yes. International buyers can own property outright in Dubai's designated freehold areas, which include most of the communities we work in.",
  },
  {
    q: "Does buying property in Dubai qualify for a Golden Visa?",
    a: "Property valued at AED 2 million or more can qualify the owner for the UAE's 10-year Golden Visa, subject to the government's criteria at the time of application.",
  },
  {
    q: "What does buying off-plan mean?",
    a: "An off-plan home is bought before it is built. Payment is usually made in instalments during construction, with a balance due at handover. Each project has its own payment plan and handover date, which we share with you in full.",
  },
  {
    q: "How do I arrange a private viewing?",
    a: `Send us a message on WhatsApp or call ${site.contact.phone.display}, or email ${site.contact.email}. Tell us what you are looking for and we will arrange viewings around your time.`,
  },
] as const;
