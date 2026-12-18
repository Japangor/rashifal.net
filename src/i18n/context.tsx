import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useParams } from "react-router-dom";
import {
  DEFAULT_LOCALE,
  type LocaleCode,
  type LocaleMeta,
  isLocaleCode,
  localeMeta,
} from "./catalog";
import type { AppMessages, HoroscopePack } from "./types";

type I18nContextValue = {
  locale: LocaleCode;
  meta: LocaleMeta;
  messages: AppMessages;
  horoscope: HoroscopePack;
  ready: boolean;
  path: (p: string) => string;
  canonicalBase: string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const messageLoaders = import.meta.glob<{ default: AppMessages }>("./messages/*.json");
const horoscopeLoaders = import.meta.glob<{ default: HoroscopePack }>("./horoscope/*.json");

async function loadLocaleBundles(locale: LocaleCode): Promise<{ messages: AppMessages; horoscope: HoroscopePack }> {
  const meta = localeMeta(locale)!;
  const msgKey = `./messages/${locale}.json`;
  const horoKey = `./horoscope/${meta.horoscopePack}.json`;
  const loadMsg = messageLoaders[msgKey] ?? messageLoaders[`./messages/${DEFAULT_LOCALE}.json`];
  const loadHoro = horoscopeLoaders[horoKey] ?? horoscopeLoaders[`./horoscope/en.json`];
  const [m, h] = await Promise.all([loadMsg(), loadHoro()]);
  return { messages: m.default, horoscope: h.default };
}

type LocaleBundles = { messages: AppMessages; horoscope: HoroscopePack };
const bundleCache = new Map<LocaleCode, LocaleBundles>();

/** Load a locale once and keep it, so a server render (or a later visit) has it synchronously. */
export async function preloadLocale(locale: LocaleCode): Promise<void> {
  if (bundleCache.has(locale)) return;
  bundleCache.set(locale, await loadLocaleBundles(locale));
}

export function localeFromPathname(pathname: string): LocaleCode {
  return effectiveLocaleFromPath(pathname.split("/")[1]);
}

function effectiveLocaleFromPath(pathLocale: string | undefined): LocaleCode {
  if (pathLocale && isLocaleCode(pathLocale) && pathLocale !== DEFAULT_LOCALE) return pathLocale;
  return DEFAULT_LOCALE;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const { locale: pathLocale } = useParams<{ locale?: string }>();
  const locale = effectiveLocaleFromPath(pathLocale);
  const meta = localeMeta(locale)!;
  const cached = bundleCache.get(locale);
  const [messages, setMessages] = useState<AppMessages | null>(cached?.messages ?? null);
  const [horoscope, setHoroscope] = useState<HoroscopePack | null>(cached?.horoscope ?? null);
  const [ready, setReady] = useState(Boolean(cached));

  useEffect(() => {
    let cancelled = false;
    const hit = bundleCache.get(locale);
    if (hit) {
      setMessages(hit.messages);
      setHoroscope(hit.horoscope);
      setReady(true);
      return;
    }
    setReady(false);
    loadLocaleBundles(locale).then((b) => {
      if (cancelled) return;
      bundleCache.set(locale, b);
      setMessages(b.messages);
      setHoroscope(b.horoscope);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const path = useCallback(
    (p: string) => {
      const normalized = p.startsWith("/") ? p : `/${p}`;
      if (locale === DEFAULT_LOCALE) return normalized === "/" ? "/" : normalized;
      return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
    },
    [locale]
  );

  const canonicalBase = useMemo(() => {
    if (locale === DEFAULT_LOCALE) return "https://rashifal.net";
    return `https://rashifal.net/${locale}`;
  }, [locale]);

  const value = useMemo((): I18nContextValue | null => {
    if (!messages || !horoscope) return null;
    return { locale, meta, messages, horoscope, ready, path, canonicalBase };
  }, [locale, meta, messages, horoscope, ready, path, canonicalBase]);

  if (!value) {
    return <div className="min-h-[40vh] flex items-center justify-center text-stone-500 text-sm">Loading…</div>;
  }

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n outside I18nProvider");
  return ctx;
}

/** Hindi stays at `/`; other locales use `/:locale/...` */
export function useIsLocaleRoute(): boolean {
  const { locale } = useParams();
  return Boolean(locale && isLocaleCode(locale) && locale !== DEFAULT_LOCALE);
}