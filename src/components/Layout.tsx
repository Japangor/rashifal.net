import { Link, Outlet } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const NAV = [
  { to: "/", label: "होम" },
  { to: "/rashifal/aaj-ka-rashifal", label: "आज का राशिफल" },
  { to: "/rashifal/kal-ka-rashifal", label: "कल का राशिफल" },
  { to: "/rashifal/saptahik", label: "साप्ताहिक" },
  { to: "/rashi-kaise-jane", label: "राशि जानें" },
  { to: "/guide", label: "ज्योतिष गाइड" },
];

export function Layout() {
  return (
    <>
      <Helmet>
        <html lang="hi" />
        <meta name="theme-color" content="#1a1033" />
      </Helmet>
      <header className="sticky top-0 z-40 border-b border-cosmos-line/80 bg-cosmos/90 backdrop-blur-lg">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl" aria-hidden>
              ☉
            </span>
            <span className="font-semibold text-lg">
              Rashifal<span className="text-saffron">.net</span>
            </span>
          </Link>
          <nav className="hidden md:flex flex-wrap gap-1 text-sm">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="px-2.5 py-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-white/5"
              >
                {n.label}
              </Link>
            ))}
          </nav>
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
      <main className="mx-auto max-w-5xl px-4 py-6 min-h-[70vh]">
        <Outlet />
      </main>
      <footer className="border-t border-cosmos-line/60 mt-8 py-8 text-center text-xs text-stone-400 px-4">
        <p>राशिफल सामान्य जानकारी हेतु है — चंद्र राशि के अनुसार पढ़ें। व्यक्तिगत कुंडली के लिए ज्योतिषी से सलाह लें।</p>
        <p className="mt-2">© {new Date().getFullYear()} rashifal.net</p>
      </footer>
    </>
  );
}