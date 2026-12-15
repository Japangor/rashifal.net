import type { HoroscopePeriod, SignId } from "./signs";
import { signById } from "./signs";

export type CategoryScores = {
  health: number;
  wealth: number;
  family: number;
  love: number;
  career: number;
  marriage: number;
};

export type HoroscopeReading = {
  titleHi: string;
  dateLabel: string;
  summary: string;
  body: string;
  upay: string;
  luckyNumber: number;
  luckyColorHi: string;
  scores: CategoryScores;
};

const COLORS = ["लाल", "पीला", "हरा", "नीला", "सफ़ेद", "गुलाबी", "क्रीम", "नारंगी", "बैंगनी"];
const OPENERS = [
  "आज का दिन संतुलन बनाए रखने के लिए उपयोगी है।",
  "ग्रहों की चाल आज थोड़ा तेज़ महसूस हो सकती है — धैर्य रखें।",
  "नए अवसर दरवाज़ा खटखटा सकते हैं, लेकिन सोच-समझकर कदम बढ़ाएं।",
  "आत्मविश्वास मज़बूत रहेगा; छोटी जिम्मेदारियाँ सहज लगेंगी।",
];
const BODY_BITS = [
  "कार्यक्षेत्र में सहकर्मियों से सहयोग मिल सकता है। लंबित काम आगे बढ़ सकते हैं।",
  "परिवार में बातचीत से मतभेद दूर होंगे। किसी वरिष्ठ की सलाह काम आ सकती है।",
  "खर्चों पर नियंत्रण रखें; अनावश्यक खरीदारी टालें। छोटी बचत का मनोबल बढ़ेगा।",
  "प्रेम संबंधों में मधुरता बनी रहेगी। एक ईमानदार बातचीत रिश्ते को मज़बूत करेगी।",
  "स्वास्थ्य ठीक रहेगा, पर थकान महसूस हो तो आराम न लें। हल्का व्यायाम लाभकारी है।",
  "विवाहित जीवन में सहयोगात्मक माहौल रहेगा; साथ में समय बिताना शुभ रहेगा।",
];
const UPAY = [
  "सुबह स्नान के पानी में थोड़ा हल्दी मिलाकर स्नान करें; मानसिक शांति मिलती है।",
  "घर के मुख्य द्वार पर दीपक जलाएं; सकारात्मक ऊर्जा बनी रहती है।",
  "मंगलवार/गुरुवार को लाल/पीले वस्त्र दान करने की परंपरा शुभ मानी जाती है।",
  "गाय को रोटी खिलाने या पक्षियों को दाना डालने से मन हल्का होता है।",
  "शाम को 5 मिनट ध्यान या ओम का जाप करें।",
];

function hash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick<T>(arr: T[], seed: number, i: number): T {
  return arr[(seed + i * 97) % arr.length];
}

function formatDateHi(d: Date): string {
  return d.toLocaleDateString("hi-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function dateForPeriod(period: HoroscopePeriod, base = new Date()): Date {
  const d = new Date(base);
  if (period === "tomorrow") d.setDate(d.getDate() + 1);
  if (period === "weekly") d.setDate(d.getDate() + 3);
  if (period === "monthly") d.setDate(15);
  return d;
}

const PERIOD_LABEL: Record<HoroscopePeriod, string> = {
  daily: "आज का राशिफल",
  tomorrow: "कल का राशिफल",
  weekly: "साप्ताहिक राशिफल",
  monthly: "मासिक राशिफल",
  love: "प्रेम राशिफल",
};

export function generateReading(
  signId: SignId,
  period: HoroscopePeriod,
  refDate = new Date()
): HoroscopeReading {
  const sign = signById(signId)!;
  const d = dateForPeriod(period, refDate);
  const key = `${signId}|${period}|${d.toISOString().slice(0, 10)}`;
  const h = hash(key);

  const loveTwist =
    period === "love"
      ? " रिश्तों में खुलकर बात करने का समय है; अंदर की बात कह दें।"
      : "";

  const opener = pick(OPENERS, h, 0);
  const b1 = pick(BODY_BITS, h, 1);
  const b2 = pick(BODY_BITS, h, 2);
  const b3 = pick(BODY_BITS, h, 3);

  const summary = `${sign.hi} राशि — ${opener}${loveTwist}`;
  const body = [b1, b2, b3].join(" ");

  const scores: CategoryScores = {
    health: 55 + (h % 45),
    wealth: 50 + ((h >> 3) % 48),
    family: 52 + ((h >> 5) % 46),
    love: period === "love" ? 70 + (h % 28) : 48 + ((h >> 7) % 50),
    career: 54 + ((h >> 9) % 44),
    marriage: 50 + ((h >> 11) % 48),
  };

  return {
    titleHi: `${PERIOD_LABEL[period]} — ${sign.hi} (${sign.en})`,
    dateLabel: formatDateHi(d),
    summary,
    body,
    upay: pick(UPAY, h, 4),
    luckyNumber: 1 + (h % 9),
    luckyColorHi: pick(COLORS, h, 5),
    scores,
  };
}

export function metaDescription(signId: SignId, period: HoroscopePeriod): string {
  const sign = signById(signId);
  if (!sign) return "हिंदी राशिफल — चंद्र राशि अनुसार आज, कल, साप्ताहिक और प्रेम फल।";
  const p =
    period === "daily"
      ? "आज का"
      : period === "tomorrow"
        ? "कल का"
        : period === "weekly"
          ? "साप्ताहिक"
          : period === "love"
            ? "प्रेम"
            : "मासिक";
  return `${p} राशिफल ${sign.hi} (${sign.en}) — स्वास्थ्य, धन, करियर, प्रेम और उपाय। rashifal.net पर निःशुल्क पढ़ें।`;
}