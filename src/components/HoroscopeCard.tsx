import { Link, NavLink } from "react-router-dom";
import type { HoroscopeReading } from "../lib/horoscopeEngine";
import type { ZodiacSign } from "../lib/signs";
import { ScoreBars } from "./ScoreBars";
import { useI18n } from "../i18n/context";

type Props = {
  sign: ZodiacSign;
  reading: HoroscopeReading;
  slug: string;
};

export function HoroscopeCard({ sign, reading, slug }: Props) {
  const { messages, path } = useI18n();
  const t = messages.sign;
  const scoreLabels: { key: keyof HoroscopeReading["scores"]; label: string }[] = [
    { key: "health", label: messages.scores.health },
    { key: "wealth", label: messages.scores.wealth },
    { key: "family", label: messages.scores.family },
    { key: "love", label: messages.scores.love },
    { key: "career", label: messages.scores.career },
    { key: "marriage", label: messages.scores.marriage },
  ];

  return (
    <article className="rounded-2xl border border-cosmos-line bg-cosmos-card/90 p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-3xl" aria-hidden>
            {sign.symbol}
          </p>
          <h1 className="text-xl font-semibold mt-1">{reading.title}</h1>
          <p className="text-xs text-stone-400 mt-1">{reading.dateLabel}</p>
        </div>
        <div className="text-right text-xs text-stone-400 shrink-0">
          <p>
            {t.luckyNumber}: <span className="text-saffron font-semibold">{reading.luckyNumber}</span>
          </p>
          <p>
            {t.luckyColor}: <span className="text-stone-200">{reading.luckyColor}</span>
          </p>
        </div>
      </div>

      <p className="text-stone-200 leading-relaxed font-medium">{reading.summary}</p>
      <p className="text-stone-300 leading-relaxed text-sm">{reading.body}</p>

      <ScoreBars scores={reading.scores} labels={scoreLabels} />

      <div className="block rounded-xl bg-saffron/10 border border-saffron/30 px-4 py-3 text-sm text-amber-100">
        <span className="font-semibold text-saffron">{t.upayLabel}: </span>
        {reading.upay}
      </div>

      <div className="flex gap-2 text-xs pt-1 overflow-x-auto snap-x snap-mandatory pb-1 -mx-1 px-1 scrollbar-none">
        <Tab to={path(`/rashifal/${slug}`)} label={t.tabs.today} end />
        <Tab to={path(`/rashifal/${slug}/kal`)} label={t.tabs.tomorrow} />
        <Tab to={path(`/rashifal/${slug}/saptahik`)} label={t.tabs.weekly} />
        <Tab to={path(`/rashifal/${slug}/prem`)} label={t.tabs.love} />
        <Tab to={path(`/rashifal/${slug}/masik`)} label={t.tabs.monthly} />
      </div>
    </article>
  );
}

function Tab({ to, label, end }: { to: string; label: string; end?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `shrink-0 snap-start px-3 py-2 sm:py-1 rounded-full border transition-colors touch-manipulation ${
          isActive
            ? "border-saffron bg-saffron/15 text-saffron font-medium"
            : "border-cosmos-line hover:border-saffron/40 text-stone-300"
        }`
      }
    >
      {label}
    </NavLink>
  );
}