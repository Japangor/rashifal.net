import { Link } from "react-router-dom";
import type { HoroscopeReading } from "../lib/horoscopeEngine";
import type { ZodiacSign } from "../lib/signs";

const SCORE_LABELS: { key: keyof HoroscopeReading["scores"]; hi: string }[] = [
  { key: "health", hi: "स्वास्थ्य" },
  { key: "wealth", hi: "धन" },
  { key: "family", hi: "परिवार" },
  { key: "love", hi: "प्रेम" },
  { key: "career", hi: "करियर" },
  { key: "marriage", hi: "वैवाहिक" },
];

type Props = {
  sign: ZodiacSign;
  reading: HoroscopeReading;
  slug: string;
};

export function HoroscopeCard({ sign, reading, slug }: Props) {
  return (
    <article className="rounded-2xl border border-cosmos-line bg-cosmos-card/90 p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-3xl" aria-hidden>
            {sign.symbol}
          </p>
          <h1 className="text-xl font-semibold mt-1">{reading.titleHi}</h1>
          <p className="text-xs text-stone-400 mt-1">{reading.dateLabel}</p>
        </div>
        <div className="text-right text-xs text-stone-400 shrink-0">
          <p>भाग्यांक: <span className="text-saffron font-semibold">{reading.luckyNumber}</span></p>
          <p>रंग: <span className="text-stone-200">{reading.luckyColorHi}</span></p>
        </div>
      </div>

      <p className="text-stone-200 leading-relaxed font-medium">{reading.summary}</p>
      <p className="text-stone-300 leading-relaxed text-sm">{reading.body}</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {SCORE_LABELS.map(({ key, hi }) => (
          <div key={key}>
            <div className="flex justify-between text-[10px] text-stone-400 mb-1">
              <span>{hi}</span>
              <span>{reading.scores[key]}%</span>
            </div>
            <div className="score-bar">
              <div className="score-fill" style={{ width: `${reading.scores[key]}%` }} />
            </div>
          </div>
        ))}
      </div>

      <a className="block rounded-xl bg-saffron/10 border border-saffron/30 px-4 py-3 text-sm text-amber-100">
        <span className="font-semibold text-saffron">उपाय: </span>
        {reading.upay}
      </a>

      <div className="flex flex-wrap gap-2 text-xs pt-1">
        <Tab to={`/rashifal/${slug}`} label="आज" />
        <Tab to={`/rashifal/${slug}/kal`} label="कल" />
        <Tab to={`/rashifal/${slug}/saptahik`} label="साप्ताहिक" />
        <Tab to={`/rashifal/${slug}/prem`} label="प्रेम" />
        <Tab to={`/rashifal/${slug}/masik`} label="मासिक" />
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
