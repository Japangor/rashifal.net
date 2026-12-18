import { Helmet } from "react-helmet-async";
import { VedToolCard } from "../components/ved/VedToolCard";
import { useI18n } from "../i18n/context";
import { usesHindiUi } from "../i18n/catalog";

export function ToolsHubPage() {
  const { path, locale, canonicalBase, messages } = useI18n();
  const hi = usesHindiUi(locale);

  const title = hi ? "ज्योतिष टूल्स — कुंडली, AI, पंचांग | Rashifal.net" : "Vedic tools — kundli, AI, panchang | Rashifal.net";
  const h1 = hi ? "ज्योतिष टूल बॉक्स" : "Astrology toolbox";
  const sub = hi
    ? "VedAstro जैसा सरल, बड़े बटन — कुंडली, पंचांग, AI ज्योतिषी और राशिफल।"
    : "Simple, big-button tools inspired by VedAstro — kundli, panchang, AI jyotish and rashifal.";

  const tools = [
    {
      to: path("/ai-jyotish"),
      icon: "🤖",
      title: hi ? "AI ज्योतिषी" : "AI astrologer",
      desc: hi ? "Ollama पर चलने वाला स्थानीय LLM — कुंडली संदर्भ के साथ चैट।" : "Local Ollama LLM chat with optional chart context.",
      accent: "from-amber-500/30 to-rose-600/15",
      badge: "AI",
    },
    {
      to: path("/kundli"),
      icon: "◈",
      title: hi ? "कुंडली" : "Birth chart",
      desc: hi ? "लग्न, चंद्र राशि, नक्षत्र — उत्तर भारतीय चार्ट।" : "Lagna, Moon sign, nakshatra — North Indian chart.",
      accent: "from-violet-500/30 to-indigo-600/20",
    },
    {
      to: path("/panchang"),
      icon: "☽",
      title: hi ? "पंचांग अभी" : "Panchang now",
      desc: hi ? "तिथि, नक्षत्र, योग — वास्तविक गणना।" : "Tithi, nakshatra, yoga — real ephemeris.",
      accent: "from-teal-500/30 to-cyan-600/15",
    },
    {
      to: path("/rashifal/aaj-ka-rashifal"),
      icon: "☉",
      title: messages.nav.today,
      desc: hi ? "१२ राशियों का आज का फल।" : "Today's horoscope for all 12 signs.",
      accent: "from-orange-500/35 to-amber-600/15",
    },
    {
      to: path("/match"),
      icon: "💞",
      title: hi ? "कुंडली मिलान" : "Match checker",
      desc: hi ? "36 गुण अष्टकूट + AI विवरण।" : "36-guna Ashtakoot + AI narrative.",
      accent: "from-pink-500/30 to-fuchsia-600/15",
    },
    {
      to: path("/rashi-kaise-jane"),
      icon: "अ",
      title: messages.nav.findRashi,
      desc: hi ? "नाम अक्षर या तिथि से राशि।" : "Sign from name letter or date.",
      accent: "from-emerald-500/25 to-green-600/15",
    },
    {
      to: path("/rashifal/saptahik"),
      icon: "📅",
      title: messages.nav.weekly,
      desc: hi ? "साप्ताहिक राशिफल हब।" : "Weekly rashifal hub.",
      accent: "from-sky-500/25 to-blue-600/15",
    },
  ];

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <link rel="canonical" href={`${canonicalBase}/tools`} />
      </Helmet>
      <h1 className="text-2xl md:text-3xl font-bold mb-2">{h1}</h1>
      <p className="text-stone-400 text-sm md:text-base mb-8 max-w-2xl">{sub}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{tools.map((t) => (
        <VedToolCard key={t.to} {...t} />
      ))}</div>
    </>
  );
}