/** Lahiri (Chitrapaksha) ayanamsa in degrees — suitable for sidereal kundli (educational tier; verify muhurat with pro software). */
export function lahiriAyanamsaDeg(date: Date): number {
  const y = date.getUTCFullYear() + (date.getUTCMonth() + (date.getUTCDate() - 1 + date.getUTCHours() / 24) / 12) / 12;
  // 23.857° at J2000, growing with precession by about 1.397° a century (arcseconds → degrees).
  const t = (y - 2000) / 100;
  const arcsec = 85885.5 + 5029.0966 * t + 1.112 * t * t;
  return (arcsec / 3600) % 360;
}

export function siderealLongitude(tropicalDeg: number, ayanamsa: number): number {
  let s = tropicalDeg - ayanamsa;
  while (s < 0) s += 360;
  while (s >= 360) s -= 360;
  return s;
}