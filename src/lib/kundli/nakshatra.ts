export const NAKSHATRA_NAMES_HI = [
  "अश्विनी", "भरणी", "कृत्तिका", "रोहिणी", "मृगशिरा", "आर्द्रा", "पुनर्वसु", "पुष्य", "आश्लेषा",
  "मघा", "पूर्वा फाल्गुनी", "उत्तरा फाल्गुनी", "हस्त", "चित्रा", "स्वाति", "विशाखा", "अनुराधा",
  "ज्येष्ठा", "मूल", "पूर्वाषाढ़ा", "उत्तराषाढ़ा", "श्रवण", "धनिष्ठा", "शतभिषा", "पूर्वा भाद्रपद",
  "उत्तरा भाद्रपद", "रेवती",
];

export const NAKSHATRA_NAMES_EN = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha",
  "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha",
  "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
  "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
];

const PADAS = ["1", "2", "3", "4"];

export function nakshatraFromSiderealMoon(moonLon: number): { index: number; nameHi: string; nameEn: string; pada: string } {
  const span = 360 / 27;
  const idx = Math.min(26, Math.floor(moonLon / span));
  const within = moonLon - idx * span;
  const pada = PADAS[Math.min(3, Math.floor(within / (span / 4)))];
  return {
    index: idx,
    nameHi: NAKSHATRA_NAMES_HI[idx],
    nameEn: NAKSHATRA_NAMES_EN[idx],
    pada,
  };
}