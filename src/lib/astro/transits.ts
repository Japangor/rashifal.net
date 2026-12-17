import * as Astronomy from "astronomy-engine";
import type { SignId } from "../signs";
import { SIGNS } from "../signs";
import { lahiriAyanamsaDeg, siderealLongitude } from "../kundli/lahiri";

const BODIES: { key: string; body: Astronomy.Body }[] = [
  { key: "Sun", body: Astronomy.Body.Sun },
  { key: "Moon", body: Astronomy.Body.Moon },
  { key: "Mars", body: Astronomy.Body.Mars },
  { key: "Mercury", body: Astronomy.Body.Mercury },
  { key: "Jupiter", body: Astronomy.Body.Jupiter },
  { key: "Venus", body: Astronomy.Body.Venus },
  { key: "Saturn", body: Astronomy.Body.Saturn },
];

export function istReferenceTime(dateStr: string, hourLocal = 6): Date {
  return new Date(`${dateStr}T${String(hourLocal).padStart(2, "0")}:00:00+05:30`);
}

export function siderealPlanetLongitudes(at: Date): Record<string, number> {
  const time = Astronomy.MakeTime(at);
  const ayan = lahiriAyanamsaDeg(at);
  const out: Record<string, number> = {};
  for (const { key, body } of BODIES) {
    const vec = Astronomy.GeoVector(body, time, true);
    const ecl = Astronomy.Ecliptic(vec);
    out[key] = siderealLongitude(ecl.elon, ayan);
  }
  return out;
}

export function siderealPlanetSigns(at: Date): Record<string, number> {
  const lon = siderealPlanetLongitudes(at);
  const out: Record<string, number> = {};
  for (const [key, deg] of Object.entries(lon)) {
    out[key] = Math.floor(deg / 30) % 12;
  }
  return out;
}

export function houseFromSign(moonSignIndex: SignId, planetSignIndex: number): number {
  const rashi = SIGNS.findIndex((s) => s.id === moonSignIndex);
  return ((planetSignIndex - rashi + 12) % 12) + 1;
}

export function housesForSign(signId: SignId, at: Date): Record<string, number> {
  const rashi = SIGNS.findIndex((s) => s.id === signId);
  const signs = siderealPlanetSigns(at);
  const houses: Record<string, number> = {};
  for (const [planet, idx] of Object.entries(signs)) {
    houses[planet] = ((idx - rashi + 12) % 12) + 1;
  }
  return houses;
}