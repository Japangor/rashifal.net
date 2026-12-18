import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { KundliChart } from "../components/KundliChart";
import { useI18n } from "../i18n/context";
import { INDIAN_CITIES } from "../lib/kundli/cities";
import { computeKundli } from "../lib/kundli/chart";
import { usesHindiUi } from "../i18n/catalog";

const VEDIC_NOTES = {
  hi: [
    "लाहिरी (चित्रपक्ष) अयनांश — भारत सरकार के राष्ट्रीय पंचांग और अधिकांश ज्योतिष सॉफ्टवेयर में प्रचलित।",
    "लग्न = पूर्वी क्षितिज पर उदय राशि; चंद्र राशि = जन्म समय का चंद्र नक्षत्र। दैनिक राशिफल चंद्र पर केंद्रित होता है।",
    "गणना astronomy-engine (NASA JPL-आधारित ephemeris) + मानक रामक नोड सूत्र से; राहु/केतु माध्य नोड सूचक हैं।",
    "मुहूर्त, दशा और विवाह मिलान हेतु अनुभवी ज्योतिषी या प्रोफेशनल कुंडली सॉफ्टवेयर अनुशंसित।",
  ],
  en: [
    "Lahiri (Chitrapaksha) ayanamsa — standard in Rashtriya Panchang and most Indian astrology apps.",
    "Lagna = rising sign at birth place; Chandra rashi = Moon sign. Daily rashifal traditionally uses the Moon.",
    "Positions use astronomy-engine (JPL-based ephemeris) plus standard RAMC ascendant; Rahu/Ketu are mean nodes.",
    "For muhurat, dasha systems and matchmaking, consult a qualified jyotishi or professional software.",
  ],
};

export function KundliPage() {
  const { path, canonicalBase, locale, messages } = useI18n();
  const useEn = !usesHindiUi(locale);
  const [name, setName] = useState("");
  const [date, setDate] = useState("1995-08-15");
  const [time, setTime] = useState("10:30");
  const [cityId, setCityId] = useState("delhi");

  const chart = useMemo(() => {
    const place = INDIAN_CITIES.find((c) => c.id === cityId);
    if (!place || !date || !time) return null;
    try {
      return computeKundli(date, time, place);
    } catch {
      return null;
    }
  }, [date, time, cityId]);

  const notes = useEn ? VEDIC_NOTES.en : VEDIC_NOTES.hi;
  const title = useEn ? "Free Kundli maker — Lahiri chart | Rashifal.net" : "मुफ्त कुंडली बनाएं — लाहिरी चार्ट | Rashifal.net";
  const desc = useEn
    ? "Generate a North Indian kundli with lagna, Moon sign, nakshatra and graha table. Lahiri ayanamsa, major Indian cities."
    : "लग्न, चंद्र राशि, नक्षत्र और ग्रह सारणी के साथ उत्तर भारतीय कुंडली। लाहिरी अयनांश, प्रमुख भारतीय शहर।";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={`${canonicalBase}/kundli`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Rashifal.net Kundli",
            applicationCategory: "LifestyleApplication",
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          })}
        </script>
      </Helmet>

      <h1 className="text-2xl font-bold mb-2">{useEn ? "Kundli maker" : "कुंडली मेकर"}</h1>
      <p className="text-sm text-stone-400 mb-6 max-w-2xl">
        {useEn
          ? "Enter birth date, time and city for a sidereal (Vedic) chart. Read your Moon sign for daily rashifal, lagna for whole-chart context."
          : "जन्म तिथि, समय और शहर दर्ज करें — वैदिक (साइडेरियल) कुंडली। दैनिक राशिफल हेतु चंद्र राशि, संपूर्ण संदर्भ हेतु लग्न देखें।"}
      </p>

      <div className="grid lg:grid-cols-2 gap-6">
        <form className="rounded-2xl border border-cosmos-line bg-cosmos-card p-4 space-y-3" onSubmit={(e) => e.preventDefault()}>
          <label className="block text-sm">
            <span className="text-stone-400">{useEn ? "Name (optional)" : "नाम (वैकल्पिक)"}</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="text-stone-400">{useEn ? "Birth date" : "जन्म तिथि"}</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="text-stone-400">{useEn ? "Birth time" : "जन्म समय"}</span>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-1 w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="text-stone-400">{useEn ? "Birth place" : "जन्म स्थान"}</span>
            <select
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
              className="mt-1 w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm"
            >
              {INDIAN_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {useEn ? c.name : c.nameHi}
                </option>
              ))}
            </select>
          </label>
        </form>

        <div className="space-y-4">
          {chart && (
            <>
              <div className="rounded-xl border border-saffron/30 bg-saffron/5 p-4 text-sm space-y-2">
                <p>
                  <strong>{useEn ? "Lagna" : "लग्न"}:</strong> {messages.signs[chart.lagna].name}
                </p>
                <p>
                  <strong>{useEn ? "Moon (Chandra)" : "चंद्र राशि"}:</strong>{" "}
                  {messages.signs[chart.chandraRashi].name}
                </p>
                <p>
                  <strong>{useEn ? "Nakshatra" : "नक्षत्र"}:</strong>{" "}
                  {useEn ? chart.nakshatra.nameEn : chart.nakshatra.nameHi} (pada {chart.nakshatra.pada})
                </p>
                <p className="text-stone-400 text-xs">
                  {useEn ? "Ayanamsa" : "अयनांश"}: {chart.ayanamsa.toFixed(4)}°
                </p>
                <Link className="inline-block text-saffron text-sm font-medium" to={path(`/rashifal/${chart.chandraRashi}`)}>
                  {useEn ? "Read today's horoscope for this Moon sign →" : "इस चंद्र राशि का आज का राशिफल →"}
                </Link>
              </div>
              <KundliChart chart={chart} />
            </>
          )}
        </div>
      </div>

      <section className="mt-10 rounded-2xl border border-cosmos-line bg-cosmos-card/40 p-5 space-y-3 max-w-3xl">
        <h2 className="text-lg font-semibold">{useEn ? "Vedic method & references" : "वैदिक विधि और संदर्भ"}</h2>
        <ul className="list-disc pl-5 text-sm text-stone-400 space-y-2">
          {notes.map((n) => (
            <li key={n.slice(0, 24)}>{n}</li>
          ))}
        </ul>
      </section>
    </>
  );
}