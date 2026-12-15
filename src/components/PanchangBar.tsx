import { panchangForDate } from "../lib/panchangLite";
import { useI18n } from "../i18n/context";

export function PanchangBar() {
  const { messages, meta } = useI18n();
  const p = panchangForDate(messages, meta.intl);
  return (
    <div className="rounded-2xl border border-saffron/25 bg-gradient-to-r from-saffron/10 via-jyoti/5 to-transparent px-4 py-3 text-sm shadow-inner shadow-saffron/5">
      <p className="font-medium text-saffron">
        {p.weekday} · {p.dateLine}
      </p>
      <p className="text-stone-300 text-xs mt-1">
        {p.tithiLine} · {p.nakshatraLine}
      </p>
      <p className="text-[10px] text-stone-500 mt-1">{p.note}</p>
    </div>
  );
}