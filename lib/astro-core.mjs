/**
 * Shared Vedic astronomy for server API + daily JSON generation.
 * Uses astronomy-engine (JPL-based) + Lahiri ayanamsa — same stack as src/lib/kundli/chart.ts.
 */
import * as Astronomy from "astronomy-engine";

export const SIGN_IDS = [
  "mesh", "vrishabh", "mithun", "kark", "singh", "kanya", "tula", "vrishchik", "dhanu", "makar", "kumbh", "meen",
];

export const SIGN_EN = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
];

export const SIGN_HI = [
  "मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुम्भ", "मीन",
];

const TITHIS_HI = [
  "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
  "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पूर्णिमा", "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी",
  "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "अमावस्या",
];

const TITHIS_EN = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima", "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami", "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Amavasya",
];

const NAKSHATRA_HI = [
  "अश्विनी", "भरणी", "कृत्तिका", "रोहिणी", "मृगशिरा", "आर्द्रा", "पुनर्वसु", "पुष्य", "आश्लेषा", "मघा",
  "पूर्वा फाल्गुनी", "उत्तरा फाल्गुनी", "हस्त", "चित्रा", "स्वाति", "विशाखा", "अनुराधा", "ज्येष्ठा", "मूल",
  "पूर्वाषाढ़ा", "उत्तराषाढ़ा", "श्रवण", "धनिष्ठा", "शतभिषा", "पूर्वा भाद्रपद", "उत्तरा भाद्रपद", "रेवती",
];

const NAKSHATRA_EN = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha",
  "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula",
  "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
];

const YOGA_NAMES = [
  "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda",
  "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyana", "Parigha", "Shiva",
  "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti",
];

const KARANA_NAMES = [
  "Bava", "Balava", "Kaulava", "Taitila", "Garija", "Vanija", "Vishti", "Shakuni", "Chatushpada", "Naga", "Kimstughna",
];

const BODY_KEYS = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"];

const BODY_MAP = [
  ["Sun", Astronomy.Body.Sun],
  ["Moon", Astronomy.Body.Moon],
  ["Mars", Astronomy.Body.Mars],
  ["Mercury", Astronomy.Body.Mercury],
  ["Jupiter", Astronomy.Body.Jupiter],
  ["Venus", Astronomy.Body.Venus],
  ["Saturn", Astronomy.Body.Saturn],
];

export function lahiriAyanamsaDeg(date) {
  const y =
    date.getUTCFullYear() +
    (date.getUTCMonth() + (date.getUTCDate() - 1 + date.getUTCHours() / 24) / 12) / 12;
  const t = (y - 2000) / 100;
  // 23.857° at J2000, growing with precession by about 1.397° a century. Keep in step with src/lib/kundli/lahiri.ts.
  const arcsec = 85885.5 + 5029.0966 * t + 1.112 * t * t;
  return (arcsec / 3600) % 360;
}

export function siderealLongitude(tropicalDeg, ayanamsa) {
  let s = tropicalDeg - ayanamsa;
  while (s < 0) s += 360;
  while (s >= 360) s -= 360;
  return s;
}

function eclipticLongitude(body, time) {
  const vec = Astronomy.GeoVector(body, time, true);
  const ecl = Astronomy.Ecliptic(vec);
  return ecl.elon;
}

function signIndex(lon) {
  return Math.floor(lon / 30) % 12;
}

function houseFromRashi(rashiIndex, planetSign) {
  return ((planetSign - rashiIndex + 12) % 12) + 1;
}

/** Noon IST on calendar date (YYYY-MM-DD) as UTC Date for astronomy-engine. */
export function istReferenceTime(dateStr, hourLocal = 6) {
  return new Date(`${dateStr}T${String(hourLocal).padStart(2, "0")}:00:00+05:30`);
}

export function siderealLongitudes(date, lat = 28.6139, lon = 77.209) {
  const time = Astronomy.MakeTime(date);
  const ayan = lahiriAyanamsaDeg(date);
  const out = {};
  for (const [name, body] of BODY_MAP) {
    const trop = eclipticLongitude(body, time);
    out[name] = siderealLongitude(trop, ayan);
  }
  return { longitudes: out, ayanamsa: ayan, lat, lon, instant: date.toISOString() };
}

export function computePanchang(dateStr, lat = 28.6139, lon = 77.209) {
  const when = istReferenceTime(dateStr);
  const { longitudes, ayanamsa } = siderealLongitudes(when, lat, lon);
  const sun = longitudes.Sun;
  const moon = longitudes.Moon;
  let diff = moon - sun;
  while (diff < 0) diff += 360;
  const tithiIdx = Math.min(29, Math.floor(diff / 12));
  const padaSpan = 360 / 27;
  const nakIdx = Math.min(26, Math.floor(moon / padaSpan));
  const yogaIdx = Math.floor(((sun + moon) % 360) / (360 / 27)) % 27;
  // 60 half-tithis a month: one Kimstughna, then Bava..Vishti eight times, then Shakuni, Chatushpada, Naga.
  const half = Math.min(59, Math.floor(diff / 6));
  const karanaIdx = half === 0 ? 10 : half >= 57 ? half - 50 : (half - 1) % 7;

  const paksha = tithiIdx < 15 ? "Shukla" : "Krishna";
  return {
    date: dateStr,
    lat,
    lon,
    ayanamsa,
    tithiIndex: tithiIdx,
    tithiEn: TITHIS_EN[tithiIdx],
    tithiHi: TITHIS_HI[tithiIdx],
    paksha,
    nakshatraIndex: nakIdx,
    nakshatraEn: NAKSHATRA_EN[nakIdx],
    nakshatraHi: NAKSHATRA_HI[nakIdx],
    yogaEn: YOGA_NAMES[yogaIdx],
    karanaEn: KARANA_NAMES[karanaIdx % KARANA_NAMES.length],
    moonSignIndex: signIndex(moon),
    sunSignIndex: signIndex(sun),
  };
}

export function computeTransits(dateStr, lat = 28.6139, lon = 77.209) {
  const when = istReferenceTime(dateStr);
  const { longitudes } = siderealLongitudes(when, lat, lon);
  const signs = {};
  for (const k of BODY_KEYS) {
    signs[k] = signIndex(longitudes[k]);
  }
  return {
    date: dateStr,
    lat,
    lon,
    planetSigns: signs,
    planetSignEn: Object.fromEntries(
      Object.entries(signs).map(([p, i]) => [p, SIGN_EN[i]])
    ),
    panchang: computePanchang(dateStr, lat, lon),
  };
}

function scoreFromHouse(house, seed, good, bad) {
  let s = good.has(house) ? 4 : bad.has(house) ? 2 : 3;
  s += (seed % 3) - 1;
  return Math.max(1, Math.min(5, s));
}

function hashSeed(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function computeRashifalDaily(dateStr, signIdOrIndex, lat = 28.6139, lon = 77.209) {
  const signIndex =
    typeof signIdOrIndex === "number"
      ? signIdOrIndex
      : SIGN_IDS.indexOf(signIdOrIndex);
  if (signIndex < 0 || signIndex > 11) throw new Error("invalid sign");

  const tr = computeTransits(dateStr, lat, lon);
  const houses = {};
  for (const [planet, sIdx] of Object.entries(tr.planetSigns)) {
    houses[planet] = houseFromRashi(signIndex, sIdx);
  }
  const moonH = houses.Moon;
  const moonSign = tr.planetSigns.Moon;
  const h = hashSeed(`${signIndex}|daily|${dateStr}`);
  const moonGood = new Set([1, 3, 6, 7, 10, 11]);
  const moonBad = new Set([4, 8, 12]);

  const scores = {
    health: 55 + scoreFromHouse(moonH, h, moonGood, moonBad) * 8,
    wealth: 50 + scoreFromHouse(houses.Jupiter, h >> 3, moonGood, moonBad) * 7,
    family: 52 + scoreFromHouse(moonH, h >> 5, moonGood, moonBad) * 7,
    love: 48 + scoreFromHouse(houses.Venus, h >> 7, moonGood, moonBad) * 9,
    career: 54 + scoreFromHouse(houses.Saturn, h >> 9, moonGood, moonBad) * 7,
    marriage: 50 + scoreFromHouse(houses.Venus, h >> 11, moonGood, moonBad) * 8,
  };

  const p = tr.panchang;
  return {
    signId: SIGN_IDS[signIndex],
    signIndex,
    date: dateStr,
    period: "daily",
    source: "rashifal.net",
    ephemeris: "astronomy-engine+lahiri",
    lat,
    lon,
    moonHouse: moonH,
    planetHouses: houses,
    planetSigns: tr.planetSigns,
    transitNoteEn: `Moon transits your ${moonH}${ordinalEn(moonH)} house in ${SIGN_EN[moonSign]} — sidereal gochar from ${SIGN_EN[signIndex]} rashi.`,
    transitNoteHi: `चंद्रमा ${SIGN_HI[moonSign]} राशि में आपके ${moonH}वें भाव से गोचर कर रहे हैं (${SIGN_HI[signIndex]} राशि से)।`,
    panchang: p,
    scores,
  };
}

function ordinalEn(n) {
  if (n === 1) return "st";
  if (n === 2) return "nd";
  if (n === 3) return "rd";
  return "th";
}