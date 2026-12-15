import { Link } from "react-router-dom";
import { useI18n } from "../i18n/context";

/** Compact mobile home header — content-first like the native app. */
export function MobileHomeGreeting() {
  const { messages, path } = useI18n();
  const h = messages.home;
  return (
    <div className="md:hidden flex items-end justify-between gap-2">
      <div>
        <p className="text-[10px] uppercase tracking-widest text-saffron/90">{h.liveBadge ?? "आज अपडेट"}</p>
        <h1 className="text-xl font-bold text-white leading-tight">{h.quickToday}</h1>
      </div>
      <Link
        to={path("/rashifal/kal-ka-rashifal")}
        className="text-xs text-stone-400 border border-cosmos-line rounded-full px-3 py-1.5 touch-manipulation"
      >
        {messages.nav.tomorrow}
      </Link>
    </div>
  );
}