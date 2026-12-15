import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { GUIDES } from "../data/guides";

export function GuideIndexPage() {
  return (
    <>
      <Helmet>
        <title>ज्योतिष गाइड — राशिफल, गोचर, चंद्र राशि | Rashifal.net</title>
        <meta name="description" content="राशिफल क्या है, चंद्र राशि कैसे जानें, गोचर और पंचांग — हिंदी शैक्षिक लेख।" />
        <link rel="canonical" href="https://rashifal.net/guide" />
      </Helmet>
      <h1 className="text-2xl font-bold mb-4">ज्योतिष गाइड</h1>
      <ul className="space-y-3">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link
              to={`/guide/${g.slug}`}
              className="block rounded-xl border border-cosmos-line bg-cosmos-card px-4 py-3 hover:border-saffron/40"
            >
              <h2 className="font-semibold">{g.title}</h2>
              <p className="text-xs text-stone-400 mt-1">{g.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function GuideArticlePage() {
  const { slug = "" } = useParams();
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) {
    return (
      <p>
        लेख नहीं मिला। <Link to="/guide">गाइड सूची</Link>
      </p>
    );
  }
  return (
    <>
      <Helmet>
        <title>{g.title} | Rashifal.net</title>
        <meta name="description" content={g.description} />
        <link rel="canonical" href={`https://rashifal.net/guide/${g.slug}`} />
      </Helmet>
      <article className="prose prose-invert max-w-none prose-headings:text-saffron prose-p:text-stone-300 prose-sm">
        <h1>{g.title}</h1>
        {g.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </article>
      <Link to="/rashifal/aaj-ka-rashifal" className="inline-block mt-6 text-saffron text-sm">
        ← आज का राशिफल पढ़ें
      </Link>
    </>
  );
}