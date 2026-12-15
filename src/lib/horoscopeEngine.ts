import type { HoroscopePack } from "../i18n/types";
import type { AppMessages } from "../i18n/types";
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
  title: string;
  dateLabel: string;
  summary: string;
  body: string;
  upay: string;
  luckyNumber: number;
  luckyColor: string;
  scores: CategoryScores;
};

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

function formatDate(d: Date, intl: string): string {
  return d.toLocaleDateString(intl, {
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

export function signLabel(messages: AppMessages, signId: SignId): string {
  return messages.signs[signId].name;
}

export function generateReading(
  signId: SignId,
  period: HoroscopePeriod,
  pack: HoroscopePack,
  messages: AppMessages,
  intl: string,
  refDate = new Date()
): HoroscopeReading {
  const sign = signById(signId)!;
  const signName = messages.signs[signId].name;
  const d = dateForPeriod(period, refDate);
  const key = `${signId}|${period}|${d.toISOString().slice(0, 10)}`;
  const h = hash(key);

  const loveTwist = period === "love" ? pack.loveTwist : "";

  const opener = pick(pack.openers, h, 0);
  const b1 = pick(pack.bodyBits, h, 1);
  const b2 = pick(pack.bodyBits, h, 2);
  const b3 = pick(pack.bodyBits, h, 3);

  const summary = `${signName}${pack.summarySuffix} ${opener}${loveTwist}`.trim();
  const body = [b1, b2, b3].join(" ");
  const periodLabel = pack.period[period];

  const scores: CategoryScores = {
    health: 55 + (h % 45),
    wealth: 50 + ((h >> 3) % 48),
    family: 52 + ((h >> 5) % 46),
    love: period === "love" ? 70 + (h % 28) : 48 + ((h >> 7) % 50),
    career: 54 + ((h >> 9) % 44),
    marriage: 50 + ((h >> 11) % 48),
  };

  return {
    title: `${periodLabel} — ${signName} (${sign.en})`,
    dateLabel: formatDate(d, intl),
    summary,
    body,
    upay: pick(pack.upay, h, 4),
    luckyNumber: 1 + (h % 9),
    luckyColor: pick(pack.colors, h, 5),
    scores,
  };
}

export function metaDescription(
  signId: SignId,
  period: HoroscopePeriod,
  messages: AppMessages
): string {
  const sign = signById(signId);
  if (!sign) return messages.home.metaDescription;
  const signName = messages.signs[signId]?.name ?? sign.en;
  const p = messages.meta.metaDescriptionPeriod[period];
  return `${p} ${messages.meta.signRashiSuffix} ${signName} (${sign.en}) ${messages.meta.metaDescriptionTail}`;
}