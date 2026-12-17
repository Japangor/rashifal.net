/**
 * Production server: static SPA + protected cron refresh for cron-job.org.
 * Set CRON_SECRET in the host environment before exposing /api/cron/refresh.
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
const CRON_SECRET = process.env.CRON_SECRET || "";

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

let cronBusy = false;
/** @type {{ at: string; ok: boolean; files?: number } | null} */
let lastCron = null;

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "Cache-Control": "no-store", ...headers });
  res.end(body);
}

function resolveStatic(urlPath) {
  const raw = decodeURIComponent(urlPath.split("?")[0] || "/");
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

  const base = urlPath.endsWith("/") ? urlPath : `${urlPath}/`;
  const prerendered = path.join(STATIC, base, "index.html");
  if (fs.existsSync(prerendered)) {
    sendFile(res, prerendered, 0);
    return true;
  }

  const spa = path.join(STATIC, "index.html");
  if (fs.existsSync(spa)) {
    sendFile(res, spa, 0);
    return true;
  }

  send(res, 404, "Not found");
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

function cronAuthorized(req, url) {
  const key = url.searchParams.get("key") || req.headers["x-cron-key"];
  return CRON_SECRET && key === CRON_SECRET;
}

const server = http.createServer(async (req, res) => {
  const host = req.headers.host || "localhost";
  const url = new URL(req.url || "/", `http://${host}`);

  if (handleApi(req, res, url)) return;

  if (url.pathname === "/api/health" && req.method === "GET") {
    return send(
      res,
      200,
      JSON.stringify({
        ok: true,
        static: STATIC,
        api: ["/api/v1/panchang", "/api/v1/transits", "/api/v1/rashifal/daily", "/api/openapi.json"],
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
        cronConfigured: Boolean(CRON_SECRET),
      }),
      { "Content-Type": "application/json" }
    );
  }

  if (url.pathname === "/api/cron/refresh" && (req.method === "GET" || req.method === "POST")) {
    if (!cronAuthorized(req, url)) {
      return send(res, 401, JSON.stringify({ ok: false, error: "unauthorized" }), {
        "Content-Type": "application/json",
      });
    }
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
  if (req.method === "HEAD") {
    return send(res, 200, "");
  }

  tryStatic(url.pathname, res);
});

server.listen(PORT, () => {
  if (!CRON_SECRET) {
    console.warn("warning: CRON_SECRET is not set — /api/cron/refresh will reject all requests");
  }
  console.log(`rashifal server on :${PORT} serving ${STATIC}`);
});