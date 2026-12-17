import {
  SIGN_IDS,
  computePanchang,
  computeRashifalDaily,
  computeTransits,
} from "../lib/astro-core.mjs";
import { readJsonBody } from "./http-body.mjs";
import { ollamaChat, ollamaConfig, ollamaTags, systemPrompt } from "./ollama.mjs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(res, status, obj, cacheSec = 300) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": cacheSec > 0 ? `public, max-age=${cacheSec}` : "no-store",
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

export async function handleApi(req, res, url) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, CORS);
    res.end();
    return true;
  }

  const path = url.pathname;

  if (path === "/api/v1/ai/health" && req.method === "GET") {
    const cfg = ollamaConfig();
    try {
      const tags = await ollamaTags();
      json(res, 200, { ok: true, ollama: true, baseUrl: cfg.baseUrl, model: cfg.model, tags }, 60);
    } catch (e) {
      json(res, 200, { ok: false, ollama: false, baseUrl: cfg.baseUrl, model: cfg.model, error: String(e) }, 30);
    }
    return true;
  }

  if (path === "/api/v1/ai/chat" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const messages = Array.isArray(body.messages) ? body.messages : [];
      if (!messages.length) {
        json(res, 400, { ok: false, error: "messages required" }, 0);
        return true;
      }
      const lang = body.lang === "hi" ? "hi" : "en";
      const persona = body.persona || "guru";
      const chartBlock = typeof body.chartContext === "string" ? body.chartContext : "";
      const sys = systemPrompt(persona, lang, chartBlock);
      const out = await ollamaChat([{ role: "system", content: sys }, ...messages]);
      json(res, 200, { ok: true, reply: out, model: ollamaConfig().model }, 0);
    } catch (e) {
      json(res, 502, { ok: false, error: String(e) }, 0);
    }
    return true;
  }

  if (path === "/api/v1/ai/rashifal" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const signId = body.signId || body.sign;
      const dateStr = body.date || new Date().toISOString().slice(0, 10);
      const lat = Number(body.lat ?? 28.6139);
      const lon = Number(body.lon ?? 77.209);
      const lang = body.lang === "hi" ? "hi" : "en";
      if (!signId || !SIGN_IDS.includes(signId)) {
        json(res, 400, { ok: false, error: "signId required" }, 0);
        return true;
      }
      const facts = computeRashifalDaily(dateStr, signId, lat, lon);
      const chartBlock = JSON.stringify(facts, null, 0);
      const prompt =
        lang === "hi"
          ? `इन वैज्ञानिक गोचर तथ्यों के आधार पर ${signId} राशि के लिए आज का व्यक्तिगत राशिफल लिखें: प्रेम, करियर, स्वास्थ्य, धन — प्रत्येक २-३ वाक्य। अंत में एक छोटा उपाय।`
          : `Write today's personalized rashifal for sign ${signId} using these transit facts. Cover love, career, health, money (2–3 sentences each) and one short remedy.`;
      const out = await ollamaChat([
        { role: "system", content: systemPrompt("guru", lang, chartBlock) },
        { role: "user", content: prompt },
      ]);
      json(res, 200, { ok: true, reply: out, facts, model: ollamaConfig().model }, 0);
    } catch (e) {
      json(res, 502, { ok: false, error: String(e) }, 0);
    }
    return true;
  }

  if (req.method !== "GET") return false;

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
      info: { title: "Rashifal.net API", version: "1.1.0" },
      paths: {
        "/api/v1/panchang": { get: { summary: "Tithi, nakshatra, yoga" } },
        "/api/v1/transits": { get: { summary: "Planet sidereal signs" } },
        "/api/v1/rashifal/daily": { get: { summary: "Daily rashifal facts" } },
        "/api/v1/ai/chat": { post: { summary: "Ollama-backed jyotish chat" } },
        "/api/v1/ai/rashifal": { post: { summary: "LLM narrative from transit facts" } },
        "/api/v1/ai/health": { get: { summary: "Ollama reachability" } },
      },
    });
    return true;
  }

  return false;
}