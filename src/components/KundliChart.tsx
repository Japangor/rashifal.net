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

  // Standard North Indian layout: house 1 is the top centre diamond, and houses run anticlockwise.
  const housePositions = [
    { x: 50, y: 25 }, { x: 26, y: 10 }, { x: 11, y: 24 }, { x: 26, y: 48 },
    { x: 11, y: 72 }, { x: 26, y: 88 }, { x: 50, y: 72 }, { x: 74, y: 88 },
    { x: 89, y: 72 }, { x: 74, y: 48 }, { x: 89, y: 24 }, { x: 74, y: 10 },
  ];
  const rows = (abbrs: string[]) => [0, 3, 6].map((n) => abbrs.slice(n, n + 3).join(" ")).filter(Boolean);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-saffron/30 bg-cosmos-card p-4">
        <svg viewBox="0 0 100 100" className="w-full max-w-md mx-auto" role="img" aria-label="North Indian kundli chart">
          <rect x="2" y="2" width="96" height="96" fill="none" stroke="#7cf7d455" strokeWidth="0.4" />
          <polygon points="50,2 2,50 50,98 98,50" fill="none" stroke="#7cf7d455" strokeWidth="0.4" />
          <path d="M2 2 98 98M98 2 2 98" fill="none" stroke="#7cf7d455" strokeWidth="0.4" />
          {housePositions.map((pos, h) => {
            const signId = chart.houses[h];
            const signName = messages.signs[signId].name;
            const grahas = byHouse.get(h) || [];
            return (
              <g key={h}>
                <text x={pos.x} y={pos.y} textAnchor="middle" fontSize="3.2" fill="#fbbf24" fontWeight="600">
                  {signName}
                </text>
                {rows(grahas.map((g) => g.abbr)).map((line, n) => (
                  <text key={n} x={pos.x} y={pos.y + 4 + n * 3.4} textAnchor="middle" fontSize="3" fill="#e7e5e4">
                    {line}
                  </text>
                ))}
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