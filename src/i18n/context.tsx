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

function effectiveLocaleFromPath(pathLocale: string | undefined): LocaleCode {
  if (pathLocale && isLocaleCode(pathLocale) && pathLocale !== DEFAULT_LOCALE) return pathLocale;
  return DEFAULT_LOCALE;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const { locale: pathLocale } = useParams<{ locale?: string }>();
  const locale = effectiveLocaleFromPath(pathLocale);
  const meta = localeMeta(locale)!;
  const [messages, setMessages] = useState<AppMessages | null>(null);
  const [horoscope, setHoroscope] = useState<HoroscopePack | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    loadLocaleBundles(locale).then(({ messages: m, horoscope: h }) => {
      if (cancelled) return;
      setMessages(m);
      setHoroscope(h);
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