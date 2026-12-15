import type { SignId } from "./signs";
import type { LocaleCode } from "../i18n/catalog";

export type DailyAstroContent = {
  date: string;
  signId: SignId;
  locale: string;
  kahaniTitle: string;
  kahaniBody: string;
  predictionLead: string;
  metaTitle: string;
};

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function loadDailyContent(
  date: string,
  locale: LocaleCode,
  signId: SignId
): Promise<DailyAstroContent | null> {
  const loc = locale === "hi" ? "hi" : ["bn", "te", "ta", "mr", "gu", "pa"].includes(locale) ? locale : "en";
  try {
    const res = await fetch(`/astro/daily/${date}/${loc}/${signId}.json`);
    if (!res.ok) {
      const en = await fetch(`/astro/daily/${date}/en/${signId}.json`);
      if (!en.ok) return null;
      return en.json();
    }
    return res.json();
  } catch {
    return null;
  }
}