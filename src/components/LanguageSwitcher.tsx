import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LOCALES, DEFAULT_LOCALE, type LocaleCode } from "../i18n/catalog";
import { useI18n } from "../i18n/context";

function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return "/";
  const maybe = parts[0];
  if (LOCALES.some((l) => l.code === maybe && maybe !== DEFAULT_LOCALE)) {
    const rest = "/" + parts.slice(1).join("/");
    return rest === "/" ? "/" : rest.replace(/\/$/, "") || "/";
  }
  return pathname === "" ? "/" : pathname;
}

export function LanguageSwitcher() {
  const { locale } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const basePath = useMemo(() => stripLocalePrefix(location.pathname), [location.pathname]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return LOCALES;
    return LOCALES.filter(
      (l) =>
        l.code.includes(needle) ||
        l.englishName.toLowerCase().includes(needle) ||
        l.nativeName.includes(q.trim())
    );
  }, [q]);

  function go(code: LocaleCode) {
    setOpen(false);
    const target =
      code === DEFAULT_LOCALE
        ? basePath
        : basePath === "/"
          ? `/${code}`
          : `/${code}${basePath}`;
    navigate(target);
  }

  const current = LOCALES.find((l) => l.code === locale);

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="text-xs px-2.5 py-1.5 rounded-lg border border-cosmos-line text-stone-300 hover:border-saffron/40 max-w-[7rem] truncate"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        {current?.nativeName ?? locale}
      </button>
      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-50 cursor-default"
            aria-label="Close language menu"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-full mt-1 z-50 w-56 max-h-72 overflow-hidden rounded-xl border border-cosmos-line bg-cosmos shadow-xl flex flex-col">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search language…"
              className="m-2 rounded-lg bg-cosmos-card border border-cosmos-line px-2 py-1.5 text-xs"
            />
            <ul className="overflow-y-auto text-xs" role="listbox">
              {filtered.map((l) => (
                <li key={l.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={l.code === locale}
                    className={`w-full text-left px-3 py-2 hover:bg-white/5 ${
                      l.code === locale ? "text-saffron" : "text-stone-200"
                    }`}
                    onClick={() => go(l.code)}
                  >
                    <span className="font-medium">{l.nativeName}</span>
                    <span className="text-stone-500 ml-1">({l.englishName})</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}