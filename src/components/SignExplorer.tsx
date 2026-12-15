import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SIGNS, type SignId } from "../lib/signs";
import { generateReading } from "../lib/horoscopeEngine";
import { ScoreBars } from "./ScoreBars";
import { useI18n } from "../i18n/context";

export function SignExplorer() {
  const { messages, horoscope, meta, path } = useI18n();
  const h = messages.home;
  const [active, setActive] = useState<SignId>("mesh");

  const sign = SIGNS.find((s) => s.id === active)!;
  const reading = useMemo(
    () => generateReading(sign.id, "daily", horoscope, messages, meta.intl),
    [sign.id, horoscope, messages, meta.intl]
  );

  const scoreLabels = [
    { key: "health" as const, label: messages.scores.health },
    { key: "wealth" as const, label: messages.scores.wealth },
    { key: "career" as const, label: messages.scores.career },
    { key: "love" as const, label: messages.scores.love },
    { key: "family" as const, label: messages.scores.family },
    { key: "marriage" as const, label: messages.scores.marriage },
  ];

  return (
    <section className="space-y-4">
      <p className="text-center text-sm text-stone-400 hidden sm:block">
        {h.explorerHint ??
          "राशि टैप करें — नीचे आज का सार तुरंत दिखेगा (पूरा पेज खोलने के लिए बटन)"}
      </p>

      <ul className="sign-rail flex gap-2 overflow-x-auto snap-x snap-mandatory pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-6 md:grid-cols-12 sm:overflow-visible">
        {SIGNS.map((s) => {
          const selected = s.id === active;
          return (
            <li key={s.id} className="snap-center shrink-0 w-[4.25rem] sm:w-auto sm:shrink">
              <button
                type="button"
                onClick={() => setActive(s.id)}
                className={`w-full flex flex-col items-center rounded-2xl border px-1 py-3 sm:py-2.5 text-center transition-all duration-200 touch-manipulation min-h-[4.5rem] sm:min-h-0 ${
                  selected
                    ? "border-saffron bg-saffron/15 shadow-md shadow-saffron/15 scale-[1.02]"
                    : "border-cosmos-line bg-cosmos-card/60 hover:border-saffron/40 hover:bg-saffron/5"
                }`}
                aria-pressed={selected}
              >
                <span className="text-xl" aria-hidden>
                  {s.symbol}
                </span>
                <span className="text-[10px] sm:text-xs font-medium mt-0.5 leading-tight">
                  {messages.signs[s.id].name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        key={active}
        className="rounded-3xl border border-cosmos-line bg-cosmos-card/95 p-4 sm:p-5 space-y-4 animate-fade-in shadow-xl shadow-black/20"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-4xl" aria-hidden>
              {sign.symbol}
            </span>
            <div>
              <h2 className="text-lg font-semibold text-white">{messages.signs[sign.id].name}</h2>
              <p className="text-xs text-stone-400">{reading.dateLabel}</p>
            </div>
          </div>
          <Link
            to={path(`/rashifal/${sign.id}`)}
            className="shrink-0 px-4 py-2 rounded-full bg-saffron text-cosmos text-sm font-semibold hover:brightness-110 transition"
          >
            {h.readFull ?? "पूरा राशिफल →"}
          </Link>
        </div>
        <p className="text-stone-200 text-sm font-medium leading-relaxed">{reading.summary}</p>
        <ScoreBars scores={reading.scores} labels={scoreLabels} />
        <p className="text-xs text-stone-500">
          {messages.sign.luckyNumber}:{" "}
          <span className="text-saffron font-semibold">{reading.luckyNumber}</span> ·{" "}
          {reading.luckyColor}
        </p>
      </div>
    </section>
  );
}