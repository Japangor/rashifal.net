import indexable from "./indexable.json";
/** BCP-47-ish codes used in URLs (hi stays at site root without prefix). */
export type LocaleCode =
  | "en"
  | "hi"
  | "as"
  | "bn"
  | "brx"
  | "doi"
  | "gu"
  | "kn"
  | "ks"
  | "kok"
  | "mai"
  | "ml"
  | "mni"
  | "mr"
  | "ne"
  | "or"
  | "pa"
  | "sa"
  | "sat"
  | "sd"
  | "ta"
  | "te"
  | "ur"
  | "bho"
  | "raj"
  | "awa"
  | "mag"
  | "hne"
  | "tul"
  | "lus"
  | "kha"
  | "gbm";

export type LocaleMeta = {
  code: LocaleCode;
  /** For Intl / date formatting */
  intl: string;
  nativeName: string;
  englishName: string;
  dir: "ltr" | "rtl";
  /** Horoscope copy pack id (usually same as code; falls back to en). */
  horoscopePack: LocaleCode | "en";
};

export const LOCALES: LocaleMeta[] = [
  { code: "hi", intl: "hi-IN", nativeName: "हिन्दी", englishName: "Hindi", dir: "ltr", horoscopePack: "hi" },
  { code: "en", intl: "en-IN", nativeName: "English", englishName: "English", dir: "ltr", horoscopePack: "en" },
  { code: "as", intl: "as-IN", nativeName: "অসমীয়া", englishName: "Assamese", dir: "ltr", horoscopePack: "as" },
  { code: "bn", intl: "bn-IN", nativeName: "বাংলা", englishName: "Bengali", dir: "ltr", horoscopePack: "bn" },
  { code: "brx", intl: "brx-IN", nativeName: "बड़ो", englishName: "Bodo", dir: "ltr", horoscopePack: "en" },
  { code: "doi", intl: "doi-IN", nativeName: "डोगरी", englishName: "Dogri", dir: "ltr", horoscopePack: "en" },
  { code: "gu", intl: "gu-IN", nativeName: "ગુજરાતી", englishName: "Gujarati", dir: "ltr", horoscopePack: "gu" },
  { code: "kn", intl: "kn-IN", nativeName: "ಕನ್ನಡ", englishName: "Kannada", dir: "ltr", horoscopePack: "kn" },
  { code: "ks", intl: "ks-IN", nativeName: "کٲشُر", englishName: "Kashmiri", dir: "rtl", horoscopePack: "en" },
  { code: "kok", intl: "kok-IN", nativeName: "कोंकणी", englishName: "Konkani", dir: "ltr", horoscopePack: "en" },
  { code: "mai", intl: "mai-IN", nativeName: "मैथिली", englishName: "Maithili", dir: "ltr", horoscopePack: "en" },
  { code: "ml", intl: "ml-IN", nativeName: "മലയാളം", englishName: "Malayalam", dir: "ltr", horoscopePack: "ml" },
  { code: "mni", intl: "mni-IN", nativeName: "মৈতৈলোন্", englishName: "Manipuri", dir: "ltr", horoscopePack: "en" },
  { code: "mr", intl: "mr-IN", nativeName: "मराठी", englishName: "Marathi", dir: "ltr", horoscopePack: "mr" },
  { code: "ne", intl: "ne-NP", nativeName: "नेपाली", englishName: "Nepali", dir: "ltr", horoscopePack: "ne" },
  { code: "or", intl: "or-IN", nativeName: "ଓଡ଼ିଆ", englishName: "Odia", dir: "ltr", horoscopePack: "or" },
  { code: "pa", intl: "pa-IN", nativeName: "ਪੰਜਾਬੀ", englishName: "Punjabi", dir: "ltr", horoscopePack: "pa" },
  { code: "sa", intl: "sa-IN", nativeName: "संस्कृतम्", englishName: "Sanskrit", dir: "ltr", horoscopePack: "hi" },
  { code: "sat", intl: "sat-IN", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", englishName: "Santali", dir: "ltr", horoscopePack: "en" },
  { code: "sd", intl: "sd-IN", nativeName: "سنڌي", englishName: "Sindhi", dir: "rtl", horoscopePack: "en" },
  { code: "ta", intl: "ta-IN", nativeName: "தமிழ்", englishName: "Tamil", dir: "ltr", horoscopePack: "ta" },
  { code: "te", intl: "te-IN", nativeName: "తెలుగు", englishName: "Telugu", dir: "ltr", horoscopePack: "te" },
  { code: "ur", intl: "ur-IN", nativeName: "اردو", englishName: "Urdu", dir: "rtl", horoscopePack: "ur" },
  { code: "bho", intl: "bho-IN", nativeName: "भोजपुरी", englishName: "Bhojpuri", dir: "ltr", horoscopePack: "hi" },
  { code: "raj", intl: "raj-IN", nativeName: "राजस्थानी", englishName: "Rajasthani", dir: "ltr", horoscopePack: "hi" },
  { code: "awa", intl: "awa-IN", nativeName: "अवधी", englishName: "Awadhi", dir: "ltr", horoscopePack: "hi" },
  { code: "mag", intl: "mag-IN", nativeName: "मगही", englishName: "Magahi", dir: "ltr", horoscopePack: "hi" },
  { code: "hne", intl: "hne-IN", nativeName: "छत्तीसगढ़ी", englishName: "Chhattisgarhi", dir: "ltr", horoscopePack: "hi" },
  { code: "tul", intl: "tcy-IN", nativeName: "ತುಳು", englishName: "Tulu", dir: "ltr", horoscopePack: "kn" },
  { code: "lus", intl: "lus-IN", nativeName: "Mizo", englishName: "Mizo", dir: "ltr", horoscopePack: "en" },
  { code: "kha", intl: "kha-IN", nativeName: "খাশি", englishName: "Khasi", dir: "ltr", horoscopePack: "en" },
  { code: "gbm", intl: "gbm-IN", nativeName: "गढ़वाली", englishName: "Garhwali", dir: "ltr", horoscopePack: "hi" },
];

export const LOCALE_CODES = new Set(LOCALES.map((l) => l.code));

/** Locales with genuine copy (menus + readings). Others are noindex until translated. */
export const INDEXABLE_LOCALES: LocaleCode[] = (indexable.locales as string[]).filter((c): c is LocaleCode =>
  LOCALE_CODES.has(c as LocaleCode)
);
export function isIndexableLocale(code: LocaleCode): boolean {
  return INDEXABLE_LOCALES.includes(code);
}

const HI_EN_ONLY = (indexable.hiEnOnly as string[]).map((r) => new RegExp(r));
const HINDI_UI = new Set<string>(["hi", "bho", "raj", "awa", "mag", "hne", "gbm", "sa"]);
/** Hindi-family locales read Hindi text where a page has only Hindi/English copy; all others get English. */
export function usesHindiUi(code: string): boolean {
  return HINDI_UI.has(code);
}

/** Pages whose copy exists only in Hindi and English (tools, guides, dated stories). */
export function isHiEnOnlyPath(barePath: string): boolean {
  return HI_EN_ONLY.some((re) => re.test(barePath));
}

/** Locales that have a genuine, indexable version of this (locale-less) path. */
export function indexableLocalesFor(barePath: string): LocaleCode[] {
  return isHiEnOnlyPath(barePath) ? INDEXABLE_LOCALES.filter((c) => c === "hi" || c === "en") : INDEXABLE_LOCALES;
}

export const DEFAULT_LOCALE: LocaleCode = "hi";

export function localeMeta(code: string): LocaleMeta | undefined {
  return LOCALES.find((l) => l.code === code);
}

export function isLocaleCode(code: string): code is LocaleCode {
  return LOCALE_CODES.has(code as LocaleCode);
}