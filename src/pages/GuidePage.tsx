import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { GUIDES, guideCopy } from "../data/guides";
import { usesHindiUi } from "../i18n/catalog";
import { useI18n } from "../i18n/context";

export function GuideIndexPage() {
  const { messages, path, canonicalBase, locale } = useI18n();
  const g = messages.guide;
  const hindi = usesHindiUi(locale);
  return (
    <>
      <Helmet>
        <title>{g.indexTitle}</title>
        <meta name="description" content={g.indexDesc} />
        <link rel="canonical" href={`${canonicalBase}/guide`} />
      </Helmet>
      <h1 className="text-2xl font-bold mb-4">{g.indexH1}</h1>
      <ul className="space-y-3">
        {GUIDES.map((guide) => {
          const copy = guideCopy(guide, hindi);
          return (
          <li key={guide.slug}>
            <Link
              to={path(`/guide/${guide.slug}`)}
              className="block rounded-xl border border-cosmos-line bg-cosmos-card px-4 py-3 hover:border-saffron/40"
            >
              <h2 className="font-semibold">{copy.title}</h2>
              <p className="text-xs text-stone-400 mt-1">{copy.description}</p>
            </Link>
          </li>
          );
        })}
      </ul>
    </>
  );
}

export function GuideArticlePage() {
  const { slug = "" } = useParams();
  const { canonicalBase, locale, path } = useI18n();
  const hindi = usesHindiUi(locale);
  const found = GUIDES.find((x) => x.slug === slug);
  if (!found) {
    return (
      <p>
        {hindi ? "लेख नहीं मिला।" : "Article not found."}{" "}
        <Link to={path("/guide")}>{hindi ? "गाइड सूची" : "Guide list"}</Link>
      </p>
    );
  }
  const g = guideCopy(found, hindi);
  return (
    <>
      <Helmet>
        <title>{g.title} | Rashifal.net</title>
        <meta name="description" content={g.description} />
        <link rel="canonical" href={`${canonicalBase}/guide/${found.slug}`} />
      </Helmet>
      <article className="prose prose-invert max-w-none prose-headings:text-saffron prose-p:text-stone-300 prose-sm">
        <h1>{g.title}</h1>
        {g.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </article>
      <Link to={path("/rashifal/aaj-ka-rashifal")} className="inline-block mt-6 text-saffron text-sm">
        {hindi ? "← आज का राशिफल पढ़ें" : "← Read today's horoscope"}
      </Link>
    </>
  );
}