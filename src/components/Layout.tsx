import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { MobileDock } from "./MobileDock";
import { MobileOpenAppBar } from "./MobileOpenAppBar";
import { Starfield } from "./Starfield";
import { Helmet } from "react-helmet-async";
import { useI18n } from "../i18n/context";
import { DEFAULT_LOCALE, indexableLocalesFor, isLocaleCode } from "../i18n/catalog";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { AdRail } from "./ads/AdRail";
import { AdNetworkScripts } from "./ads/AdNetworkScripts";

export function Layout() {
  const { messages, meta, path, locale } = useI18n();
  const { pathname } = useLocation();
  // Path without the locale prefix, for hreflang alternates.
  const first = pathname.split("/")[1];
  const barePath = isLocaleCode(first) ? pathname.slice(first.length + 1) || "/" : pathname;
  const hrefFor = (code: string) =>
    code === DEFAULT_LOCALE ? `https://rashifal.net${barePath}` : `https://rashifal.net/${code}${barePath === "/" ? "" : barePath}`;
  const alternates = indexableLocalesFor(barePath);
  const indexable = alternates.includes(locale);

  const NAV = [
    { to: path("/"), label: messages.nav.home },
    { to: path("/rashifal/aaj-ka-rashifal"), label: messages.nav.today },
    { to: path("/rashifal/kal-ka-rashifal"), label: messages.nav.tomorrow },
    { to: path("/rashifal/saptahik"), label: messages.nav.weekly },
    { to: path("/tools"), label: messages.nav.tools || "Tools" },
    { to: path("/ai-jyotish"), label: messages.nav.aiJyotish || "AI" },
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
        <meta name="robots" content={indexable ? "index, follow, max-image-preview:large" : "noindex, follow"} />
        {indexable &&
          alternates.map((code) => (
            <link key={code} rel="alternate" hrefLang={code} href={hrefFor(code)} />
          ))}
        {indexable && <link rel="alternate" hrefLang="x-default" href={hrefFor(DEFAULT_LOCALE)} />}
      </Helmet>
      <header className="sticky top-0 z-40 border-b border-cosmos-line/80 bg-cosmos/95 backdrop-blur-xl md:bg-cosmos/90">
        <div className="mx-auto max-w-5xl px-4 py-2.5 md:py-3 flex items-center justify-between gap-3">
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
      </header>
      <MobileOpenAppBar />
      <AdRail />
      <AdNetworkScripts />
      <main className="relative z-10 mx-auto max-w-5xl px-4 py-4 md:py-6 min-h-[70vh] pb-28 md:pb-6">
        <Outlet />
      </main>
      <MobileDock />
      <footer className="hidden md:block border-t border-cosmos-line/60 mt-8 py-8 text-center text-xs text-stone-400 px-4">
        <p>{messages.footer}</p>
        <p className="mt-2">
          <a href="https://gjam.in/" rel="noopener" className="text-stone-500 hover:text-stone-300">GJAM Technologies</a>
          {" · "}
          <a href="https://x.com/japangor" rel="noopener me" className="text-stone-500 hover:text-stone-300">X</a>
          {" · "}
          <a href="https://www.linkedin.com/company/gjam" rel="noopener me" className="text-stone-500 hover:text-stone-300">LinkedIn</a>
        </p>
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