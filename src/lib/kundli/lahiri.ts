/** Lahiri (Chitrapaksha) ayanamsa in degrees — suitable for sidereal kundli (educational tier; verify muhurat with pro software). */
export function lahiriAyanamsaDeg(date: Date): number {
  const y = date.getUTCFullYear() + (date.getUTCMonth() + (date.getUTCDate() - 1 + date.getUTCHours() / 24) / 12) / 12;
  // IAU 2000 polynomial approximation used in many open kundli tools (arcseconds → degrees)
  const t = (y - 2000) / 100;
  const arcsec =
    805923 + 80.1673 * t + 0.1965 * t * t - (t * t * t) / 20_000 - (t * t * t * t) / 10_000;
  return (arcsec / 3600) % 360;
}

export function siderealLongitude(tropicalDeg: number, ayanamsa: number): number {
  let s = tropicalDeg - ayanamsa;
  while (s < 0) s += 360;
  while (s >= 360) s -= 360;
  return s;
}