/**
 * Server render for crawlers and first paint. Every URL gets its own HTML (title, description,
 * canonical, hreflang, lang) from the same components the browser renders, so Google no longer
 * sees one identical shell for all ~12k URLs. Built with `vite build --ssr` into dist-ssr/.
 */
import { existsSync, readFileSync } from "fs";
import { join } from "path";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import App from "./App";
import { localeFromPathname, preloadLocale } from "./i18n/context";
import { primeDailyContent, todayIso, type DailyAstroContent } from "./lib/dailyContent";
import type { LocaleCode } from "./i18n/catalog";
import type { SignId } from "./lib/signs";

export { isKnownPath } from "./lib/knownPath";

export type RenderResult = {
  html: string;
  head: string;
  title: string;
  htmlAttributes: string;
};

function dailyFileLocale(locale: LocaleCode): string {
  if (locale === "hi") return "hi";
  if (["bn", "te", "ta", "mr", "gu", "pa"].includes(locale)) return locale;
  return "en";
}

/** Kahani and dinank pages fetch story JSON in the browser; crawlers only see the SSR HTML. */
function preloadDailyStory(pathname: string): void {
  const parts = pathname.split("/").filter(Boolean);
  let locale = localeFromPathname(pathname);
  let i = 0;
  if (parts[0] && parts[0] === locale && locale !== "hi") i = 1;
  if (parts[i] !== "rashifal" || !parts[i + 1]) return;
  const signId = parts[i + 1] as SignId;
  let date = "";
  if (parts[i + 2] === "kahani") date = todayIso();
  else if (parts[i + 2] === "dinank" && /^\d{4}-\d{2}-\d{2}$/.test(parts[i + 3] || "")) date = parts[i + 3];
  else return;

  const root = process.env.STATIC_ROOT || join(process.cwd(), "dist");
  const loc = dailyFileLocale(locale);
  const candidates = [
    join(root, "astro", "daily", date, loc, `${signId}.json`),
    join(root, "astro", "daily", date, "en", `${signId}.json`),
  ];
  const file = candidates.find((p) => existsSync(p));
  if (!file) return;
  try {
    const data = JSON.parse(readFileSync(file, "utf8")) as DailyAstroContent;
    primeDailyContent(date, locale, signId, data);
  } catch {
    // Leave the page without story text if the daily file is unreadable.
  }
}

export async function render(url: string): Promise<RenderResult> {
  const pathname = new URL(url, "https://rashifal.net").pathname;
  await preloadLocale(localeFromPathname(pathname));
  preloadDailyStory(pathname);
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );
  const h = helmetContext.helmet;
  return {
    html,
    title: h?.title.toString() ?? "",
    head: h ? [h.meta.toString(), h.link.toString(), h.script.toString()].join("") : "",
    htmlAttributes: h?.htmlAttributes.toString() ?? "",
  };
}
