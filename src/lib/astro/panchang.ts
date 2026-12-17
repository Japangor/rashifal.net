import { NAKSHATRA_NAMES_EN, NAKSHATRA_NAMES_HI } from "../kundli/nakshatra";
import { siderealPlanetLongitudes, istReferenceTime } from "./transits";

const TITHIS_EN = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima", "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami", "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Amavasya",
];

const TITHIS_HI = [
  "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
  "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पूर्णिमा", "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी",
  "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "अमावस्या",
];

const YOGA_EN = [
  "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda",
  "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyana", "Parigha", "Shiva",
  "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti",
];

export type RealPanchang = {
  tithiEn: string;
  tithiHi: string;
  nakshatraEn: string;
  nakshatraHi: string;
  yogaEn: string;
  paksha: "Shukla" | "Krishna";
};

export function panchangAt(dateStr: string, lat = 28.6139, lon = 77.209): RealPanchang {
  void lat;
  void lon;
  const at = istReferenceTime(dateStr);
  const lonMap = siderealPlanetLongitudes(at);
  const sun = lonMap.Sun;
  const moon = lonMap.Moon;
  let diff = moon - sun;
  while (diff < 0) diff += 360;
  const tithiIdx = Math.min(29, Math.floor(diff / 12));
  const nakIdx = Math.min(26, Math.floor(moon / (360 / 27)));
  const yogaIdx = Math.floor(((sun + moon) % 360) / (360 / 27)) % 27;
  return {
    tithiEn: TITHIS_EN[tithiIdx],
    tithiHi: TITHIS_HI[tithiIdx],
    nakshatraEn: NAKSHATRA_NAMES_EN[nakIdx],
    nakshatraHi: NAKSHATRA_NAMES_HI[nakIdx],
    yogaEn: YOGA_EN[yogaIdx],
    paksha: tithiIdx < 15 ? "Shukla" : "Krishna",
  };
}

export function panchangForToday(d = new Date()): RealPanchang {
  const iso = d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  return panchangAt(iso);
}