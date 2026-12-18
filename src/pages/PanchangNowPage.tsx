import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { useI18n } from "../i18n/context";
import { INDIAN_CITIES } from "../lib/kundli/cities";
import { fetchPanchang, fetchTransits } from "../lib/ai/api";
import { SIGNS } from "../lib/signs";
import { usesHindiUi } from "../i18n/catalog";

export function PanchangNowPage() {
  const { locale, canonicalBase } = useI18n();
  const hi = usesHindiUi(locale);
  const [cityId, setCityId] = useState("delhi");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [panchang, setPanchang] = useState<Record<string, unknown> | null>(null);
  const [transits, setTransits] = useState<Record<string, unknown> | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    const place = INDIAN_CITIES.find((c) => c.id === cityId);
    if (!place) return;
    setErr("");
    Promise.all([fetchPanchang(date, place.lat, place.lon), fetchTransits(date, place.lat, place.lon)])
      .then(([p, t]) => {
        setPanchang(p);
        setTransits(t);
      })
      .catch((e) => setErr(String(e)));
  }, [cityId, date]);

  const title = hi ? "पंचांग और गोचर | Rashifal.net" : "Panchang & transits | Rashifal.net";

  const planetSigns = (transits?.planetSigns ?? transits?.planetSignEn) as Record<string, number> | undefined;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <link rel="canonical" href={`${canonicalBase}/panchang`} />
      </Helmet>
      <h1 className="text-2xl font-bold mb-2">{hi ? "पंचांग अभी" : "Panchang now"}</h1>
      <p className="text-sm text-stone-400 mb-6">
        {hi ? "लाहिरी + JPL ephemeris — VedAstro “Now” पंचांग जैसा सारांश।" : "Lahiri + JPL ephemeris — VedAstro-style live summary."}
      </p>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm"
        />
        <select
          value={cityId}
          onChange={(e) => setCityId(e.target.value)}
          className="rounded-xl bg-cosmos border border-cosmos-line px-3 py-2 text-sm min-w-[160px]"
        >
          {INDIAN_CITIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {err ? <p className="text-rose-400 text-sm">{err}</p> : null}

      {panchang && (
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="rounded-2xl border border-cosmos-line bg-cosmos-card p-5 space-y-2">
            <h2 className="font-semibold text-saffron">{hi ? "पंचांग" : "Panchang"}</h2>
            <p className="text-sm">
              {hi ? "तिथि" : "Tithi"}: <strong>{hi ? String(panchang.tithiHi) : String(panchang.tithiEn)}</strong>
            </p>
            <p className="text-sm">
              {hi ? "नक्षत्र" : "Nakshatra"}:{" "}
              <strong>{hi ? String(panchang.nakshatraHi) : String(panchang.nakshatraEn)}</strong>
            </p>
            <p className="text-sm">
              Yoga: <strong>{String(panchang.yogaEn)}</strong> · Karana: <strong>{String(panchang.karanaEn)}</strong>
            </p>
            <p className="text-xs text-stone-500">Paksha: {String(panchang.paksha)}</p>
          </div>
          <div className="rounded-2xl border border-cosmos-line bg-cosmos-card p-5">
            <h2 className="font-semibold text-saffron mb-3">{hi ? "ग्रह राशि" : "Planet signs"}</h2>
            <ul className="text-sm space-y-1.5">
              {planetSigns &&
                Object.entries(planetSigns).map(([planet, idx]) => (
                  <li key={planet} className="flex justify-between border-b border-cosmos-line/50 pb-1">
                    <span>{planet}</span>
                    <span className="text-stone-300">
                      {hi ? SIGNS[idx as number]?.hi : SIGNS[idx as number]?.en}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}