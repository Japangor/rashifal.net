/**
 * Generates per-day, per-locale, per-sign SEO JSON (kahani + prediction lead).
 * Run on build and via GitHub Actions cron (daily).
 */
import { mkdirSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { MYTHOLOGY, TOP_LOCALES } from "./mythology-data.mjs";
import { computeRashifalDaily } from "../lib/astro-core.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const outRoot =
  process.env.ASTRO_DAILY_ROOT || join(root, "..", "public", "astro", "daily");
const manifestPath =
  process.env.ASTRO_MANIFEST_PATH || join(root, "..", "public", "astro", "manifest.json");

const SIGNS = [
  "mesh", "vrishabh", "mithun", "kark", "singh", "kanya", "tula", "vrishchik", "dhanu", "makar", "kumbh", "meen",
];

const SIGN_HI = {
  mesh: "मेष", vrishabh: "वृषभ", mithun: "मिथुन", kark: "कर्क", singh: "सिंह", kanya: "कन्या",
  tula: "तुला", vrishchik: "वृश्चिक", dhanu: "धनु", makar: "मकर", kumbh: "कुम्भ", meen: "मीन",
};
const SIGN_EN = {
  mesh: "Aries", vrishabh: "Taurus", mithun: "Gemini", kark: "Cancer", singh: "Leo", kanya: "Virgo",
  tula: "Libra", vrishchik: "Scorpio", dhanu: "Sagittarius", makar: "Capricorn", kumbh: "Aquarius", meen: "Pisces",
};

function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function addDays(base, n) {
  const d = new Date(base);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const PAST = Number(process.env.PAST_DAYS || 21);
const FUTURE = Number(process.env.FUTURE_DAYS || 90);
const today = new Date();
const dates = [];
for (let i = -PAST; i <= FUTURE; i++) dates.push(addDays(today, i));

let files = 0;
for (const date of dates) {
  for (const locale of TOP_LOCALES) {
    for (const signId of SIGNS) {
      const lang = locale === "hi" || ["bho", "raj", "awa", "mag", "hne", "gbm", "sa"].includes(locale) ? "hi" : "en";
      const pool = MYTHOLOGY[signId]?.[lang] || MYTHOLOGY[signId]?.en || MYTHOLOGY.mesh.en;
      const pick = pool[hash(`${date}|${signId}|${locale}`) % pool.length];
      const signLabel = lang === "hi" ? SIGN_HI[signId] : SIGN_EN[signId];
      const astro = computeRashifalDaily(date, signId);
      const payload = {
        date,
        signId,
        locale,
        kahaniTitle: pick.title,
        kahaniBody: pick.body,
        predictionLead:
          lang === "hi"
            ? `${date} — ${astro.transitNoteHi} ${pick.title} से प्रेरणा। गोचर astronomy-engine (Lahiri) से; व्यक्तिगत कुंडली सबसे सटीक।`
            : `${date} — ${astro.transitNoteEn} Myth: ${pick.title}. Transits via astronomy-engine (Lahiri); full kundli is most precise.`,
        metaTitle:
          lang === "hi"
            ? `${signLabel} राशिफल ${date} | कथा और भविष्यफल | Rashifal.net`
            : `${signLabel} horoscope ${date} | Story & forecast | Rashifal.net`,
        astro: {
          moonHouse: astro.moonHouse,
          planetHouses: astro.planetHouses,
          panchang: {
            tithiHi: astro.panchang.tithiHi,
            tithiEn: astro.panchang.tithiEn,
            nakshatraHi: astro.panchang.nakshatraHi,
            nakshatraEn: astro.panchang.nakshatraEn,
            yogaEn: astro.panchang.yogaEn,
            karanaEn: astro.panchang.karanaEn,
          },
        },
      };
      const dir = join(outRoot, date, locale);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, `${signId}.json`), JSON.stringify(payload, null, 0) + "\n");
      files++;
    }
  }
}

const manifest = { generatedAt: new Date().toISOString(), dates, locales: TOP_LOCALES, signs: SIGNS, files };
mkdirSync(dirname(manifestPath), { recursive: true });
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`daily-astro: ${files} JSON files (${dates.length} days × ${TOP_LOCALES.length} locales × ${SIGNS.length} signs)`);