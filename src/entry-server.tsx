/**
 * Server render for crawlers and first paint. Every URL gets its own HTML (title, description,
 * canonical, hreflang, lang) from the same components the browser renders, so Google no longer
 * sees one identical shell for all ~12k URLs. Built with `vite build --ssr` into dist-ssr/.
 */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import App from "./App";
import { localeFromPathname, preloadLocale } from "./i18n/context";

export { isKnownPath } from "./lib/knownPath";

export type RenderResult = {
  html: string;
  head: string;
  title: string;
  htmlAttributes: string;
};

export async function render(url: string): Promise<RenderResult> {
  await preloadLocale(localeFromPathname(new URL(url, "https://rashifal.net").pathname));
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
