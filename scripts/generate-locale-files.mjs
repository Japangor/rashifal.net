/**
 * Generates messages/*.json and horoscope/*.json for all catalog locales.
 * Run before build: node scripts/generate-locale-files.mjs
 */
import { readFileSync, writeFileSync, existsSync, copyFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const msgDir = join(root, "src/i18n/messages");
const horoDir = join(root, "src/i18n/horoscope");

const en = JSON.parse(readFileSync(join(msgDir, "en.json"), "utf8"));
const hi = JSON.parse(readFileSync(join(msgDir, "hi.json"), "utf8"));

const PACK_SOURCE = {
  en: "en",
  hi: "hi",
  as: "hi",
  bn: "hi",
  brx: "en",
  doi: "en",
  gu: "hi",
  kn: "hi",
  ks: "en",
  kok: "en",
  mai: "en",
  ml: "hi",
  mni: "en",
  mr: "hi",
  ne: "hi",
  or: "hi",
  pa: "hi",
  sa: "hi",
  sat: "en",
  sd: "en",
  ta: "hi",
  te: "hi",
  ur: "hi",
  bho: "hi",
  raj: "hi",
  awa: "hi",
  mag: "hi",
  hne: "hi",
  tul: "hi",
  lus: "en",
  kha: "en",
  gbm: "hi",
};

const HI_CLONE = new Set(["bho", "raj", "awa", "mag", "hne", "gbm", "sa"]);

const signNames = {
  bn: {
    mesh: "মেষ", vrishabh: "বৃষ", mithun: "মিথুন", kark: "কর্কট", singh: "সিংহ", kanya: "কন্যা",
    tula: "তুলা", vrishchik: "বৃশ্চিক", dhanu: "ধনু", makar: "মকর", kumbh: "কুম্ভ", meen: "মীন",
  },
  ta: {
    mesh: "மேஷம்", vrishabh: "ரிஷபம்", mithun: "மிதுனம்", kark: "கடகம்", singh: "சிம்மம்", kanya: "கன்னி",
    tula: "துலாம்", vrishchik: "விருச்சிகம்", dhanu: "தனுசு", makar: "மகரம்", kumbh: "கும்பம்", meen: "மீனம்",
  },
  te: {
    mesh: "మేషం", vrishabh: "వృషభం", mithun: "మిథునం", kark: "కర్కాటకం", singh: "సింహం", kanya: "కన్య",
    tula: "తులా", vrishchik: "వృశ్చికం", dhanu: "ధనుస్సు", makar: "మకరం", kumbh: "కుంభం", meen: "మీనం",
  },
  mr: {
    mesh: "मेष", vrishabh: "वृषभ", mithun: "मिथुन", kark: "कर्क", singh: "सिंह", kanya: "कन्या",
    tula: "तुळा", vrishchik: "वृश्चिक", dhanu: "धनु", makar: "मकर", kumbh: "कुंभ", meen: "मीन",
  },
  gu: {
    mesh: "મેષ", vrishabh: "વૃષભ", mithun: "મિથુન", kark: "કર્ક", singh: "સિંહ", kanya: "કન્યા",
    tula: "તુળા", vrishchik: "વૃશ્ચિક", dhanu: "ધનુ", makar: "મકર", kumbh: "કુંભ", meen: "મીન",
  },
  kn: {
    mesh: "ಮೇಷ", vrishabh: "ವೃಷಭ", mithun: "ಮಿಥುನ", kark: "ಕರ್ಕಾಟಕ", singh: "ಸಿಂಹ", kanya: "ಕನ್ಯಾ",
    tula: "ತುಲಾ", vrishchik: "ವೃಶ್ಚಿಕ", dhanu: "ಧನು", makar: "ಮಕರ", kumbh: "ಕುಂಭ", meen: "ಮೀನ",
  },
  ml: {
    mesh: "മേഷം", vrishabh: "വൃഷഭം", mithun: "മിഥുനം", kark: "കർക്കടകം", singh: "സിംഹം", kanya: "കന്യ",
    tula: "തുലാ", vrishchik: "വൃശ്ചികം", dhanu: "ധനു", makar: "മകരം", kumbh: "കുംഭം", meen: "മീനം",
  },
  pa: {
    mesh: "ਮੇਖ", vrishabh: "ਵ੍ਰਿਸ਼ਭ", mithun: "ਮਿਥੁਨ", kark: "ਕਰਕ", singh: "ਸਿੰਘ", kanya: "ਕੰਨਿਆ",
    tula: "ਤੁਲਾ", vrishchik: "ਵ੍ਰਿਸ਼ਚਿਕ", dhanu: "ਧਨੁ", makar: "ਮਕਰ", kumbh: "ਕੁੰਭ", meen: "ਮੀਨ",
  },
  or: {
    mesh: "ମେଷ", vrishabh: "ବୃଷ", mithun: "ମିଥୁନ", kark: "କର୍କଟ", singh: "ସିଂହ", kanya: "କନ୍ୟା",
    tula: "ତୁଳା", vrishchik: "ବୃଶ୍ଚିକ", dhanu: "ଧନୁ", makar: "ମକର", kumbh: "କୁମ୍ଭ", meen: "ମୀନ",
  },
  as: {
    mesh: "মেষ", vrishabh: "বৃষ", mithun: "মিথুন", kark: "কৰ্কট", singh: "সিংহ", kanya: "কন্যা",
    tula: "তুলা", vrishchik: "বৃশ্চিক", dhanu: "ধনু", makar: "মকৰ", kumbh: "কুম্ভ", meen: "মীন",
  },
  ur: {
    mesh: "حمل", vrishabh: "ثور", mithun: "جوزا", kark: "سرطان", singh: "اسد", kanya: "سنبلہ",
    tula: "میزان", vrishchik: "عقرب", dhanu: "قوس", makar: "جدی", kumbh: "دلو", meen: "حوت",
  },
  ne: {
    mesh: "मेष", vrishabh: "वृष", mithun: "मिथुन", kark: "कर्कट", singh: "सिंह", kanya: "कन्या",
    tula: "तुला", vrishchik: "वृश्चिक", dhanu: "धनु", makar: "मकर", kumbh: "कुम्भ", meen: "मीन",
  },
};

function deepMerge(base, patch) {
  if (!patch) return structuredClone(base);
  const out = structuredClone(base);
  for (const [k, v] of Object.entries(patch)) {
    if (v && typeof v === "object" && !Array.isArray(v) && out[k] && typeof out[k] === "object") {
      out[k] = deepMerge(out[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

function applySignNames(msg, code) {
  const names = signNames[code];
  if (!names) return msg;
  for (const [id, name] of Object.entries(names)) {
    if (msg.signs[id]) msg.signs[id].name = name;
  }
  return msg;
}

const NATIVE_LANG = {
  as: "অসমীয়া", bn: "বাংলা", brx: "बड़ो", doi: "डोगरी", gu: "ગુજરાતી", kn: "ಕನ್ನಡ", ks: "کٲشُر",
  kok: "कोंकणी", mai: "मैथिली", ml: "മലയാളം", mni: "মৈতৈলোন্", mr: "मराठी", ne: "नेपाली", or: "ଓଡ଼ିଆ",
  pa: "ਪੰਜਾਬੀ", sa: "संस्कृतम्", sat: "ᱥᱟᱱᱛᱟᱲᱤ", sd: "سنڌي", ta: "தமிழ்", te: "తెలుగు", ur: "اردو",
  bho: "भोजपुरी", raj: "राजस्थानी", awa: "अवधी", mag: "मगही", hne: "छत्तीसगढ़ी", tul: "ತುಳು",
  lus: "Mizo", kha: "খাশি", gbm: "गढ़वाली",
};

for (const code of Object.keys(PACK_SOURCE)) {
  const horoSrc = PACK_SOURCE[code];
  const horoOut = join(horoDir, `${code}.json`);
  const horoIn = join(horoDir, `${horoSrc}.json`);
  if (!existsSync(horoOut)) {
    copyFileSync(horoIn, horoOut);
  }

  const outPath = join(msgDir, `${code}.json`);
  if (existsSync(outPath) && !["en", "hi"].includes(code)) {
    continue;
  }
  if (["en", "hi"].includes(code)) continue;

  let msg;
  if (HI_CLONE.has(code)) {
    msg = structuredClone(hi);
    msg.lang.siteLanguage = NATIVE_LANG[code] ?? code;
  } else if (signNames[code]) {
    msg = structuredClone(en);
    msg.lang.siteLanguage = NATIVE_LANG[code] ?? code;
    applySignNames(msg, code);
    msg.home.h1 = msg.home.h1.replace("Today's horoscope", `${NATIVE_LANG[code]} — Today's horoscope`);
    msg.home.features[5].desc = msg.home.features[5].desc.replace(
      "English, Hindi",
      `${NATIVE_LANG[code]}, English, Hindi`
    );
  } else {
    msg = structuredClone(en);
    msg.lang.siteLanguage = NATIVE_LANG[code] ?? code;
  }

  writeFileSync(outPath, JSON.stringify(msg, null, 2) + "\n");
}

console.log(`locale files ready (${Object.keys(PACK_SOURCE).length} packs)`);