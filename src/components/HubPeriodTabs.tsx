import { NavLink } from "react-router-dom";
import { useI18n } from "../i18n/context";

export function HubPeriodTabs() {
  const { messages, path } = useI18n();
  const tabs = [
    { to: path("/rashifal/aaj-ka-rashifal"), label: messages.nav.today },
    { to: path("/rashifal/kal-ka-rashifal"), label: messages.nav.tomorrow },
    { to: path("/rashifal/saptahik"), label: messages.nav.weekly },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-4 p-1 rounded-2xl bg-cosmos-card/50 border border-cosmos-line/80">
      {tabs.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          className={({ isActive }) =>
            `flex-1 min-w-[5rem] text-center px-3 py-2 rounded-xl text-sm font-medium transition-all ${
              isActive
                ? "bg-saffron text-cosmos shadow-md shadow-saffron/20"
                : "text-stone-300 hover:bg-white/5"
            }`
          }
        >
          {t.label}
        </NavLink>
      ))}
    </div>
  );
}