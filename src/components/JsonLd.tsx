import { jsonLd } from "@/lib/seo";

/** Structured data for search and answer engines. Renders nothing visible. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />;
}
