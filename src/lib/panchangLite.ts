import type { AppMessages } from "../i18n/types";

const TITHIS_HI = [
  "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
  "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पूर्णिमा / अमावस्या",
];

const TITHIS_EN = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima / Amavasya",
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

function daySeed(d: Date): number {
  const iso = d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  let h = 0;
  for (const c of iso) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

export type PanchangStrip = {
  weekday: string;
  dateLine: string;
  tithiLine: string;
  nakshatraLine: string;
  note: string;
};

export function panchangForDate(messages: AppMessages, intl: string, d = new Date()): PanchangStrip {
  const useEn = intl.startsWith("en");
  const tithis = useEn ? TITHIS_EN : TITHIS_HI;
  const nakshatras = useEn ? NAKSHATRA_EN : NAKSHATRA_HI;

  const weekday = d.toLocaleDateString(intl, { weekday: "long", timeZone: "Asia/Kolkata" });
  const dateLine = d.toLocaleDateString(intl, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const h = daySeed(d);
  return {
    weekday,
    dateLine,
    tithiLine: `${messages.panchang.tithiPrefix}: ${tithis[h % tithis.length]}`,
    nakshatraLine: `${messages.panchang.nakshatraPrefix}: ${nakshatras[h % nakshatras.length]}`,
    note: messages.panchang.note,
  };
}