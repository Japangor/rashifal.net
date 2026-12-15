import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Link } from "react-router-dom";
import { SIGNS, signFromNameLetter, signHintFromDob } from "../lib/signs";

export function RashiCalculatorPage() {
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
        <title>मेरी राशि क्या है? — नाम अक्षर और जन्म तिथि | Rashifal.net</title>
        <meta
          name="description"
          content="नाम के पहले अक्षर से राशि जानें या जन्म तिथि से राशि संकेत। मेष से मीन — फ्री राशि कैलकुलेटर।"
        />
        <link rel="canonical" href="https://rashifal.net/rashi-kaise-jane" />
      </Helmet>

      <h1 className="text-2xl font-bold mb-2">राशि कैसे जानें?</h1>
      <p className="text-sm text-stone-400 mb-6">
        नाम राशि (पहला अक्षर) तुरंत बताता है कौन सी चंद्र राशि पढ़ें। जन्म तिथि से संकेत सूर्य राशि जैसा सरलीकृत संकेत है — सटीक चंद्र राशि हेतु कुंडली बनाएं।
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-cosmos-line bg-cosmos-card p-4 space-y-3">
          <h2 className="font-semibold">नाम से राशि (नाम राशि)</h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="जैसे: अंजली, राहुल..."
            className="w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm"
          />
          {fromName && (
            <Result sign={fromName} note="नाम के प्रथम अक्षर के अनुसार" />
          )}
        </div>
        <div className="rounded-2xl border border-cosmos-line bg-cosmos-card p-4 space-y-3">
          <h2 className="font-semibold">जन्म तिथि से (संकेत)</h2>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm"
          />
          {fromDob && (
            <Result sign={fromDob} note="तिथि सीमा संकेत — चंद्र राशि हेतु कुंडली अनुशंसित" />
          )}
        </div>
      </div>

      <section className="mt-8 text-sm text-stone-400">
        <h2 className="text-stone-200 font-semibold mb-2">12 राशियों के नाम अक्षर</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {SIGNS.map((s) => (
            <li key={s.id}>
              <span className="text-saffron">{s.hi}</span>: {s.letters.join(", ")}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Result({ sign, note }: { sign: (typeof SIGNS)[0]; note: string }) {
  return (
    <div className="rounded-xl bg-saffron/10 border border-saffron/30 p-3">
      <p className="text-2xl">{sign.symbol}</p>
      <p className="font-semibold text-lg">
        {sign.hi} ({sign.en})
      </p>
      <p className="text-xs text-stone-400 mt-1">{note}</p>
      <Link
        to={`/rashifal/${sign.id}`}
        className="inline-block mt-3 text-sm font-medium text-saffron border-b border-saffron/40"
      >
        आज का {sign.hi} राशिफल पढ़ें →
      </Link>
    </div>
  );
}