import { writeFileSync } from "fs";

const BASE = "https://rashifal.net";
const SIGNS = [
  "mesh", "vrishabh", "mithun", "kark", "singh", "kanya", "tula", "vrishchik", "dhanu", "makar", "kumbh", "meen",
];
const GUIDES = ["rashifal-kya-hai", "chandra-rashi-kaise-jane", "aaj-aur-kal-ka-rashifal", "prem-rashifal"];

const LOCALES = [
  "hi", "en", "as", "bn", "brx", "doi", "gu", "kn", "ks", "kok", "mai", "ml", "mni", "mr", "ne", "or", "pa", "sa",
  "sat", "sd", "ta", "te", "ur", "bho", "raj", "awa", "mag", "hne", "tul", "lus", "kha", "gbm",
];

const CORE = [
  "/",
  "/rashifal/aaj-ka-rashifal",
  "/rashifal/kal-ka-rashifal",
  "/rashifal/saptahik",
  "/rashi-kaise-jane",
  "/guide",
  "/privacy",
  ...GUIDES.map((g) => `/guide/${g}`),
  ...SIGNS.map((s) => `/rashifal/${s}`),
  ...SIGNS.flatMap((s) => [`/rashifal/${s}/kal`, `/rashifal/${s}/saptahik`, `/rashifal/${s}/prem`, `/rashifal/${s}/masik`]),
];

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

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap: ${urls.length} urls (${LOCALES.length} locales)`);