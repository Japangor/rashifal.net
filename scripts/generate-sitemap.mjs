import { writeFileSync } from "fs";

const BASE = "https://rashifal.net";
const SIGNS = [
  "mesh",
  "vrishabh",
  "mithun",
  "kark",
  "singh",
  "kanya",
  "tula",
  "vrishchik",
  "dhanu",
  "makar",
  "kumbh",
  "meen",
];
const GUIDES = ["rashifal-kya-hai", "chandra-rashi-kaise-jane", "aaj-aur-kal-ka-rashifal", "prem-rashifal"];

const urls = [
  "/",
  "/rashifal/aaj-ka-rashifal",
  "/rashifal/kal-ka-rashifal",
  "/rashifal/saptahik",
  "/rashi-kaise-jane",
  "/guide",
  ...GUIDES.map((g) => `/guide/${g}`),
  ...SIGNS.map((s) => `/rashifal/${s}`),
  ...SIGNS.flatMap((s) => [`/rashifal/${s}/kal`, `/rashifal/${s}/saptahik`, `/rashifal/${s}/prem`, `/rashifal/${s}/masik`]),
];

const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${BASE}${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.includes("/rashifal/") && u.split("/").length > 3 ? "daily" : "weekly"}</changefreq>
    <priority>${u === "/" ? "1.0" : u.includes("aaj-ka") ? "0.95" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap: ${urls.length} urls`);