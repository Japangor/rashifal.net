import type { AppMessages } from "../i18n/types";
import { panchangForToday } from "./astro/panchang";

export type PanchangStrip = {
  weekday: string;
  dateLine: string;
  tithiLine: string;
  nakshatraLine: string;
  note: string;
};

export function panchangForDate(messages: AppMessages, intl: string, d = new Date()): PanchangStrip {
  const useEn = intl.startsWith("en");
  const p = panchangForToday(d);

  const weekday = d.toLocaleDateString(intl, { weekday: "long", timeZone: "Asia/Kolkata" });
  const dateLine = d.toLocaleDateString(intl, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  return {
    weekday,
    dateLine,
    tithiLine: `${messages.panchang.tithiPrefix}: ${useEn ? p.tithiEn : p.tithiHi}`,
    nakshatraLine: `${messages.panchang.nakshatraPrefix}: ${useEn ? p.nakshatraEn : p.nakshatraHi}`,
    note: messages.panchang.note,
  };
}