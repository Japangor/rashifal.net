import { Helmet } from "react-helmet-async";
import { useI18n } from "../i18n/context";

export function SeoFaq() {
  const { messages } = useI18n();
  const faq = messages.home.faq;

  const JSON_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="rounded-2xl border border-cosmos-line bg-cosmos-card/50 p-5 mt-8">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>
      <h2 className="text-lg font-semibold mb-4">{messages.home.faqTitle}</h2>
      <dl className="space-y-4 text-sm">
        {faq.map((f) => (
          <div key={f.q}>
            <dt className="font-medium text-stone-200">{f.q}</dt>
            <dd className="text-stone-400 mt-1 leading-relaxed">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}