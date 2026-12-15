export type BirthPlace = {
  id: string;
  name: string;
  nameHi: string;
  lat: number;
  lon: number;
  tz: string;
};

/** Major Indian cities for birth place (IANA timezone). */
export const INDIAN_CITIES: BirthPlace[] = [
  { id: "delhi", name: "New Delhi", nameHi: "नई दिल्ली", lat: 28.6139, lon: 77.209, tz: "Asia/Kolkata" },
  { id: "mumbai", name: "Mumbai", nameHi: "मुंबई", lat: 19.076, lon: 72.8777, tz: "Asia/Kolkata" },
  { id: "kolkata", name: "Kolkata", nameHi: "कोलकाता", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata" },
  { id: "chennai", name: "Chennai", nameHi: "चेन्नई", lat: 13.0827, lon: 80.2707, tz: "Asia/Kolkata" },
  { id: "bengaluru", name: "Bengaluru", nameHi: "बेंगलुरु", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata" },
  { id: "hyderabad", name: "Hyderabad", nameHi: "हैदराबाद", lat: 17.385, lon: 78.4867, tz: "Asia/Kolkata" },
  { id: "pune", name: "Pune", nameHi: "पुणे", lat: 18.5204, lon: 73.8567, tz: "Asia/Kolkata" },
  { id: "ahmedabad", name: "Ahmedabad", nameHi: "अहमदाबाद", lat: 23.0225, lon: 72.5714, tz: "Asia/Kolkata" },
  { id: "jaipur", name: "Jaipur", nameHi: "जयपुर", lat: 26.9124, lon: 75.7873, tz: "Asia/Kolkata" },
  { id: "lucknow", name: "Lucknow", nameHi: "लखनऊ", lat: 26.8467, lon: 80.9462, tz: "Asia/Kolkata" },
  { id: "patna", name: "Patna", nameHi: "पटना", lat: 25.5941, lon: 85.1376, tz: "Asia/Kolkata" },
  { id: "varanasi", name: "Varanasi", nameHi: "वाराणसी", lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata" },
];

export function cityById(id: string): BirthPlace | undefined {
  return INDIAN_CITIES.find((c) => c.id === id);
}