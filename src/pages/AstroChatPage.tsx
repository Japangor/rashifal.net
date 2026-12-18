import { Helmet } from "react-helmet-async";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/context";
import { aiChat, aiHealth, aiRashifal, type ChatMessage } from "../lib/ai/api";
import { SIGNS, type SignId } from "../lib/signs";
import { INDIAN_CITIES } from "../lib/kundli/cities";
import { computeKundli, GRAHA_LABEL } from "../lib/kundli/chart";
import { usesHindiUi } from "../i18n/catalog";

const PERSONAS = [
  { id: "guru", labelEn: "Guru", labelHi: "गुरु" },
  { id: "prem", labelEn: "Love", labelHi: "प्रेम" },
  { id: "muhurta", labelEn: "Muhurat", labelHi: "मुहूर्त" },
] as const;

export function AstroChatPage() {
  const { path, locale, canonicalBase } = useI18n();
  const hi = usesHindiUi(locale);
  const [persona, setPersona] = useState<(typeof PERSONAS)[number]["id"]>("guru");
  const [signId, setSignId] = useState<SignId>("mesh");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [ollamaOk, setOllamaOk] = useState<boolean | null>(null);
  const [useChart, setUseChart] = useState(false);
  const [birthDate, setBirthDate] = useState("1995-08-15");
  const [birthTime, setBirthTime] = useState("10:30");
  const [cityId, setCityId] = useState("delhi");

  useEffect(() => {
    aiHealth().then((h) => setOllamaOk(h.ok && !!h.ollama));
  }, []);

  const chartContext = useMemo(() => {
    if (!useChart) return "";
    const place = INDIAN_CITIES.find((c) => c.id === cityId);
    if (!place) return "";
    try {
      const k = computeKundli(birthDate, birthTime, place);
      const lines = k.planets
        .filter((p) => p.graha !== "lagna")
        .map((p) => `${GRAHA_LABEL[p.graha].en} in ${p.signId} (${p.degreeInSign.toFixed(1)}°)`);
      return `Lagna ${k.lagna}, Moon ${k.chandraRashi}, Nakshatra ${k.nakshatra.nameEn} pada ${k.nakshatra.pada}. Planets: ${lines.join("; ")}`;
    } catch {
      return "";
    }
  }, [useChart, birthDate, birthTime, cityId]);

  const lang = hi ? "hi" : "en";

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    const userMsg: ChatMessage = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setBusy(true);
    try {
      const res = await aiChat({
        messages: next,
        lang,
        persona,
        chartContext,
      });
      if (res.reply) {
        setMessages([...next, { role: "assistant", content: res.reply }]);
      } else {
        setMessages([
          ...next,
          {
            role: "assistant",
            content: hi
              ? `क्षमा करें — AI उपलब्ध नहीं: ${res.error ?? "unknown"}`
              : `Sorry — AI unavailable: ${res.error ?? "unknown"}`,
          },
        ]);
      }
    } finally {
      setBusy(false);
    }
  }, [input, busy, messages, lang, persona, chartContext, hi]);

  const generateDaily = useCallback(async () => {
    setBusy(true);
    try {
      const place = INDIAN_CITIES.find((c) => c.id === cityId);
      const res = await aiRashifal({
        signId,
        lang,
        lat: place?.lat,
        lon: place?.lon,
      });
      if (res.reply) {
        setMessages((m) => [
          ...m,
          {
            role: "user",
            content: hi ? `${signId} राशि का आज का AI राशिफल` : `AI rashifal today for ${signId}`,
          },
          { role: "assistant", content: res.reply },
        ]);
      }
    } finally {
      setBusy(false);
    }
  }, [signId, lang, cityId, hi]);

  const title = hi ? "AI ज्योतिषी (Ollama) | Rashifal.net" : "AI astrologer (Ollama) | Rashifal.net";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <link rel="canonical" href={`${canonicalBase}/ai-jyotish`} />
      </Helmet>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-2xl font-bold">{hi ? "AI ज्योतिषी" : "AI astrologer"}</h1>
          <p className="text-sm text-stone-400 mt-1">
            {hi
              ? "स्थानीय Ollama — गोपनीय, कोई क्लाउड API नहीं।"
              : "Powered by your Ollama — private, no cloud API."}
          </p>
        </div>
        <span
          className={`text-xs px-3 py-1 rounded-full border ${
            ollamaOk === null
              ? "border-stone-600 text-stone-400"
              : ollamaOk
                ? "border-emerald-500/50 text-emerald-400"
                : "border-rose-500/50 text-rose-300"
          }`}
        >
          {ollamaOk === null ? "…" : ollamaOk ? (hi ? "Ollama जुड़ा" : "Ollama online") : hi ? "Ollama ऑफ़लाइन" : "Ollama offline"}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPersona(p.id)}
            className={`px-3 py-1.5 rounded-xl text-sm border transition-colors ${
              persona === p.id ? "border-saffron bg-saffron/15 text-saffron" : "border-cosmos-line text-stone-300"
            }`}
          >
            {hi ? p.labelHi : p.labelEn}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-cosmos-line bg-cosmos-card/80 p-4 mb-4 space-y-3">
        <label className="flex items-center gap-2 text-sm text-stone-300">
          <input type="checkbox" checked={useChart} onChange={(e) => setUseChart(e.target.checked)} />
          {hi ? "जन्म कुंडली संदर्भ जोड़ें" : "Include birth chart context"}
        </label>
        {useChart ? (
          <div className="grid sm:grid-cols-3 gap-2 text-sm">
            <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="rounded-xl bg-cosmos border border-cosmos-line px-2 py-2" />
            <input type="time" value={birthTime} onChange={(e) => setBirthTime(e.target.value)} className="rounded-xl bg-cosmos border border-cosmos-line px-2 py-2" />
            <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="rounded-xl bg-cosmos border border-cosmos-line px-2 py-2">
              {INDIAN_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2 items-center">
          <select
            value={signId}
            onChange={(e) => setSignId(e.target.value as SignId)}
            className="rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm"
          >
            {SIGNS.map((s) => (
              <option key={s.id} value={s.id}>
                {hi ? s.hi : s.en}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={busy}
            onClick={generateDaily}
            className="px-4 py-2 rounded-xl bg-saffron/20 text-saffron border border-saffron/40 text-sm font-medium disabled:opacity-50"
          >
            {hi ? "AI दैनिक राशिफल" : "AI daily rashifal"}
          </button>
          <Link to={path("/kundli")} className="text-sm text-stone-400 hover:text-saffron">
            {hi ? "पूरी कुंडली →" : "Full kundli →"}
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-cosmos-line bg-cosmos/60 min-h-[280px] max-h-[50vh] overflow-y-auto p-4 space-y-3 mb-3">
        {messages.length === 0 ? (
          <p className="text-stone-500 text-sm">
            {hi
              ? "पूछें: करियर, विवाह, गोचर, उपाय… (VedAstro AI जैसा, पर आपके सर्वर पर)"
              : "Ask about career, marriage, transits, remedies… (VedAstro-style, on your server)."}
          </p>
        ) : (
          messages.map((m, i) => (
            <div
              key={i}
              className={`text-sm leading-relaxed rounded-xl px-3 py-2 max-w-[95%] ${
                m.role === "user" ? "ml-auto bg-saffron/15 text-stone-100" : "bg-cosmos-card text-stone-200"
              }`}
            >
              {m.content}
            </div>
          ))
        )}
        {busy ? <p className="text-xs text-stone-500 animate-pulse">…</p> : null}
      </div>

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={hi ? "अपना प्रश्न लिखें…" : "Type your question…"}
          className="flex-1 rounded-xl bg-cosmos border border-cosmos-line px-4 py-3 text-sm"
          disabled={busy}
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="px-5 py-3 rounded-xl bg-saffron text-cosmos font-semibold text-sm disabled:opacity-50"
        >
          {hi ? "भेजें" : "Send"}
        </button>
      </form>
      <p className="text-[11px] text-stone-500 mt-3">
        {hi ? "AI संकेत मात्र — वास्तविक ज्योतिषी से सत्यापन करें।" : "AI guidance only — verify with a qualified jyotish."}
      </p>
    </>
  );
}