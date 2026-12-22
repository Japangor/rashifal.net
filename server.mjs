/**
 * Production server: static SPA + open cron refresh for cron-job.org / Easypanel.
 */
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execFile } from "child_process";
import { promisify } from "util";
import { handleApi } from "./server/api-handlers.mjs";

const execFileAsync = promisify(execFile);

const appRoot = path.dirname(fileURLToPath(import.meta.url));
const STATIC = process.env.STATIC_ROOT || path.join(appRoot, "dist");
const PORT = Number(process.env.PORT || 80);
const MIMES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

// ---- Server render (dist-ssr/entry-server.js from `vite build --ssr`) ----
// Every HTML URL gets its own title, description, canonical, lang and page body, instead of
// one identical SPA shell for all ~12k URLs (Search Console: "Duplicate, Google chose
// different canonical"). Falls back to the plain shell if the bundle is missing or throws.
const SSR_ENTRY = path.join(appRoot, "dist-ssr", "entry-server.js");
let ssrRender = null;
let isKnownPath = () => true;
if (fs.existsSync(SSR_ENTRY)) {
  try {
    ({ render: ssrRender, isKnownPath } = await import(SSR_ENTRY));
  } catch (e) {
    console.error("ssr: bundle failed to load:", e instanceof Error ? e.message : e);
  }
}
const SSR_TTL_MS = 10 * 60 * 1000;
const SSR_MAX = 3000;
const ssrCache = new Map();
let shellHtml = null;

function shell() {
  if (shellHtml === null) {
    const f = path.join(STATIC, "index.html");
    shellHtml = fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "";
  }
  return shellHtml;
}

async function renderPage(urlPath) {
  const key = urlPath;
  const hit = ssrCache.get(key);
  if (hit && Date.now() - hit.at < SSR_TTL_MS) return hit.html;
  const base = shell();
  if (!ssrRender || !base) return null;
  const r = await ssrRender(urlPath);
  let html = base;
  if (r.htmlAttributes) html = html.replace(/<html[^>]*>/i, `<html ${r.htmlAttributes}>`);
  if (r.title) html = html.replace(/<title>[\s\S]*?<\/title>/i, r.title);
  if (/<meta[^>]+name="description"/i.test(r.head)) html = html.replace(/<meta\s+name="description"[^>]*>\s*/i, "");
  html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "");
  if (/name="robots"/i.test(r.head)) html = html.replace(/<meta\s+name="robots"[^>]*>\s*/i, "");
  html = html.replace("</head>", `${r.head}\n</head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${r.html}</div>`);
  if (ssrCache.size >= SSR_MAX) ssrCache.delete(ssrCache.keys().next().value);
  ssrCache.set(key, { at: Date.now(), html });
  return html;
}

let cronBusy = false;
/** @type {{ at: string; ok: boolean; files?: number } | null} */
let lastCron = null;

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "Cache-Control": "no-store", ...headers });
  res.end(body);
}

function resolveStatic(urlPath) {
  let raw;
  try {
    raw = decodeURIComponent(urlPath.split("?")[0] || "/");
  } catch {
    return null;
  }
  const rel = raw === "/" ? "/index.html" : raw;
  const resolved = path.normalize(path.join(STATIC, rel));
  if (!resolved.startsWith(STATIC)) return null;
  return resolved;
}

function sendFile(res, filePath, cacheSec) {
  const ext = path.extname(filePath).toLowerCase();
  const type = MIMES[ext] || "application/octet-stream";
  const cache =
    cacheSec > 0 ? { "Cache-Control": `public, max-age=${cacheSec}` } : { "Cache-Control": "no-cache" };
  const data = fs.readFileSync(filePath);
  send(res, 200, data, { "Content-Type": type, ...cache });
}

function tryStatic(urlPath, res) {
  let filePath = resolveStatic(urlPath);
  if (!filePath) {
    send(res, 400, "Bad path");
    return true;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    let cache = 0;
    if (urlPath.startsWith("/assets/")) cache = 31536000;
    else if (urlPath === "/sitemap.xml") cache = 3600;
    else if (urlPath === "/robots.txt" || urlPath === "/ads.txt") cache = 86400;
    else if (urlPath.startsWith("/astro/daily/")) cache = 3600;
    else if (urlPath.startsWith("/astro/")) cache = 300;
    sendFile(res, filePath, cache);
    return true;
  }

  // Only real pages fall back to the app shell. Missing files and made-up addresses are 404.
  const spa = path.join(STATIC, "index.html");
  if (!path.extname(urlPath) && !/^\/(api|astro)\//.test(urlPath) && isKnownPath(urlPath) && fs.existsSync(spa)) {
    sendFile(res, spa, 0);
    return true;
  }

  send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
  return true;
}

async function runCronRefresh() {
  const astroDaily = path.join(STATIC, "astro", "daily");
  const astroDir = path.join(STATIC, "astro");
  const sitemap = path.join(STATIC, "sitemap.xml");
  fs.mkdirSync(astroDaily, { recursive: true });

  const env = {
    ...process.env,
    ASTRO_DAILY_ROOT: astroDaily,
    ASTRO_MANIFEST_PATH: path.join(astroDir, "manifest.json"),
    SITEMAP_OUT: sitemap,
    FUTURE_DAYS: process.env.FUTURE_DAYS || "90",
    PAST_DAYS: process.env.PAST_DAYS || "21",
    DINANK_FUTURE: process.env.DINANK_FUTURE || process.env.FUTURE_DAYS || "90",
    DINANK_PAST: process.env.DINANK_PAST || "14",
  };

  const { stdout: astroOut } = await execFileAsync("node", ["scripts/generate-daily-astro.mjs"], {
    cwd: appRoot,
    env,
    timeout: 180000,
    maxBuffer: 2 * 1024 * 1024,
  });
  const { stdout: mapOut } = await execFileAsync("node", ["scripts/generate-sitemap.mjs"], {
    cwd: appRoot,
    env,
    timeout: 120000,
    maxBuffer: 8 * 1024 * 1024,
  });

  const filesMatch = astroOut.match(/daily-astro: (\d+) JSON/);
  const files = filesMatch ? Number(filesMatch[1]) : undefined;
  const urlsMatch = mapOut.match(/sitemap: (\d+) urls/);
  const urls = urlsMatch ? Number(urlsMatch[1]) : undefined;

  lastCron = { at: new Date().toISOString(), ok: true, files, urls };
  fs.writeFileSync(path.join(astroDir, "cron-status.json"), JSON.stringify(lastCron, null, 2) + "\n");
  return lastCron;
}

const server = http.createServer(async (req, res) => {
  /* handleApi may await Ollama */
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "localhost")
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase();
  if (host === "www.rashifal.net") {
    const proto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0].trim() || "https";
    res.writeHead(301, { Location: `${proto}://rashifal.net${req.url || "/"}` });
    return res.end();
  }
  const url = new URL(req.url || "/", `http://${host}`);

  if (await handleApi(req, res, url)) return;

  if (url.pathname === "/api/health" && req.method === "GET") {
    return send(
      res,
      200,
      JSON.stringify({
        ok: true,
        static: STATIC,
        api: [
          "/api/v1/panchang",
          "/api/v1/transits",
          "/api/v1/rashifal/daily",
          "/api/v1/ai/chat",
          "/api/v1/ai/rashifal",
          "/api/v1/ai/health",
          "/api/openapi.json",
        ],
        ephemeris: "astronomy-engine+lahiri",
      }),
      { "Content-Type": "application/json" }
    );
  }

  if (url.pathname === "/api/cron/status" && req.method === "GET") {
    const statusPath = path.join(STATIC, "astro", "cron-status.json");
    let persisted = null;
    if (fs.existsSync(statusPath)) {
      try {
        persisted = JSON.parse(fs.readFileSync(statusPath, "utf8"));
      } catch {
        persisted = null;
      }
    }
    return send(
      res,
      200,
      JSON.stringify({
        ok: true,
        last: lastCron || persisted,
        busy: cronBusy,
      }),
      { "Content-Type": "application/json" }
    );
  }

  if (url.pathname === "/api/cron/refresh" && (req.method === "GET" || req.method === "POST")) {
    if (cronBusy) {
      return send(res, 429, JSON.stringify({ ok: false, error: "refresh already running" }), {
        "Content-Type": "application/json",
      });
    }
    cronBusy = true;
    try {
      const result = await runCronRefresh();
      return send(
        res,
        200,
        JSON.stringify({
          ok: true,
          message: "Daily rashi, kahani, kundli hub pages data and sitemap refreshed",
          ...result,
          sitemap: "/sitemap.xml",
          manifest: "/astro/manifest.json",
        }),
        { "Content-Type": "application/json" }
      );
    } catch (e) {
      const err = e instanceof Error ? e.message : String(e);
      return send(res, 500, JSON.stringify({ ok: false, error: err }), {
        "Content-Type": "application/json",
      });
    } finally {
      cronBusy = false;
    }
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, "Method not allowed");
  }

  // Hindi is the default locale and lives at "/": /hi/x is the same page as /x.
  if (url.pathname === "/hi" || url.pathname.startsWith("/hi/")) {
    const to = url.pathname.slice(3) || "/";
    return send(res, 301, "", { Location: to + url.search });
  }

  const ext = path.extname(url.pathname);
  if (!ext && !url.pathname.startsWith("/api/") && !url.pathname.startsWith("/astro/")) {
    try {
      const known = isKnownPath(url.pathname);
      // All made-up addresses share one cached page per language, so they cannot fill the cache.
      const lang = url.pathname.match(/^\/([a-z]{2,3})(?=\/|$)/)?.[1];
      const missing = lang && isKnownPath(`/${lang}`) && lang !== "apps" ? `/${lang}/not-found` : "/not-found";
      const html = await renderPage(known ? url.pathname : missing);
      if (html) {
        return send(res, known ? 200 : 404, html, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
      }
    } catch (e) {
      console.error("ssr:", url.pathname, e instanceof Error ? e.message : e);
    }
  }

  tryStatic(url.pathname, res);
});

server.listen(PORT, () => {
  console.log(`rashifal server on :${PORT} serving ${STATIC}`);
});