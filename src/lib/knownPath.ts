import { APP_SLUGS } from "../data/appMarketing";
import { GUIDES } from "../data/guides";
import { DEFAULT_LOCALE, isLocaleCode } from "../i18n/catalog";
import { signById } from "./signs";

const PAGES = new Set(["", "kundli", "tools", "ai-jyotish", "panchang", "match", "rashi-kaise-jane", "guide", "privacy", "apps"]);
const HUBS = new Set(["aaj-ka-rashifal", "kal-ka-rashifal", "saptahik"]);
const SIGN_PAGES = new Set(["kahani", "kal", "saptahik", "prem", "masik"]);
const FIRST_DATE = "2026-01-01";
const DAYS_AHEAD = 120;

function isPublishedDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const t = Date.parse(`${date}T00:00:00Z`);
  if (Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== date) return false;
  return date >= FIRST_DATE && t <= Date.now() + DAYS_AHEAD * 86_400_000;
}

/** True when the address is a page this site has. Anything else must answer 404. Keep in step with App.tsx. */
export function isKnownPath(pathname: string): boolean {
  const parts = pathname.replace(/^\/|\/$/g, "").split("/");
  if (isLocaleCode(parts[0]) && parts[0] !== DEFAULT_LOCALE) parts.shift();
  const [a = "", b, c, d] = parts;
  if (parts.length <= 1) return PAGES.has(a);
  if (parts.length === 2 && a === "guide") return GUIDES.some((g) => g.slug === b);
  if (parts.length === 2 && a === "apps") return (APP_SLUGS as readonly string[]).includes(b);
  if (a !== "rashifal") return false;
  if (parts.length === 2) return HUBS.has(b) || !!signById(b);
  if (!signById(b)) return false;
  if (parts.length === 3) return SIGN_PAGES.has(c);
  return parts.length === 4 && c === "dinank" && isPublishedDate(d);
}
