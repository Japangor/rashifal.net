import { existsSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const BASE = "https://rashifal.net";
const SIGNS = [
  "mesh", "vrishabh", "mithun", "kark", "singh", "kanya", "tula", "vrishchik", "dhanu", "makar", "kumbh", "meen",
];
const GUIDES = ["rashifal-kya-hai", "chandra-rashi-kaise-jane", "aaj-aur-kal-ka-rashifal", "kundli-lagna-chandra", "prem-rashifal"];

// Only locales with genuine copy are listed (src/i18n/indexable.json); the rest are noindex.
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const POLICY_CANDIDATES = [
  join(ROOT, "src", "i18n", "indexable.json"),
  join(ROOT, "dist", "i18n", "indexable.json"),
];
const policyPath = POLICY_CANDIDATES.find((p) => existsSync(p));
if (!policyPath) throw new Error("indexable.json missing; cron sitemap refresh cannot run");
const POLICY = JSON.parse(readFileSync(policyPath, "utf8"));
const LOCALES = POLICY.locales;
const HI_EN_ONLY = POLICY.hiEnOnly.map((r) => new RegExp(r));
const hasCopy = (locale, path) => locale === "hi" || locale === "en" || !HI_EN_ONLY.some((re) => re.test(path));

// Dated pages only for a short window: older or far-future dates are near-duplicates of the daily page.
const TOP = LOCALES.filter((l) => l === "hi" || l === "en");

function dateWindow(pastDays, futureDays) {
  const out = [];
  const t = new Date();
  for (let i = -futureDays; i <= pastDays; i++) {
    const d = new Date(t);
    d.setUTCDate(d.getUTCDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

const DINANK_PAST = Number(process.env.SITEMAP_DINANK_PAST || 2);
const DINANK_FUTURE = Number(process.env.SITEMAP_DINANK_FUTURE || 14);
const DINANK_DAYS = dateWindow(DINANK_PAST, DINANK_FUTURE);

const CORE = [
  "/",
  "/kundli",
  "/rashifal/aaj-ka-rashifal",
  "/rashifal/kal-ka-rashifal",
  "/rashifal/saptahik",
  "/rashi-kaise-jane",
  "/guide",
  "/apps",
  "/apps/rashifal",
  "/apps/aaj-ka-rashifal",
  "/privacy",
  ...GUIDES.map((g) => `/guide/${g}`),
  ...SIGNS.map((s) => `/rashifal/${s}`),
  ...SIGNS.flatMap((s) => [
    `/rashifal/${s}/kal`,
    `/rashifal/${s}/saptahik`,
    `/rashifal/${s}/prem`,
    `/rashifal/${s}/masik`,
    `/rashifal/${s}/kahani`,
  ]),
];

const TOP_EXTRA = SIGNS.flatMap((s) => DINANK_DAYS.map((d) => `/rashifal/${s}/dinank/${d}`));

function prefixLocale(locale, path) {
  if (locale === "hi") return path;
  if (path === "/") return `/${locale}/`;
  return `/${locale}${path}`;
}

const urls = [];
for (const loc of LOCALES) {
  for (const p of CORE) {
    if (hasCopy(loc, p)) urls.push(prefixLocale(loc, p));
  }
}
for (const loc of TOP) {
  for (const p of TOP_EXTRA) {
    urls.push(prefixLocale(loc, p));
  }
}

const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${BASE}${u === "/" ? "/" : u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.includes("/rashifal/") && u.split("/").filter(Boolean).length > 2 ? "daily" : "weekly"}</changefreq>
    <priority>${u === "/" || u === "/en/" ? "1.0" : u.includes("aaj-ka") ? "0.95" : "0.75"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const defaultSitemap = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "sitemap.xml");
const outPath = process.env.SITEMAP_OUT || defaultSitemap;
writeFileSync(outPath, xml);
console.log(`sitemap: ${urls.length} urls (${LOCALES.length} locales, ${DINANK_DAYS.length} dinank days)`);