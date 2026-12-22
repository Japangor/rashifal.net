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

const dailyCache = new Map<string, DailyAstroContent>();

function dailyKey(date: string, locale: string, signId: string): string {
  return `${date}|${locale}|${signId}`;
}

/** Used by the server renderer so kahani HTML includes the story instead of "Loading…". */
export function primeDailyContent(
  date: string,
  locale: string,
  signId: string,
  content: DailyAstroContent
): void {
  dailyCache.set(dailyKey(date, locale, signId), content);
}

export function peekDailyContent(
  date: string,
  locale: string,
  signId: string
): DailyAstroContent | null {
  return dailyCache.get(dailyKey(date, locale, signId)) ?? null;
}

export async function loadDailyContent(
  date: string,
  locale: LocaleCode,
  signId: SignId
): Promise<DailyAstroContent | null> {
  const cached = peekDailyContent(date, locale, signId);
  if (cached) return cached;
  const loc = locale === "hi" ? "hi" : ["bn", "te", "ta", "mr", "gu", "pa"].includes(locale) ? locale : "en";
  try {
    const res = await fetch(`/astro/daily/${date}/${loc}/${signId}.json`);
    if (!res.ok) {
      const en = await fetch(`/astro/daily/${date}/en/${signId}.json`);
      if (!en.ok) return null;
      const data = (await en.json()) as DailyAstroContent;
      primeDailyContent(date, locale, signId, data);
      return data;
    }
    const data = (await res.json()) as DailyAstroContent;
    primeDailyContent(date, locale, signId, data);
    return data;
  } catch {
    return null;
  }
}