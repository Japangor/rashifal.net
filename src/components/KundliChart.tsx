import type { KundliResult } from "../lib/kundli/chart";
import { GRAHA_LABEL, type GrahaId } from "../lib/kundli/chart";
import { SIGNS } from "../lib/signs";
import { useI18n } from "../i18n/context";
import { usesHindiUi } from "../i18n/catalog";

const GRAHA_ORDER: GrahaId[] = ["lagna", "surya", "chandra", "mangal", "budh", "guru", "shukra", "shani", "rahu", "ketu"];

type Props = { chart: KundliResult };

export function KundliChart({ chart }: Props) {
  const { messages, locale } = useI18n();
  const useEn = !usesHindiUi(locale);

  const byHouse = new Map<number, { graha: GrahaId; abbr: string }[]>();
  for (let h = 0; h < 12; h++) byHouse.set(h, []);

  for (const p of chart.planets) {
    if (p.graha === "lagna") continue;
    const houseIdx =
      (p.signIndex - SIGNS.findIndex((s) => s.id === chart.lagna) + 12) % 12;
    const label = GRAHA_LABEL[p.graha];
    byHouse.get(houseIdx)!.push({ graha: p.graha, abbr: label.abbr });
  }

  const housePositions = [
    { x: 50, y: 8 },
    { x: 82, y: 22 },
    { x: 92, y: 50 },
    { x: 82, y: 78 },
    { x: 50, y: 92 },
    { x: 18, y: 78 },
    { x: 8, y: 50 },
    { x: 18, y: 22 },
    { x: 28, y: 36 },
    { x: 72, y: 36 },
    { x: 72, y: 64 },
    { x: 28, y: 64 },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-saffron/30 bg-cosmos-card p-4">
        <svg viewBox="0 0 100 100" className="w-full max-w-md mx-auto" role="img" aria-label="North Indian kundli chart">
          <polygon points="50,2 98,50 50,98 2,50" fill="none" stroke="#7cf7d455" strokeWidth="0.4" />
          <polygon points="50,2 2,50 50,98 98,50" fill="none" stroke="#7cf7d433" strokeWidth="0.3" />
          <line x1="2" y1="50" x2="98" y2="50" stroke="#ffffff15" strokeWidth="0.25" />
          <line x1="50" y1="2" x2="50" y2="98" stroke="#ffffff15" strokeWidth="0.25" />
          {housePositions.map((pos, h) => {
            const signId = chart.houses[h];
            const signName = messages.signs[signId].name;
            const grahas = byHouse.get(h) || [];
            return (
              <g key={h}>
                <text x={pos.x} y={pos.y} textAnchor="middle" fontSize="3.2" fill="#fbbf24" fontWeight="600">
                  {signName.slice(0, 4)}
                </text>
                <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="2.6" fill="#e7e5e4">
                  {grahas.map((g) => g.abbr).join(" ")}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="text-[10px] text-stone-500 text-center mt-2">
          {useEn ? "North Indian style · Lahiri ayanamsa" : "उत्तर भारतीय शैली · लाहिरी अयनांश"}
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs border border-cosmos-line rounded-xl">
          <thead>
            <tr className="bg-cosmos-card text-stone-400">
              <th className="p-2 text-left">{useEn ? "Graha" : "ग्रह"}</th>
              <th className="p-2 text-left">{useEn ? "Rashi" : "राशि"}</th>
              <th className="p-2 text-right">{useEn ? "° in sign" : "अंश"}</th>
            </tr>
          </thead>
          <tbody>
            {GRAHA_ORDER.map((g) => {
              const pl = chart.planets.find((p) => p.graha === g);
              if (!pl) return null;
              const lab = GRAHA_LABEL[g];
              return (
                <tr key={g} className="border-t border-cosmos-line/60">
                  <td className="p-2">{useEn ? lab.en : lab.hi}</td>
                  <td className="p-2">{messages.signs[pl.signId].name}</td>
                  <td className="p-2 text-right">{pl.degreeInSign.toFixed(2)}°</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}