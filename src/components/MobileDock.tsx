import { NavLink } from "react-router-dom";
import { useI18n } from "../i18n/context";

export function MobileDock() {
  const { messages, path } = useI18n();

  const items = [
    { to: path("/"), label: messages.nav.home, short: localeShort(messages.nav.home), icon: "⌂", end: true },
    {
      to: path("/rashifal/aaj-ka-rashifal"),
      label: messages.nav.today,
      short: localeShort(messages.nav.today),
      icon: "☉",
    },
    { to: path("/kundli"), label: messages.nav.kundli || "Kundli", short: "◈", icon: "◈" },
    {
      to: path("/rashifal/saptahik"),
      label: messages.nav.weekly,
      short: localeShort(messages.nav.weekly),
      icon: "☽",
    },
    { to: path("/apps/aaj-ka-rashifal"), label: messages.nav.apps ?? "App", short: "▶", icon: "▶" },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-50 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pointer-events-none"
      aria-label="Main"
    >
      <ul className="pointer-events-auto mx-auto max-w-md grid grid-cols-5 gap-0.5 rounded-2xl border border-cosmos-line/80 bg-cosmos/92 backdrop-blur-xl shadow-2xl shadow-black/50 p-1">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center rounded-xl py-2 px-0.5 min-h-[52px] transition-all touch-manipulation ${
                  isActive
                    ? "bg-saffron/20 text-saffron shadow-inner shadow-saffron/10"
                    : "text-stone-400 active:bg-white/5"
                }`
              }
            >
              <span className="text-[1.35rem] leading-none" aria-hidden>
                {item.icon}
              </span>
              <span className="text-[9px] font-medium mt-1 leading-tight text-center max-w-[4.2rem] truncate">
                {item.short}
              </span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Shorter dock labels on small screens. */
function localeShort(label: string) {
  const map: Record<string, string> = {
    "आज का राशिफल": "आज",
    "कल का राशिफल": "कल",
    साप्ताहिक: "साप्ताह",
    "राशि जानें": "राशि",
    ऐप: "ऐप",
    Today: "Today",
    Tomorrow: "Tmrw",
    Weekly: "Week",
    "Find your sign": "Sign",
    Apps: "App",
    Home: "Home",
    Kundli: "Kundli",
  };
  return map[label] ?? (label.length > 8 ? `${label.slice(0, 7)}…` : label);
}