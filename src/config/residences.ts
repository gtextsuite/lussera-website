/**
 * Residences. One entry per project; the homepage features those marked `featured`
 * and the coming Residences pages will list them all.
 *
 * A residence only appears on the site once it has at least one image in `images`
 * (files go in public/media/residences/). Price and handover are optional and are
 * only shown when filled in from the official sales kit.
 */

export type Residence = {
  slug: string;
  name: string;
  area: string;
  homes: string;
  summary: string;
  featured: boolean;
  images: { src: string; alt: string }[];
  priceFrom?: string;
  handover?: string;
  permit?: string;
};

export const residences: Residence[] = [
  {
    slug: "greenz",
    name: "Greenz",
    area: "Dubai International Academic City",
    homes: "3 to 5-bedroom townhouses and villas",
    summary: "A master-planned community of villas and townhouses.",
    featured: true,
    images: [
      { src: "/media/residences/greenz-1.webp", alt: "Row of curved white townhouses with private parking" },
      { src: "/media/residences/greenz-2.webp", alt: "A pair of three-storey townhouses set in landscaped gardens" },
      { src: "/media/residences/greenz-3.webp", alt: "Villas with sweeping rooflines along a palm-lined street" },
    ],
    handover: "Q4 2029",
  },
  {
    slug: "bayz-101",
    name: "Bayz 101",
    area: "Business Bay",
    homes: "Apartments",
    summary: "Apartments in Business Bay, minutes from Downtown Dubai.",
    featured: true,
    images: [
      { src: "/media/residences/bayz-101-1.webp", alt: "Curved balconies looking out to the Burj Khalifa at sunset" },
      { src: "/media/residences/bayz-101-2.webp", alt: "Living room with floor-to-ceiling views of the Burj Khalifa" },
      { src: "/media/residences/bayz-101-3.webp", alt: "Bedroom finished in warm neutrals and dark wood" },
      { src: "/media/residences/bayz-101-4.webp", alt: "Open kitchen and dining area" },
    ],
    handover: "Estimated June 2028",
  },
  {
    slug: "diamondz",
    name: "Diamondz",
    area: "Jumeirah Lake Towers",
    homes: "Studio to 4-bedroom apartments",
    summary: "Apartments in Jumeirah Lake Towers, beside Dubai Marina.",
    featured: true,
    images: [
      { src: "/media/residences/diamondz-1.webp", alt: "Infinity pool deck with a running track and Dubai Marina views" },
      { src: "/media/residences/diamondz-2.webp", alt: "Living room with a wide window over the city" },
      { src: "/media/residences/diamondz-3.webp", alt: "Bedroom with marble floors and a gold chandelier" },
      { src: "/media/residences/diamondz-4.webp", alt: "Kitchen and dining corner with marble and gold detailing" },
    ],
    priceFrom: "AED 1.1 million",
    handover: "Estimated November 2027",
  },
  {
    slug: "aquarise",
    name: "Aquarise",
    area: "Business Bay",
    homes: "Studios to 4-bedroom apartments and Royal Suites",
    summary:
      "A waterfront tower on the Dubai Canal in Business Bay, minutes from Downtown Dubai, with an infinity pool and an artificial beach.",
    featured: true,
    images: [
      {
        src: "/media/residences/aquarise-1.webp",
        alt: "The curved white facade of the tower above landscaped gardens, with the Burj Khalifa beyond",
      },
      { src: "/media/residences/aquarise-2.webp", alt: "Palm-lined pool deck facing the Downtown Dubai skyline" },
      { src: "/media/residences/aquarise-3.webp", alt: "The pool and beach deck at night, with the tower lit in blue" },
      {
        src: "/media/residences/aquarise-4.webp",
        alt: "Aerial view of the tower beside Sheikh Zayed Road and the canal",
      },
    ],
    priceFrom: "AED 999,999",
    handover: "Expected Q1 2027",
  },
  {
    slug: "skyblade",
    name: "Skyblade",
    area: "Downtown Dubai",
    homes: "Studio to 3-bedroom apartments",
    summary:
      "A slender tower on Burj Khalifa Boulevard in Downtown Dubai, with views of the Burj Khalifa and the Dubai Canal.",
    featured: true,
    images: [
      { src: "/media/residences/skyblade-1.webp", alt: "The tower rising beside the Burj Khalifa at sunset" },
      { src: "/media/residences/skyblade-2.webp", alt: "The tower crown lit at night above Downtown Dubai" },
      { src: "/media/residences/skyblade-3.webp", alt: "Sky infinity pool facing the Burj Khalifa" },
      { src: "/media/residences/skyblade-4.webp", alt: "Aerial view of the podium pool deck and gardens" },
      { src: "/media/residences/skyblade-5.webp", alt: "Fitness studio with city views" },
    ],
    priceFrom: "AED 1,674,999",
    handover: "Completion Q4 2027",
  },
  {
    slug: "serenz",
    name: "Serenz",
    area: "Jumeirah Village Circle",
    homes: "Studio to 3-bedroom apartments",
    summary: "Apartments in Jumeirah Village Circle.",
    featured: true,
    images: [
      { src: "/media/residences/serenz-1.webp", alt: "Curving terraces of the tower against a sunset sky" },
      { src: "/media/residences/serenz-2.webp", alt: "Landscaped terrace wrapping the tower at dusk" },
      { src: "/media/residences/serenz-3.webp", alt: "Resort-style pool with lounge islands and fountains" },
      { src: "/media/residences/serenz-4.webp", alt: "Garden walkway leading to the infinity pool" },
      { src: "/media/residences/serenz-5.webp", alt: "Living room with city views" },
    ],
    priceFrom: "AED 1.1 million",
    handover: "2029",
  },
];

/** Shown wherever a starting price appears */
export const priceNote = "Starting prices as published by the developers in November 2026; subject to change.";

/** Residences ready to show: they have at least one image. */
export const publishedResidences = residences.filter((r) => r.images.length > 0);
export const featuredResidences = publishedResidences.filter((r) => r.featured);
