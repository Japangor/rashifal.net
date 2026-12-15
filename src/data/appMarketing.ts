export const APP_SLUGS = ["rashifal", "aaj-ka-rashifal"] as const;
export type AppSlug = (typeof APP_SLUGS)[number];

export type AppMarketing = {
  slug: AppSlug;
  brandName: string;
  title: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  badge: string;
  primaryCta: string;
  primaryPath: string;
  secondaryCta: string;
  secondaryPath: string;
  features: { title: string; desc: string }[];
  steps: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
  installTitle: string;
  installSteps: string[];
};

export type AppsIndexCopy = {
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  cardCta: string;
};

const HI: Record<AppSlug, AppMarketing> = {
  rashifal: {
    slug: "rashifal",
    brandName: "RashiFal",
    title: "RashiFal ऐप — मुफ्त हिंदी राशिफल वेब ऐप | Rashifal.net",
    metaDescription:
      "RashiFal ऐप: 12 चंद्र राशियाँ, आज/कल/साप्ताहिक फल, कुंडली मेकर, नाम से राशि, 30+ भाषाएँ। ब्राउज़र में मुफ्त — होम स्क्रीन पर जोड़ें।",
    h1: "RashiFal — आपका मुफ्त ज्योतिष टूल",
    tagline: "राशिफल, कुंडली और राशि कैलकुलेटर एक ही जगह — इंस्टॉल जैसा अनुभव, Play Store की जरूरत नहीं।",
    badge: "वेब ऐप · मुफ्त",
    primaryCta: "अभी खोलें",
    primaryPath: "/",
    secondaryCta: "कुंडली बनाएँ",
    secondaryPath: "/kundli",
    features: [
      {
        title: "12 चंद्र राशियाँ",
        desc: "मेष से मीन — आज, कल, साप्ताहिक, प्रेम और मासिक पेज। होम पर टैप करके तुरंत स्कोर देखें।",
      },
      {
        title: "कुंडली मेकर",
        desc: "लाहिरी अयनांश, लग्न चार्ट, चंद्र राशि और नक्षत्र — भारतीय शहरों के साथ IST।",
      },
      {
        title: "30+ भाषाएँ",
        desc: "हिंदी मूल; अंग्रेज़ी, बंगाली, तेलुगु, तमिल, मराठी, गुजराती, पंजाबी और अन्य।",
      },
      {
        title: "रोज़ अपडेट",
        desc: "दैनिक कथा और dated भविष्यफल JSON — SEO-फ्रेंडली dinank पेज और साइटमैप।",
      },
    ],
    steps: [
      { title: "होम स्क्रीन पर जोड़ें", desc: "Chrome/Safari में Share → Add to Home Screen — ऐप जैसा आइकन।" },
      { title: "राशि चुनें", desc: "इंटरैक्टिव ग्रिड से आज का सार और स्कोर तुरंत देखें।" },
      { title: "गहराई में जाएँ", desc: "पूरा राशिफल, उपाय, भाग्यांक और पौराणिक कथा पेज खोलें।" },
    ],
    faq: [
      {
        q: "क्या यह Play Store ऐप है?",
        a: "नहीं — यह प्रोग्रेसिव वेब ऐप है। rashifal.net खोलें और होम स्क्रीन पर सेव करें; अपडेट स्वचालित।",
      },
      {
        q: "क्या डेटा निजी है?",
        a: "कुंडली ब्राउज़र में गणना होती है; खाता आवश्यक नहीं। विज्ञापन और Analytics के लिए Privacy पेज देखें।",
      },
    ],
    installTitle: "फोन पर इंस्टॉल कैसे करें",
    installSteps: [
      "Android: Chrome → ⋮ → Add to Home screen",
      "iPhone: Safari → Share → Add to Home Screen",
      "डेस्कटॉप: Chrome → Install Rashifal.net (आइकन जब उपलब्ध हो)",
    ],
  },
  "aaj-ka-rashifal": {
    slug: "aaj-ka-rashifal",
    brandName: "Aaj Ka Rashifal",
    title: "Aaj Ka Rashifal ऐप — आज का राशिफल हिंदी | Rashifal.net",
    metaDescription:
      "Aaj Ka Rashifal: हर सुबह 12 राशियों का दैनिक फल, पंचांग पट्टी, भाग्यांक और उपाय। मुफ्त वेब ऐप — आज ही होम स्क्रीन पर पिन करें।",
    h1: "Aaj Ka Rashifal — रोज़ सुबह का राशिफल",
    tagline: "एक टैप में आज का पूरा हब: सभी राशियाँ, पंचांग संकेत और तेज़ प्रीव्यू।",
    badge: "दैनिक · हिंदी + भाषाएँ",
    primaryCta: "आज का राशिफल खोलें",
    primaryPath: "/rashifal/aaj-ka-rashifal",
    secondaryCta: "कल का फल",
    secondaryPath: "/rashifal/kal-ka-rashifal",
    features: [
      {
        title: "आज का हब",
        desc: "12 राशियों की एक सूची — किसी भी चंद्र राशि पर तुरंत दैनिक पेज।",
      },
      {
        title: "पंचांग पट्टी",
        desc: "आज की तिथि, वार और नक्षत्र का सूचक विवरण।",
      },
      {
        title: "स्कोर और उपाय",
        desc: "स्वास्थ्य, धन, करियर, प्रेम — प्रतिशत बार और दैनिक उपाय।",
      },
      {
        title: "कथा और dated पेज",
        desc: "हर राशि की पौराणिक कथा और तारीख वाला dinank राशिफल।",
      },
    ],
    steps: [
      { title: "ऐप खोलें", desc: "aaj-ka-rashifal हब को बुकमार्क या होम स्क्रीन पर रखें।" },
      { title: "अपनी राशि टैप करें", desc: "नाम अक्षर पता नहीं? नाम से राशि टूल से पहचानें।" },
      { title: "रोज़ वापस आएँ", desc: "प्रतिदिन नया गोचर-आधारित फल — क्रॉन से कंटेंट रिफ्रेश।" },
    ],
    faq: [
      {
        q: "आज और कल में अंतर?",
        a: "अलग हब पेज और अलग seed — कल के लिए कल का राशिफल हब उपयोग करें।",
      },
      {
        q: "सटीक चंद्र राशि कैसे?",
        a: "जन्म समय के साथ कुंडली बनाएँ; नाम/तिथि केवल अनुमान के लिए।",
      },
    ],
    installTitle: "रोज़ याद दिलाने का आसान तरीका",
    installSteps: [
      "होम स्क्रीन शॉर्टकट: सीधा आज का हब खुलता है",
      "बुकमार्क फोल्डर: Rashifal → Aaj Ka",
      "सूचना: ब्राउज़र में अभी पुश नहीं — सुबह एक टैप पर खोलें",
    ],
  },
};

const EN: Record<AppSlug, AppMarketing> = {
  rashifal: {
    slug: "rashifal",
    brandName: "RashiFal",
    title: "RashiFal App — Free Hindi Horoscope Web App | Rashifal.net",
    metaDescription:
      "RashiFal app: 12 moon signs, today/tomorrow/weekly readings, kundli maker, name-to-sign, 30+ languages. Free in your browser — add to home screen.",
    h1: "RashiFal — your free astrology toolkit",
    tagline: "Horoscope, kundli, and sign finder in one place — app-like experience, no Play Store required.",
    badge: "Web app · Free",
    primaryCta: "Open now",
    primaryPath: "/",
    secondaryCta: "Build kundli",
    secondaryPath: "/kundli",
    features: [
      {
        title: "12 moon signs",
        desc: "Aries through Pisces — daily, tomorrow, weekly, love, monthly. Tap signs on home for instant scores.",
      },
      {
        title: "Kundli maker",
        desc: "Lahiri ayanamsa, ascendant chart, moon sign and nakshatra — Indian cities, IST.",
      },
      {
        title: "30+ languages",
        desc: "Hindi default plus English, Bengali, Telugu, Tamil, Marathi, Gujarati, Punjabi, and more.",
      },
      {
        title: "Fresh daily content",
        desc: "Mythic stories and dated prediction pages with sitemap-friendly dinank URLs.",
      },
    ],
    steps: [
      { title: "Add to home screen", desc: "Chrome/Safari → Share → Add to Home Screen for an app icon." },
      { title: "Pick your sign", desc: "Use the interactive grid to preview today’s summary and scores." },
      { title: "Go deeper", desc: "Open full readings, upay, lucky numbers, and kahani pages." },
    ],
    faq: [
      {
        q: "Is this on the Play Store?",
        a: "No — it’s a progressive web app. Open rashifal.net and save to home screen; updates ship automatically.",
      },
      {
        q: "Is my data private?",
        a: "Kundli runs in the browser; no account required. See Privacy for ads and analytics.",
      },
    ],
    installTitle: "Install on your phone",
    installSteps: [
      "Android: Chrome → ⋮ → Add to Home screen",
      "iPhone: Safari → Share → Add to Home Screen",
      "Desktop: Chrome → Install Rashifal.net when offered",
    ],
  },
  "aaj-ka-rashifal": {
    slug: "aaj-ka-rashifal",
    brandName: "Aaj Ka Rashifal",
    title: "Aaj Ka Rashifal App — Today’s Horoscope in Hindi | Rashifal.net",
    metaDescription:
      "Aaj Ka Rashifal: daily horoscope for all 12 signs, panchang bar, lucky numbers and upay. Free web app — pin to home screen for every morning.",
    h1: "Aaj Ka Rashifal — your daily morning read",
    tagline: "One tap to today’s hub: every sign, panchang hints, and fast previews.",
    badge: "Daily · Hindi + languages",
    primaryCta: "Open today’s horoscope",
    primaryPath: "/rashifal/aaj-ka-rashifal",
    secondaryCta: "Tomorrow",
    secondaryPath: "/rashifal/kal-ka-rashifal",
    features: [
      { title: "Today’s hub", desc: "Grid of all 12 moon signs — jump straight to each daily page." },
      { title: "Panchang bar", desc: "Weekday, date, tithi and nakshatra indicators." },
      { title: "Scores & upay", desc: "Health, wealth, career, love — bars and daily remedies." },
      { title: "Stories & dated pages", desc: "Mythic kahani and calendar dinank URLs per sign." },
    ],
    steps: [
      { title: "Open the app", desc: "Bookmark or home-screen the aaj-ka-rashifal hub." },
      { title: "Tap your sign", desc: "Unsure? Use the name-letter calculator first." },
      { title: "Return daily", desc: "Transit-style readings refresh on the server schedule." },
    ],
    faq: [
      { q: "Today vs tomorrow?", a: "Separate hubs with different seeds — use kal-ka-rashifal for tomorrow." },
      { q: "Exact moon sign?", a: "Build a kundli with birth time; name/DOB are hints only." },
    ],
    installTitle: "Make it a morning habit",
    installSteps: [
      "Home screen shortcut opens today’s hub directly",
      "Bookmark folder: Rashifal → Aaj Ka",
      "Push notifications are not enabled yet — one tap each morning",
    ],
  },
};

const INDEX_HI: AppsIndexCopy = {
  title: "RashiFal और Aaj Ka Rashifal ऐप | Rashifal.net",
  metaDescription:
    "मुफ्त राशिफल वेब ऐप — RashiFal (पूर्ण टूल) और Aaj Ka Rashifal (दैनिक हब). होम स्क्रीन पर इंस्टॉल करें।",
  h1: "हमारे ऐप",
  intro: "दोनों एक ही Rashifal.net पर चलते हैं — कोई अलग APK नहीं। जो आपको चाहिए उसका शॉर्टकट होम स्क्रीन पर लगाएँ।",
  cardCta: "ऐप पेज देखें",
};

const INDEX_EN: AppsIndexCopy = {
  title: "RashiFal & Aaj Ka Rashifal Apps | Rashifal.net",
  metaDescription:
    "Free horoscope web apps — RashiFal (full toolkit) and Aaj Ka Rashifal (daily hub). Add to home screen.",
  h1: "Our apps",
  intro: "Both run on Rashifal.net — no separate APK. Pin the shortcut you use most.",
  cardCta: "View app page",
};

export function appsIndexCopy(locale: string): AppsIndexCopy {
  return locale === "hi" ? INDEX_HI : INDEX_EN;
}

export function appMarketing(locale: string, slug: AppSlug): AppMarketing {
  const pack = locale === "hi" ? HI : EN;
  return pack[slug];
}

export function isAppSlug(s: string): s is AppSlug {
  return (APP_SLUGS as readonly string[]).includes(s);
}