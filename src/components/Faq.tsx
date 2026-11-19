import JsonLd from "@/components/JsonLd";
import { faq } from "@/config/faq";

/** Questions and answers, with matching structured data for search and answer engines. */
export default function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="section section--tight faq" aria-labelledby="faq-title">
      <JsonLd data={schema} />
      <div className="container faq__inner">
        <p className="eyebrow" data-reveal>
          Questions
        </p>
        <h2 id="faq-title" className="display h2" data-reveal>
          What buyers ask us.
        </h2>
        <div className="faq__list">
          {faq.map((item) => (
            <details key={item.q} className="faq__item glass-card" data-reveal>
              <summary className="faq__q">{item.q}</summary>
              <p className="faq__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
