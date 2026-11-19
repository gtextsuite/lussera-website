/**
 * Site settings: every contact detail, link and business fact lives here.
 * Change a value once and it updates across the whole website.
 */

export const site = {
  name: "Lussera Properties",
  shortName: "Lussera",
  tagline: "A new era of luxury living",
  description:
    "Lussera Properties: a new era of luxury living in Dubai. Handpicked residences across the city's finest addresses, seen from every angle.",

  /** Main domain, without a trailing slash. Used for canonical links, sitemap and share previews. */
  url: "https://lusseraproperties.com",

  contact: {
    /** Main line, also used for WhatsApp */
    phone: {
      display: "+971 58 534 4876",
      tel: "+971585344876",
    },
    /** Additional Dubai line */
    phoneAlt: {
      display: "+971 54 525 6122",
      tel: "+971545256122",
    },
    whatsapp: {
      /** International format, digits only, for wa.me links */
      number: "971585344876",
      message: "Hello Lussera Properties, I would like to arrange a private viewing.",
    },
    email: "info@lusseraproperties.com",
    address: {
      street: "Sheikh Zayed Road",
      city: "Dubai",
      country: "United Arab Emirates",
      countryCode: "AE",
    },
  },

  /**
   * Search engine ownership codes. Paste only the code from the HTML tag method
   * (the value inside content="..."), then redeploy. Leave empty when not used.
   */
  verification: {
    google: "",
    bing: "",
  },

  /** Website developer credit, shown in the footer of inner pages */
  developer: {
    name: "olexweb.com",
    url: "https://olexweb.com",
  },

  /** Main navigation */
  nav: [
    { label: "Home", href: "/" },
    { label: "Addresses", href: "/addresses" },
    { label: "Residences", href: "/residences" },
    { label: "Contact", href: "/contact" },
  ],

  /** Footer navigation */
  footerNav: [
    { label: "Home", href: "/" },
    { label: "Addresses", href: "/addresses" },
    { label: "Residences", href: "/residences" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  /** Legal pages, linked from the footer */
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of use", href: "/terms" },
  ],
} as const;

export const whatsappHref = `https://wa.me/${site.contact.whatsapp.number}?text=${encodeURIComponent(
  site.contact.whatsapp.message,
)}`;

export const fullAddress = `${site.contact.address.street}, ${site.contact.address.city}, ${site.contact.address.country}`;
