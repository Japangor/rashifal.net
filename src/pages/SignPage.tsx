import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { HoroscopeCard } from "../components/HoroscopeCard";
import { generateReading, metaDescription } from "../lib/horoscopeEngine";
import type { HoroscopePeriod } from "../lib/signs";
import { signById } from "../lib/signs";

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
  const sign = signById(signId);
  if (!sign) return <Navigate to="/" replace />;

  const period = mapPeriod(periodSuffix);
  const reading = generateReading(sign.id, period);

  const path =
    periodSuffix === ""
      ? `/rashifal/${sign.id}`
      : `/rashifal/${sign.id}/${periodSuffix}`;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: reading.titleHi,
    datePublished: new Date().toISOString().slice(0, 10),
    inLanguage: "hi-IN",
    author: { "@type": "Organization", name: "Rashifal.net" },
  };

  return (
    <>
      <Helmet>
        <title>{reading.titleHi} | Rashifal.net</title>
        <meta name="description" content={metaDescription(sign.id, period)} />
        <link rel="canonical" href={`https://rashifal.net${path}`} />
        <script type="application/ld+json">{JSON.stringify(articleLd)}</script>
      </Helmet>
      <nav className="text-xs text-stone-500 mb-4">
        <Link to="/">होम</Link> / <Link to="/rashifal/aaj-ka-rashifal">राशिफल</Link> / {sign.hi}
      </nav>
      <HoroscopeCard sign={sign} reading={reading} slug={sign.id} />
      <p className="text-xs text-stone-500 mt-6 leading-relaxed">
        नाम अक्षर: {sign.letters.join(", ")} · पारंपरिक तिथि सीमा (सूर्य राशि संदर्भ): {sign.datesHi}. चंद्र राशि के लिए जन्म कुंडली श्रेष्ठ है।
      </p>
    </>
  );
}