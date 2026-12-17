import {
  SIGN_IDS,
  computePanchang,
  computeRashifalDaily,
  computeTransits,
} from "../lib/astro-core.mjs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(res, status, obj) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "public, max-age=300",
    ...CORS,
  });
  res.end(JSON.stringify(obj));
}

function parseDate(url) {
  const raw = url.searchParams.get("date");
  if (!raw) return new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
  return raw;
}

function parseLatLon(url) {
  const lat = Number(url.searchParams.get("lat") ?? "28.6139");
  const lon = Number(url.searchParams.get("lon") ?? "77.209");
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) return null;
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) return null;
  return { lat, lon };
}

export function handleApi(req, res, url) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, CORS);
    res.end();
    return true;
  }
  if (req.method !== "GET") return false;

  const path = url.pathname;

  if (path === "/api/v1/panchang") {
    const dateStr = parseDate(url);
    const ll = parseLatLon(url);
    if (!dateStr || !ll) {
      json(res, 400, { ok: false, error: "bad date or lat/lon" });
      return true;
    }
    try {
      json(res, 200, { ok: true, ...computePanchang(dateStr, ll.lat, ll.lon) });
    } catch (e) {
      json(res, 500, { ok: false, error: String(e) });
    }
    return true;
  }

  if (path === "/api/v1/transits") {
    const dateStr = parseDate(url);
    const ll = parseLatLon(url);
    if (!dateStr || !ll) {
      json(res, 400, { ok: false, error: "bad date or lat/lon" });
      return true;
    }
    try {
      json(res, 200, { ok: true, ...computeTransits(dateStr, ll.lat, ll.lon) });
    } catch (e) {
      json(res, 500, { ok: false, error: String(e) });
    }
    return true;
  }

  if (path === "/api/v1/rashifal/daily") {
    const dateStr = parseDate(url);
    const ll = parseLatLon(url);
    if (!dateStr || !ll) {
      json(res, 400, { ok: false, error: "bad date or lat/lon" });
      return true;
    }
    const signParam = url.searchParams.get("sign") ?? url.searchParams.get("signId");
    const rashi = url.searchParams.get("rashi");
    let signKey = signParam;
    if (!signKey && rashi !== null) {
      const idx = Number(rashi);
      if (Number.isInteger(idx) && idx >= 0 && idx <= 11) signKey = SIGN_IDS[idx];
    }
    if (!signKey || !SIGN_IDS.includes(signKey)) {
      json(res, 400, { ok: false, error: "sign or rashi (0-11) required" });
      return true;
    }
    try {
      json(res, 200, { ok: true, ...computeRashifalDaily(dateStr, signKey, ll.lat, ll.lon) });
    } catch (e) {
      json(res, 500, { ok: false, error: String(e) });
    }
    return true;
  }

  if (path === "/api/openapi.json") {
    json(res, 200, {
      openapi: "3.0.0",
      info: { title: "Rashifal.net API", version: "1.0.0" },
      paths: {
        "/api/v1/panchang": { get: { summary: "Tithi, nakshatra, yoga (Lahiri + JPL ephemeris)" } },
        "/api/v1/transits": { get: { summary: "Planet sidereal signs for date/location" } },
        "/api/v1/rashifal/daily": { get: { summary: "Daily rashifal facts for sign + gochar scores" } },
      },
    });
    return true;
  }

  return false;
}