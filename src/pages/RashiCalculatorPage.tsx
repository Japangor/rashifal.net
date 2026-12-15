import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Link } from "react-router-dom";
import { SIGNS, signFromNameLetter, signHintFromDob } from "../lib/signs";
import { useI18n } from "../i18n/context";

export function RashiCalculatorPage() {
  const { messages, path, canonicalBase } = useI18n();
  const c = messages.calculator;
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");

  const fromName = name.trim() ? signFromNameLetter(name.trim()) : null;
  let fromDob: (typeof SIGNS)[0] | null = null;
  if (dob) {
    const d = new Date(dob);
    if (!Number.isNaN(d.getTime())) {
      const id = signHintFromDob(d.getMonth() + 1, d.getDate());
      fromDob = SIGNS.find((s) => s.id === id) ?? null;
    }
  }

  return (
    <>
      <Helmet>
        <title>{c.title}</title>
        <meta name="description" content={c.metaDescription} />
        <link rel="canonical" href={`${canonicalBase}/rashi-kaise-jane`} />
      </Helmet>

      <h1 className="text-2xl font-bold mb-2">{c.h1}</h1>
      <p className="text-sm text-stone-400 mb-6">{c.intro}</p>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-cosmos-line bg-cosmos-card p-4 space-y-3">
          <h2 className="font-semibold">{c.byName}</h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={c.namePlaceholder}
            className="w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm focus:border-saffron/50 focus:outline-none focus:ring-2 focus:ring-saffron/20"
          />
          {fromName && <Result signId={fromName.id} note={c.nameNote} />}
        </div>
        <div className="rounded-2xl border border-cosmos-line bg-cosmos-card p-4 space-y-3">
          <h2 className="font-semibold">{c.byDob}</h2>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm focus:border-saffron/50 focus:outline-none focus:ring-2 focus:ring-saffron/20"
          />
          {fromDob && <Result signId={fromDob.id} note={c.dobResultNote} />}
        </div>
      </div>

      <section className="mt-8 text-sm text-stone-400">
        <h2 className="text-stone-200 font-semibold mb-2">{c.letterTableTitle}</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {SIGNS.map((s) => (
            <li key={s.id}>
              <span className="text-saffron">{messages.signs[s.id].name}</span>: {s.letters.join(", ")}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Result({ signId, note }: { signId: (typeof SIGNS)[0]["id"]; note: string }) {
  const { messages, path } = useI18n();
  const sign = SIGNS.find((s) => s.id === signId)!;
  const signName = messages.signs[signId].name;
  return (
    <div className="rounded-xl bg-saffron/10 border border-saffron/30 p-3">
      <p className="text-2xl">{sign.symbol}</p>
      <p className="font-semibold text-lg">
        {signName} ({sign.en})
      </p>
      <p className="text-xs text-stone-400 mt-1">{note}</p>
      <Link
        to={path(`/rashifal/${sign.id}`)}
        className="inline-block mt-3 text-sm font-medium text-saffron border-b border-saffron/40"
      >
        {messages.calculator.readHoroscope} →
      </Link>
    </div>
  );
}