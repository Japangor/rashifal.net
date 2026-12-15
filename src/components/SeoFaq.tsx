import { Helmet } from "react-helmet-async";

const FAQ = [
  {
    q: "राशिफल नाम राशि से पढ़ें या जन्म राशि से?",
    a: "विशेषज्ञ अनुशंसा करते हैं कि दैनिक फल जन्म चंद्र राशि (मून साइन) से देखें। यदि कुंडली न हो, तो नाम के पहले अक्षर से राशि चुनना भी प्रचलित है।",
  },
  {
    q: "क्या यह राशिफल सूर्य राशि या चंद्र राशि पर आधारित है?",
    a: "Rashifal.net का फलकथन चंद्र राशि के स्वरूप पर केंद्रित है। पश्चिमी सन साइन (सूर्य राशि) से अलग पढ़ें।",
  },
  {
    q: "दैनिक राशिफल की गणना कैसे होती है?",
    a: "पारंपरिक ज्योतिष में वर्तमान गोचर, पंचांग के तत्व और राशि पर ग्रह स्थिति देखी जाती है। यहाँ सामान्य शैक्षिक फल दिया जाता है; सटीक भविष्यफल हेतु कुंडली देखें।",
  },
  {
    q: "क्या राशिफल 100% सही होता है?",
    a: "राशि आधारित फल सामान्य मार्गदर्शन है। व्यक्तिगत दशा, ग्रह और जन्म समय से परिणाम बदल सकते हैं।",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export function SeoFaq() {
  return (
    <section className="rounded-2xl border border-cosmos-line bg-cosmos-card/50 p-5 mt-8">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>
      <h2 className="text-lg font-semibold mb-4">अक्सर पूछे जाने वाले प्रश्न</h2>
      <dl className="space-y-4 text-sm">
        {FAQ.map((f) => (
          <div key={f.q}>
            <dt className="font-medium text-stone-200">{f.q}</dt>
            <dd className="text-stone-400 mt-1 leading-relaxed">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}