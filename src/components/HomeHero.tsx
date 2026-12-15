import { Link } from "react-router-dom";
import { GooglePlayButton } from "./GooglePlayButton";
import { useI18n } from "../i18n/context";

export function HomeHero() {
  const { messages, path, meta } = useI18n();
  const h = messages.home;

  const istNow = new Date().toLocaleString(meta.intl, {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="relative overflow-hidden rounded-3xl border border-cosmos-line/90 bg-gradient-to-br from-cosmos-card via-cosmos-card/80 to-indigo-950/40 px-4 py-5 md:px-8 md:py-8 text-center">
      <div className="absolute -top-24 -right-16 h-48 w-48 rounded-full bg-saffron/15 blur-3xl animate-pulse-soft" />
      <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-jyoti-soft/20 blur-3xl animate-pulse-soft [animation-delay:1.5s]" />

      <div className="relative space-y-3">
        <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-wider text-stone-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {h.liveBadge ?? "आज अपडेट"} · IST {istNow}
        </p>
        <h1 className="text-2xl md:text-4xl font-bold text-white tracking-tight">{h.h1}</h1>
        <p className="text-stone-300 text-sm max-w-xl mx-auto leading-relaxed">{h.intro}</p>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <Link
            to={path("/rashifal/aaj-ka-rashifal")}
            className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-full bg-saffron text-cosmos font-semibold shadow-lg shadow-saffron/20 hover:brightness-110 transition-all touch-manipulation"
          >
            {h.quickToday}
          </Link>
          <Link
            to={path("/kundli")}
            className="hidden sm:inline-flex px-5 py-2.5 rounded-full border border-jyoti/40 bg-jyoti/10 text-stone-100 font-medium hover:border-jyoti/70 transition-all"
          >
            {h.heroKundli ?? messages.nav.kundli}
          </Link>
          <GooglePlayButton compact className="!py-2 hidden sm:inline-flex" label="Play" />
        </div>
      </div>
    </div>
  );
}