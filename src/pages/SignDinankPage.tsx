import { Helmet } from "react-helmet-async";
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { HoroscopeCard } from "../components/HoroscopeCard";
import { useI18n } from "../i18n/context";
import { loadDailyContent, peekDailyContent, type DailyAstroContent } from "../lib/dailyContent";
import { generateReading } from "../lib/horoscopeEngine";
import { signById } from "../lib/signs";

const ISO = /^\d{4}-\d{2}-\d{2}$/;

export function SignDinankPage() {
  const { signId = "", date = "" } = useParams();
  const sign = signById(signId);
  const { messages, horoscope, meta, path, canonicalBase, locale } = useI18n();
  const [extra, setExtra] = useState<DailyAstroContent | null>(() =>
    sign && ISO.test(date) ? peekDailyContent(date, locale, sign.id) : null
  );

  const validDate = ISO.test(date) ? date : null;

  useEffect(() => {
    if (!sign || !validDate) return;
    loadDailyContent(validDate, locale, sign.id).then(setExtra);
  }, [sign, validDate, locale]);

  const reading = useMemo(() => {
    if (!sign || !validDate) return null;
    const ref = new Date(`${validDate}T12:00:00+05:30`);
    return generateReading(sign.id, "daily", horoscope, messages, meta.intl, ref);
  }, [sign, validDate, horoscope, messages, meta.intl]);

  if (!sign || !validDate) return <Navigate to={path("/")} replace />;

  const signName = messages.signs[sign.id].name;

  return (
    <>
      <Helmet>
        <title>{extra?.metaTitle ?? `${signName} ${date} | Rashifal.net`}</title>
        <meta name="description" content={extra?.predictionLead ?? reading?.summary ?? ""} />
        <link rel="canonical" href={`${canonicalBase}/rashifal/${sign.id}/dinank/${date}`} />
      </Helmet>
      <nav className="text-xs text-stone-500 mb-4">
        <Link to={path("/")}>{messages.sign.breadcrumbHome}</Link> /{" "}
        <Link to={path(`/rashifal/${sign.id}`)}>{signName}</Link> / {date}
      </nav>
      {extra && (
        <section className="rounded-xl border border-cosmos-line bg-cosmos-card/60 p-4 mb-4">
          <h2 className="text-sm font-semibold text-saffron">{extra.kahaniTitle}</h2>
          <p className="text-sm text-stone-300 mt-2 leading-relaxed">{extra.kahaniBody}</p>
        </section>
      )}
      {reading && <HoroscopeCard sign={sign} reading={reading} slug={sign.id} />}
      <p className="text-xs text-stone-500 mt-4">{extra?.predictionLead}</p>
    </>
  );
}