const TITHIS = [
  "प्रतिपदा",
  "द्वितीया",
  "तृतीया",
  "चतुर्थी",
  "पंचमी",
  "षष्ठी",
  "सप्तमी",
  "अष्टमी",
  "नवमी",
  "दशमी",
  "एकादशी",
  "द्वादशी",
  "त्रयोदशी",
  "चतुर्दशी",
  "पूर्णिमा / अमावस्या",
];

const NAKSHATRA = [
  "अश्विनी",
  "भरणी",
  "कृत्तिका",
  "रोहिणी",
  "मृगशिरा",
  "आर्द्रा",
  "पुनर्वसु",
  "पुष्य",
  "आश्लेषा",
  "मघा",
  "पूर्वा फाल्गुनी",
  "उत्तरा फाल्गुनी",
  "हस्त",
  "चित्रा",
  "स्वाति",
  "विशाखा",
  "अनुराधा",
  "ज्येष्ठा",
  "मूल",
  "पूर्वाषाढ़ा",
  "उत्तराषाढ़ा",
  "श्रवण",
  "धनिष्ठा",
  "शतभिषा",
  "पूर्वा भाद्रपद",
  "उत्तरा भाद्रपद",
  "रेवती",
];

function daySeed(d: Date): number {
  const iso = d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  let h = 0;
  for (const c of iso) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

export type PanchangStrip = {
  weekdayHi: string;
  dateHi: string;
  tithiHi: string;
  nakshatraHi: string;
  note: string;
};

export function panchangForDate(d = new Date()): PanchangStrip {
  const weekdayHi = d.toLocaleDateString("hi-IN", { weekday: "long", timeZone: "Asia/Kolkata" });
  const dateHi = d.toLocaleDateString("hi-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const h = daySeed(d);
  return {
    weekdayHi,
    dateHi,
    tithiHi: `तिथि (सूचक): ${TITHIS[h % TITHIS.length]}`,
    nakshatraHi: `नक्षत्र (सूचक): ${NAKSHATRA[h % NAKSHATRA.length]}`,
    note: "चंद्र पंचांग सूचक — सटीक तिथि/मुहूर्त के लिए पंचांग या ज्योतिषी से पुष्टि करें।",
  };
}