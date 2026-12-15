import { Link } from "react-router-dom";
import type { HoroscopeReading } from "../lib/horoscopeEngine";
import type { ZodiacSign } from "../lib/signs";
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

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {scoreLabels.map(({ key, label }) => (
          <div key={key}>
            <div className="flex justify-between text-[10px] text-stone-400 mb-1">
              <span>{label}</span>
              <span>{reading.scores[key]}%</span>
            </div>
            <div className="score-bar">
              <div className="score-fill" style={{ width: `${reading.scores[key]}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="block rounded-xl bg-saffron/10 border border-saffron/30 px-4 py-3 text-sm text-amber-100">
        <span className="font-semibold text-saffron">{t.upayLabel}: </span>
        {reading.upay}
      </div>

      <div className="flex flex-wrap gap-2 text-xs pt-1">
        <Tab to={path(`/rashifal/${slug}`)} label={t.tabs.today} />
        <Tab to={path(`/rashifal/${slug}/kal`)} label={t.tabs.tomorrow} />
        <Tab to={path(`/rashifal/${slug}/saptahik`)} label={t.tabs.weekly} />
        <Tab to={path(`/rashifal/${slug}/prem`)} label={t.tabs.love} />
        <Tab to={path(`/rashifal/${slug}/masik`)} label={t.tabs.monthly} />
      </div>
    </article>
  );
}

function Tab({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="px-3 py-1 rounded-full border border-cosmos-line hover:border-saffron/40">
      {label}
    </Link>
  );
}