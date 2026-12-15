import { Navigate, Outlet, useParams } from "react-router-dom";
import { DEFAULT_LOCALE, isLocaleCode } from "../i18n/catalog";
import { I18nProvider } from "../i18n/context";

const RESERVED = new Set(["rashifal", "rashi-kaise-jane", "guide"]);

export function LocaleOutlet() {
  const { locale } = useParams<{ locale: string }>();
  if (!locale || RESERVED.has(locale)) {
    return <Navigate to="/" replace />;
  }
  if (!isLocaleCode(locale)) {
    return <Navigate to="/" replace />;
  }
  if (locale === DEFAULT_LOCALE) {
    return <Navigate to="/" replace />;
  }
  return (
    <I18nProvider>
      <Outlet />
    </I18nProvider>
  );
}

export function DefaultLocaleOutlet() {
  return (
    <I18nProvider>
      <Outlet />
    </I18nProvider>
  );
}