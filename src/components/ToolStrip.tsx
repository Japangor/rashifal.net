import { Link } from "react-router-dom";
import { useI18n } from "../i18n/context";

const TOOLS = [
  { key: "kundli", icon: "◈", accent: "from-violet-500/30 to-indigo-600/20" },
  { key: "today", icon: "☉", accent: "from-amber-500/35 to-orange-600/20" },
  { key: "name", icon: "अ", accent: "from-teal-500/30 to-emerald-600/20" },
] as const;

export function ToolStrip() {
  const { messages, path } = useI18n();
  const nav = messages.nav;

  const hrefs = {
    kundli: path("/kundli"),
    today: path("/rashifal/aaj-ka-rashifal"),
    name: path("/rashi-kaise-jane"),
  };

  const labels = {
    kundli: nav.kundli || "Kundli",
    today: nav.today,
    name: nav.findRashi,
  };

  const hints = {
    kundli: messages.home.toolKundliHint ?? "",
    today: messages.home.toolTodayHint ?? "",
    name: messages.home.toolNameHint ?? "",
  };

  return (
    <div className="grid sm:grid-cols-3 gap-3">
      {TOOLS.map((t) => (
        <Link
          key={t.key}
          to={hrefs[t.key]}
          className={`group relative overflow-hidden rounded-2xl border border-cosmos-line bg-gradient-to-br ${t.accent} bg-cosmos-card/70 p-4 transition-all duration-200 hover:border-saffron/60 hover:shadow-lg hover:shadow-saffron/10 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron`}
        >
          <span
            className="text-2xl transition-transform duration-200 group-hover:scale-110 inline-block"
            aria-hidden
          >
            {t.icon}
          </span>
          <p className="font-semibold text-white mt-2">{labels[t.key]}</p>
          <p className="text-xs text-stone-400 mt-1 leading-relaxed">{hints[t.key]}</p>
          <span className="text-[11px] text-saffron mt-3 inline-flex items-center gap-1 font-medium">
            {messages.home.toolOpen ?? "Open"}
            <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
              →
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}