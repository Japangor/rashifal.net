import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { useI18n } from "../i18n/context";
import { INDIAN_CITIES } from "../lib/kundli/cities";
import { computeKundli } from "../lib/kundli/chart";
import { ashtakootMatch } from "../lib/kundli/ashtakoot";
import { aiChat } from "../lib/ai/api";
import { usesHindiUi } from "../i18n/catalog";
const KOOTA_LABEL: Record<string, { en: string; hi: string; max: number }> = {
  varna: { en: "Varna", hi: "वर्ण", max: 1 },
  vashya: { en: "Vashya", hi: "वश्य", max: 2 },
  tara: { en: "Tara", hi: "तारा", max: 3 },
  yoni: { en: "Yoni", hi: "योनि", max: 4 },
  maitri: { en: "Graha Maitri", hi: "ग्रह मैत्री", max: 5 },
  gana: { en: "Gana", hi: "गण", max: 6 },
  bhakoot: { en: "Bhakoot", hi: "भकूट", max: 7 },
  nadi: { en: "Nadi", hi: "नाड़ी", max: 8 },
};

function ProfileForm({
  label,
  date,
  setDate,
  time,
  setTime,
  cityId,
  setCityId,
}: {
  label: string;
  date: string;
  setDate: (s: string) => void;
  time: string;
  setTime: (s: string) => void;
  cityId: string;
  setCityId: (s: string) => void;
}) {
  return (
    <fieldset className="rounded-2xl border border-cosmos-line bg-cosmos-card/70 p-4 space-y-3">
      <legend className="px-2 text-sm font-semibold text-saffron">{label}</legend>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm" />
      <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm" />
      <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm">
        {INDIAN_CITIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </fieldset>
  );
}

export function MatchPage() {
  const { locale, canonicalBase, path } = useI18n();
  const hi = usesHindiUi(locale);
  const [bDate, setBDate] = useState("1994-08-15");
  const [bTime, setBTime] = useState("10:30");
  const [bCity, setBCity] = useState("delhi");
  const [gDate, setGDate] = useState("1996-03-02");
  const [gTime, setGTime] = useState("06:15");
  const [gCity, setGCity] = useState("mumbai");
  const [aiNote, setAiNote] = useState("");
  const [aiBusy, setAiBusy] = useState(false);

  const result = useMemo(() => {
    const bp = INDIAN_CITIES.find((c) => c.id === bCity);
    const gp = INDIAN_CITIES.find((c) => c.id === gCity);
    if (!bp || !gp) return null;
    try {
      const boy = computeKundli(bDate, bTime, bp);
      const girl = computeKundli(gDate, gTime, gp);
      return ashtakootMatch(boy, girl);
    } catch {
      return null;
    }
  }, [bDate, bTime, bCity, gDate, gTime, gCity]);

  const verdict = (t: number) => {
    if (t >= 28) return hi ? "उत्तम मिलान" : "Excellent match";
    if (t >= 22) return hi ? "बहुत अच्छा" : "Very good";
    if (t >= 18) return hi ? "स्वीकार्य" : "Acceptable (18+)";
    return hi ? "कम गुण — ज्योतिषी से सलाह लें" : "Low score — consult a jyotish";
  };

  async function askAi() {
    if (!result) return;
    setAiBusy(true);
    setAiNote("");
    const chartContext = JSON.stringify(result);
    const prompt = hi
      ? `36 गुण मिलान परिणाम: कुल ${result.total.toFixed(1)}। मांगलिक: लड़का ${result.boyManglik}, लड़की ${result.girlManglik}। सरल हिंदी में 120 शब्दों में विवाह मिलान सारांश दें।`
      : `Ashtakoot total ${result.total.toFixed(1)} gunas. Manglik boy ${result.boyManglik}, girl ${result.girlManglik}. Summarize marriage compatibility in ~120 words.`;
    const res = await aiChat({
      lang: hi ? "hi" : "en",
      persona: "prem",
      chartContext,
      messages: [{ role: "user", content: prompt }],
    });
    setAiNote(res.reply || res.error || "");
    setAiBusy(false);
  }

  return (
    <>
      <Helmet>
        <title>{hi ? "कुंडली मिलान 36 गुण | Rashifal.net" : "Kundli Milan — 36 gunas | Rashifal.net"}</title>
        <link rel="canonical" href={`${canonicalBase}/match`} />
      </Helmet>
      <h1 className="text-2xl font-bold mb-2">{hi ? "अष्टकूट मिलान" : "Ashtakoot Guna Milan"}</h1>
      <p className="text-sm text-stone-400 mb-6">
        {hi ? "VedAstro Match Checker जैसा — 8 कूट, अधिकतम 36 गुण।" : "VedAstro-style match checker — 8 kootas, max 36 gunas."}
      </p>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <ProfileForm label={hi ? "वर / लड़का" : "Boy / groom"} date={bDate} setDate={setBDate} time={bTime} setTime={setBTime} cityId={bCity} setCityId={setBCity} />
        <ProfileForm label={hi ? "वधू / लड़की" : "Girl / bride"} date={gDate} setDate={setGDate} time={gTime} setTime={setGTime} cityId={gCity} setCityId={setGCity} />
      </div>

      {result && (
        <div className="rounded-2xl border border-cosmos-line bg-cosmos-card p-5 mb-4">
          <p className="text-3xl font-bold text-saffron">{result.total.toFixed(1)} / 36</p>
          <p className="text-stone-300 mt-1">{verdict(result.total)}</p>
          <p className="text-xs text-stone-500 mt-2">
            Manglik — {hi ? "लड़का" : "boy"}: {result.boyManglik ? (hi ? "हाँ" : "yes") : "no"} · {hi ? "लड़की" : "girl"}: {result.girlManglik ? (hi ? "हाँ" : "yes") : "no"}
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {result.kootas.map((k) => {
              const lab = KOOTA_LABEL[k.key];
              return (
                <li key={k.key} className="flex justify-between border-b border-cosmos-line/40 pb-1">
                  <span>{hi ? lab.hi : lab.en}</span>
                  <span>
                    {k.score} / {lab.max}
                  </span>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            disabled={aiBusy}
            onClick={() => void askAi()}
            className="mt-4 px-4 py-2 rounded-xl bg-saffron/20 text-saffron border border-saffron/40 text-sm font-medium disabled:opacity-50"
          >
            {hi ? "AI मिलान विवरण (Ollama)" : "AI match reading (Ollama)"}
          </button>
          {aiNote ? <p className="mt-3 text-sm text-stone-300 leading-relaxed">{aiNote}</p> : null}
        </div>
      )}
      <p className="text-xs text-stone-500">
        {hi ? "शैक्षिक मिलान — विवाह निर्णय हेतु अनुभवी ज्योतिषी से पुष्टि करें।" : "Educational matching — confirm with a qualified jyotish before marriage decisions."}{" "}
        <a href={path("/ai-jyotish")} className="text-saffron hover:underline">
          AI jyotish →
        </a>
      </p>
    </>
  );
}