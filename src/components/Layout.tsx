import { Link, NavLink, Outlet } from "react-router-dom";
import { MobileDock } from "./MobileDock";
import { Starfield } from "./Starfield";
import { Helmet } from "react-helmet-async";
import { useI18n } from "../i18n/context";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { AdRail } from "./ads/AdRail";
import { AdNetworkScripts } from "./ads/AdNetworkScripts";

export function Layout() {
  const { messages, meta, path } = useI18n();

  const NAV = [
    { to: path("/"), label: messages.nav.home },
    { to: path("/rashifal/aaj-ka-rashifal"), label: messages.nav.today },
    { to: path("/rashifal/kal-ka-rashifal"), label: messages.nav.tomorrow },
    { to: path("/rashifal/saptahik"), label: messages.nav.weekly },
    { to: path("/kundli"), label: messages.nav.kundli || "Kundli" },
    { to: path("/rashi-kaise-jane"), label: messages.nav.findRashi },
    { to: path("/guide"), label: messages.nav.guides },
    { to: path("/apps"), label: messages.nav.apps ?? "Apps" },
  ];

  return (
    <>
      <Starfield />
      <Helmet>
        <html lang={meta.intl} dir={meta.dir} />
        <meta name="theme-color" content="#1a1033" />
      </Helmet>
      <header className="sticky top-0 z-40 border-b border-cosmos-line/80 bg-cosmos/90 backdrop-blur-lg">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-3">
          <Link to={path("/")} className="flex items-center gap-2 shrink-0">
            <span className="text-2xl" aria-hidden>
              ☉
            </span>
            <span className="font-semibold text-lg">
              Rashifal<span className="text-saffron">.net</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <nav className="hidden md:flex flex-wrap gap-1 text-sm">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === path("/")}
                  className={({ isActive }) =>
                    `px-2.5 py-1.5 rounded-lg transition-colors ${
                      isActive
                        ? "text-saffron bg-saffron/10"
                        : "text-stone-300 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>
            <LanguageSwitcher />
          </div>
        </div>
        <nav className="md:hidden flex gap-1 overflow-x-auto px-3 pb-2 text-xs scrollbar-thin">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="shrink-0 px-2.5 py-1 rounded-full border border-cosmos-line text-stone-300"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <AdRail />
      <AdNetworkScripts />
      <main className="relative z-10 mx-auto max-w-5xl px-4 py-6 min-h-[70vh] pb-24 md:pb-6">
        <Outlet />
      </main>
      <MobileDock />
      <footer className="border-t border-cosmos-line/60 mt-8 py-8 text-center text-xs text-stone-400 px-4">
        <p>{messages.footer}</p>
        <p className="mt-2">
          <Link to={path("/apps")} className="text-stone-500 hover:text-stone-300">
            {messages.nav.apps ?? "Apps"}
          </Link>
          {" · "}
          <Link to={path("/privacy")} className="text-stone-500 hover:text-stone-300">
            Privacy
          </Link>
          {" · "}© {new Date().getFullYear()} rashifal.net
        </p>
      </footer>
    </>
  );
}