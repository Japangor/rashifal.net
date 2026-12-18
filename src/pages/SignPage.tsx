import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { HoroscopeCard } from "../components/HoroscopeCard";
import { generateReading, metaDescription } from "../lib/horoscopeEngine";
import type { HoroscopePeriod } from "../lib/signs";
import { signById } from "../lib/signs";
import { useI18n } from "../i18n/context";
import { AdsterraSlot } from "../components/ads/AdsterraSlot";
import { usesHindiUi } from "../i18n/catalog";

type RoutePeriod = "" | "kal" | "saptahik" | "prem" | "masik";

function mapPeriod(p: RoutePeriod): HoroscopePeriod {
  if (p === "kal") return "tomorrow";
  if (p === "saptahik") return "weekly";
  if (p === "prem") return "love";
  if (p === "masik") return "monthly";
  return "daily";
}

export function SignPage({ periodSuffix }: { periodSuffix: RoutePeriod }) {
  const { signId = "" } = useParams();
  const { messages, horoscope, meta, path, canonicalBase, locale } = useI18n();
  const sign = signById(signId);
  if (!sign) return <Navigate to={path("/")} replace />;

  const period = mapPeriod(periodSuffix);
  const reading = generateReading(sign.id, period, horoscope, messages, meta.intl);

  const routePath =
    periodSuffix === "" ? `/rashifal/${sign.id}` : `/rashifal/${sign.id}/${periodSuffix}`;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: reading.title,
    datePublished: new Date().toISOString().slice(0, 10),
    inLanguage: meta.intl,
    author: { "@type": "Organization", name: "Rashifal.net" },
  };

  const signName = messages.signs[sign.id].name;

  return (
    <>
      <Helmet>
        <title>{reading.title} | Rashifal.net</title>
        <meta name="description" content={metaDescription(sign.id, period, messages)} />
        <link rel="canonical" href={`${canonicalBase}${routePath}`} />
        <script type="application/ld+json">{JSON.stringify(articleLd)}</script>
      </Helmet>
      <nav className="text-xs text-stone-500 mb-4">
        <Link to={path("/")}>{messages.sign.breadcrumbHome}</Link> /{" "}
        <Link to={path("/rashifal/aaj-ka-rashifal")}>{messages.sign.breadcrumbHub}</Link> / {signName}
      </nav>
      <HoroscopeCard sign={sign} reading={reading} slug={sign.id} />
      <p className="text-sm mt-4 flex flex-wrap gap-3">
        <Link className="text-saffron" to={path(`/rashifal/${sign.id}/kahani`)}>
          {usesHindiUi(locale) ? "आज की पौराणिक कथा" : "Today's mythic story"}
        </Link>
        <Link className="text-saffron" to={path("/kundli")}>
          {usesHindiUi(locale) ? "मुफ्त कुंडली" : "Free kundli"}
        </Link>
      </p>
      <AdsterraSlot unit="300x250" />
      <p className="text-xs text-stone-500 mt-6 leading-relaxed">
        {messages.sign.nameLetters}: {sign.letters.join(", ")} · {messages.sign.datesNote}{" "}
        {messages.signs[sign.id].dates}
      </p>
    </>
  );
}