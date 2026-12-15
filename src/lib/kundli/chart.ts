import * as Astronomy from "astronomy-engine";
import type { SignId } from "../signs";
import { SIGNS } from "../signs";
import type { BirthPlace } from "./cities";
import { lahiriAyanamsaDeg, siderealLongitude } from "./lahiri";
import { nakshatraFromSiderealMoon } from "./nakshatra";

export type GrahaId =
  | "lagna"
  | "surya"
  | "chandra"
  | "mangal"
  | "budh"
  | "guru"
  | "shukra"
  | "shani"
  | "rahu"
  | "ketu";

export const GRAHA_LABEL: Record<GrahaId, { hi: string; en: string; abbr: string }> = {
  lagna: { hi: "लग्न", en: "Ascendant", abbr: "Asc" },
  surya: { hi: "सूर्य", en: "Sun", abbr: "Su" },
  chandra: { hi: "चंद्र", en: "Moon", abbr: "Mo" },
  mangal: { hi: "मंगल", en: "Mars", abbr: "Ma" },
  budh: { hi: "बुध", en: "Mercury", abbr: "Me" },
  guru: { hi: "गुरु", en: "Jupiter", abbr: "Ju" },
  shukra: { hi: "शुक्र", en: "Venus", abbr: "Ve" },
  shani: { hi: "शनि", en: "Saturn", abbr: "Sa" },
  rahu: { hi: "राहु", en: "Rahu", abbr: "Ra" },
  ketu: { hi: "केतु", en: "Ketu", abbr: "Ke" },
};

export type PlanetPlacement = {
  graha: GrahaId;
  signId: SignId;
  signIndex: number;
  degreeInSign: number;
  siderealLon: number;
};

export type KundliResult = {
  birthIso: string;
  place: BirthPlace;
  ayanamsa: number;
  lagna: SignId;
  chandraRashi: SignId;
  nakshatra: ReturnType<typeof nakshatraFromSiderealMoon>;
  planets: PlanetPlacement[];
  houses: SignId[];
};

const BODY_MAP: { graha: GrahaId; body: Astronomy.Body }[] = [
  { graha: "surya", body: Astronomy.Body.Sun },
  { graha: "chandra", body: Astronomy.Body.Moon },
  { graha: "mangal", body: Astronomy.Body.Mars },
  { graha: "budh", body: Astronomy.Body.Mercury },
  { graha: "guru", body: Astronomy.Body.Jupiter },
  { graha: "shukra", body: Astronomy.Body.Venus },
  { graha: "shani", body: Astronomy.Body.Saturn },
];

function signIndexFromLon(lon: number): number {
  return Math.floor(lon / 30) % 12;
}

function signIdFromLon(lon: number): SignId {
  return SIGNS[signIndexFromLon(lon)].id;
}

function eclipticLongitude(body: Astronomy.Body, time: Astronomy.AstroTime, observer: Astronomy.Observer): number {
  const vec = Astronomy.GeoVector(body, time, true);
  const ecl = Astronomy.Ecliptic(vec);
  return ecl.elon;
}

function meanLunarNodeLongitude(time: Astronomy.AstroTime): number {
  const t = time.tt / 36525;
  let omega =
    125.04452 -
    1934.136261 * t +
    0.0020708 * t * t +
    (t * t * t) / 450_000;
  while (omega < 0) omega += 360;
  while (omega >= 360) omega -= 360;
  return omega;
}

function ascendantTropical(time: Astronomy.AstroTime, observer: Astronomy.Observer): number {
  const gstHours = Astronomy.SiderealTime(time);
  const lst = ((gstHours + observer.longitude / 15) % 24 + 24) % 24;
  const ramc = lst * 15 * (Math.PI / 180);
  const ob = (23.439291 - 0.0130042 * (time.tt / 365.2422 - 2000)) * (Math.PI / 180);
  const lat = observer.latitude * (Math.PI / 180);
  const ascRad = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(ob) + Math.tan(lat) * Math.sin(ob)));
  let asc = ascRad * (180 / Math.PI);
  while (asc < 0) asc += 360;
  return asc;
}

/** Parse local birth date/time → UTC (Indian cities use IST). */
export function parseBirthLocal(dateStr: string, timeStr: string, place: BirthPlace): Date {
  void place;
  return new Date(`${dateStr}T${timeStr}:00+05:30`);
}

export function computeKundli(dateStr: string, timeStr: string, place: BirthPlace): KundliResult {
  const birth = parseBirthLocal(dateStr, timeStr, place);
  const observer = new Astronomy.Observer(place.lat, place.lon, 0);
  const time = Astronomy.MakeTime(birth);
  const ayan = lahiriAyanamsaDeg(birth);

  const ascTrop = ascendantTropical(time, observer);
  const ascSid = siderealLongitude(ascTrop, ayan);
  const lagna = signIdFromLon(ascSid);

  const planets: PlanetPlacement[] = [];

  const push = (graha: GrahaId, sidLon: number) => {
    const idx = signIndexFromLon(sidLon);
    planets.push({
      graha,
      signId: SIGNS[idx].id,
      signIndex: idx,
      degreeInSign: sidLon % 30,
      siderealLon: sidLon,
    });
  };

  for (const { graha, body } of BODY_MAP) {
    const trop = eclipticLongitude(body, time, observer);
    push(graha, siderealLongitude(trop, ayan));
  }

  const rahuTrop = meanLunarNodeLongitude(time);
  const rahuSid = siderealLongitude(rahuTrop, ayan);
  push("rahu", rahuSid);
  push("ketu", siderealLongitude(rahuSid + 180, ayan));
  push("lagna", ascSid);

  const moon = planets.find((p) => p.graha === "chandra")!;
  const nakshatra = nakshatraFromSiderealMoon(moon.siderealLon);

  const lagnaIdx = signIndexFromLon(ascSid);
  const houses = Array.from({ length: 12 }, (_, i) => SIGNS[(lagnaIdx + i) % 12].id);

  return {
    birthIso: birth.toISOString(),
    place,
    ayanamsa: ayan,
    lagna,
    chandraRashi: moon.signId,
    nakshatra,
    planets,
    houses,
  };
}