import { panchangForDate } from "../lib/panchangLite";

export function PanchangBar() {
  const p = panchangForDate();
  return (
    <div className="rounded-2xl border border-saffron/25 bg-gradient-to-r from-saffron/10 to-transparent px-4 py-3 text-sm">
      <p className="font-medium text-saffron">{p.weekdayHi} · {p.dateHi}</p>
      <p className="text-stone-300 text-xs mt-1">
        {p.tithiHi} · {p.nakshatraHi}
      </p>
      <p className="text-[10px] text-stone-500 mt-1">{p.note}</p>
    </div>
  );
}