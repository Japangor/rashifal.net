import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useI18n } from "../i18n/context";
import { loadDailyContent, peekDailyContent, todayIso, type DailyAstroContent } from "../lib/dailyContent";
import { signById } from "../lib/signs";
import { usesHindiUi } from "../i18n/catalog";

export function SignKahaniPage() {
  const { signId = "" } = useParams();
  const sign = signById(signId);
  const { path, canonicalBase, locale, messages } = useI18n();
  const date = todayIso();
  const [content, setContent] = useState<DailyAstroContent | null>(() =>
    sign ? peekDailyContent(date, locale, sign.id) : null
  );

  useEffect(() => {
    if (!sign) return;
    loadDailyContent(date, locale, sign.id).then(setContent);
  }, [date, locale, sign]);

  if (!sign) return <Navigate to={path("/")} replace />;
  const signName = messages.signs[sign.id].name;

  return (
    <>
      <Helmet>
        <title>{content?.metaTitle ?? `${signName} ${usesHindiUi(locale) ? "राशि कथा" : "story"} | Rashifal.net`}</title>
        <meta name="description" content={content?.kahaniBody?.slice(0, 155) ?? ""} />
        <link rel="canonical" href={`${canonicalBase}/rashifal/${sign.id}/kahani`} />
      </Helmet>
      <nav className="text-xs text-stone-500 mb-4">
        <Link to={path("/")}>{messages.sign.breadcrumbHome}</Link> /{" "}
        <Link to={path(`/rashifal/${sign.id}`)}>{signName}</Link> / {usesHindiUi(locale) ? "कथा" : "Story"}
      </nav>
      <article className="prose prose-invert max-w-none">
        <h1 className="text-2xl font-bold">
          {content?.kahaniTitle ?? `${signName} — ${usesHindiUi(locale) ? "आज की कथा" : "today's story"}`}
        </h1>
        <p className="text-stone-400 text-sm">{date}</p>
        {content ? (
          <p className="text-stone-200 leading-relaxed text-base mt-4">{content.kahaniBody}</p>
        ) : (
          <p className="text-stone-500">Loading…</p>
        )}
        <p className="text-sm text-stone-500 mt-6">
          <Link className="text-saffron" to={path(`/rashifal/${sign.id}/dinank/${date}`)}>
            {usesHindiUi(locale) ? "इस दिन का पूरा राशिफल" : "Full horoscope for this date"}
          </Link>
          {" · "}
          <Link className="text-saffron" to={path("/kundli")}>
            {usesHindiUi(locale) ? "कुंडली बनाएं" : "Make kundli"}
          </Link>
        </p>
      </article>
    </>
  );
}