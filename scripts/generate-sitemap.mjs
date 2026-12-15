import { writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const BASE = "https://rashifal.net";
const SIGNS = [
  "mesh", "vrishabh", "mithun", "kark", "singh", "kanya", "tula", "vrishchik", "dhanu", "makar", "kumbh", "meen",
];
const GUIDES = ["rashifal-kya-hai", "chandra-rashi-kaise-jane", "aaj-aur-kal-ka-rashifal", "kundli-lagna-chandra", "prem-rashifal"];

const LOCALES = [
  "hi", "en", "as", "bn", "brx", "doi", "gu", "kn", "ks", "kok", "mai", "ml", "mni", "mr", "ne", "or", "pa", "sa",
  "sat", "sd", "ta", "te", "ur", "bho", "raj", "awa", "mag", "hne", "tul", "lus", "kha", "gbm",
];

const TOP = ["hi", "en", "bn", "te", "ta", "mr", "gu", "pa"];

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

const DINANK_PAST = Number(process.env.DINANK_PAST || 14);
const DINANK_FUTURE = Number(process.env.DINANK_FUTURE || process.env.FUTURE_DAYS || 90);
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
    urls.push(prefixLocale(loc, p));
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