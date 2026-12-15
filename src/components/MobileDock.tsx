import { NavLink } from "react-router-dom";
import { useI18n } from "../i18n/context";

export function MobileDock() {
  const { messages, path } = useI18n();

  const items = [
    { to: path("/rashifal/aaj-ka-rashifal"), label: messages.nav.today, icon: "☉" },
    { to: path("/kundli"), label: messages.nav.kundli || "Kundli", icon: "◈" },
    { to: path("/rashi-kaise-jane"), label: messages.nav.findRashi, icon: "अ" },
    { to: path("/"), label: messages.nav.home, icon: "⌂", end: true },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-cosmos-line/90 bg-cosmos/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
      aria-label="Quick tools"
    >
      <ul className="grid grid-cols-4">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center py-2.5 text-[10px] gap-0.5 transition-colors ${
                  isActive ? "text-saffron" : "text-stone-400"
                }`
              }
            >
              <span className="text-lg leading-none" aria-hidden>
                {item.icon}
              </span>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}