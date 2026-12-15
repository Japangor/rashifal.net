export type SignId =
  | "mesh"
  | "vrishabh"
  | "mithun"
  | "kark"
  | "singh"
  | "kanya"
  | "tula"
  | "vrishchik"
  | "dhanu"
  | "makar"
  | "kumbh"
  | "meen";

export type HoroscopePeriod = "daily" | "tomorrow" | "weekly" | "monthly" | "love";

export type ZodiacSign = {
  id: SignId;
  hi: string;
  en: string;
  symbol: string;
  letters: string[];
  datesHi: string;
};

export const SIGNS: ZodiacSign[] = [
  { id: "mesh", hi: "मेष", en: "Aries", symbol: "♈", letters: ["अ", "आ", "ल", "इ", "ई"], datesHi: "21 मार्च – 19 अप्रैल" },
  { id: "vrishabh", hi: "वृषभ", en: "Taurus", symbol: "♉", letters: ["ब", "व", "उ", "ए", "ऊ", "ओ"], datesHi: "20 अप्रैल – 20 मई" },
  { id: "mithun", hi: "मिथुन", en: "Gemini", symbol: "♊", letters: ["क", "छ", "घ", "ह"], datesHi: "21 मई – 20 जून" },
  { id: "kark", hi: "कर्क", en: "Cancer", symbol: "♋", letters: ["ड", "ह", "हे"], datesHi: "21 जून – 22 जुलाई" },
  { id: "singh", hi: "सिंह", en: "Leo", symbol: "♌", letters: ["म", "ट"], datesHi: "23 जुलाई – 22 अगस्त" },
  { id: "kanya", hi: "कन्या", en: "Virgo", symbol: "♍", letters: ["प", "ठ", "ण"], datesHi: "23 अगस्त – 22 सितंबर" },
  { id: "tula", hi: "तुला", en: "Libra", symbol: "♎", letters: ["र", "त"], datesHi: "23 सितंबर – 22 अक्टूबर" },
  { id: "vrishchik", hi: "वृश्चिक", en: "Scorpio", symbol: "♏", letters: ["न", "य"], datesHi: "23 अक्टूबर – 21 नवंबर" },
  { id: "dhanu", hi: "धनु", en: "Sagittarius", symbol: "♐", letters: ["भ", "ध", "फ"], datesHi: "22 नवंबर – 21 दिसंबर" },
  { id: "makar", hi: "मकर", en: "Capricorn", symbol: "♑", letters: ["ख", "ज"], datesHi: "22 दिसंबर – 19 जनवरी" },
  { id: "kumbh", hi: "कुम्भ", en: "Aquarius", symbol: "♒", letters: ["ग", "स", "श"], datesHi: "20 जनवरी – 18 फ़रवरी" },
  { id: "meen", hi: "मीन", en: "Pisces", symbol: "♓", letters: ["द", "च", "ज़", "थ"], datesHi: "19 फ़रवरी – 20 मार्च" },
];

export function signById(id: string): ZodiacSign | undefined {
  return SIGNS.find((s) => s.id === id);
}

export function signFromNameLetter(name: string): ZodiacSign | null {
  const t = name.trim();
  if (!t) return null;
  const sorted = [...SIGNS].map((s) => ({
    sign: s,
    letters: [...s.letters].sort((a, b) => b.length - a.length),
  }));
  for (const { sign, letters } of sorted) {
    for (const l of letters) {
      if (t.startsWith(l)) return sign;
    }
  }
  return null;
}

/** Simplified janma-rashi hint from month (educational; moon sign needs full kundli). */
export function signHintFromDob(month: number, day: number): SignId {
  const md = month * 100 + day;
  if (md >= 321 && md <= 419) return "mesh";
  if (md >= 420 && md <= 520) return "vrishabh";
  if (md >= 521 && md <= 620) return "mithun";
  if (md >= 621 && md <= 722) return "kark";
  if (md >= 723 && md <= 822) return "singh";
  if (md >= 823 && md <= 922) return "kanya";
  if (md >= 923 && md <= 1022) return "tula";
  if (md >= 1023 && md <= 1121) return "vrishchik";
  if (md >= 1122 && md <= 1221) return "dhanu";
  if (md >= 1222 || md <= 119) return "makar";
  if (md >= 120 && md <= 218) return "kumbh";
  return "meen";
}