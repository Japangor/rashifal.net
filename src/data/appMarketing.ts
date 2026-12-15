export const APP_SLUGS = ["rashifal", "aaj-ka-rashifal"] as const;
export type AppSlug = (typeof APP_SLUGS)[number];

export type AppMarketing = {
  slug: AppSlug;
  /** Primary action is Google Play (Android full app). */
  playStorePrimary?: boolean;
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
      "RashiFal: 12 राशियाँ, कुंडली, 30+ भाषाएँ वेब पर। Android के लिए Aaj Ka Rashifal: Kundli AI — Google Play पर मुफ्त डाउनलोड।",
    h1: "RashiFal — वेब + Android",
    tagline:
      "यह साइट तेज़ वेब टूल है; पूरा अनुभव — AI ज्योतिषी, कुंडली मिलान, पंचांग — Google Play ऐप में।",
    badge: "वेब · + Play Store ऐप",
    playStorePrimary: false,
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
        q: "Android ऐप कहाँ मिलेगा?",
        a: "Google Play पर Aaj Ka Rashifal: Kundli AI (com.gjam.aajkarashifal) — कुंडली, AI चैट, पंचांग और रिमाइंडर। यह वेब साइट बिना इंस्टॉल के 30+ भाषाओं में चलती है।",
      },
      {
        q: "क्या डेटा निजी है?",
        a: "कुंडली ब्राउज़र में गणना होती है; खाता आवश्यक नहीं। विज्ञापन और Analytics के लिए Privacy पेज देखें।",
      },
    ],
    installTitle: "वेब या Android",
    installSteps: [
      "Android: Google Play से Aaj Ka Rashifal: Kundli AI इंस्टॉल करें",
      "बिना ऐप: Chrome में rashifal.net → Add to Home screen",
      "iPhone: Safari → Share → Add to Home Screen",
    ],
  },
  "aaj-ka-rashifal": {
    slug: "aaj-ka-rashifal",
    brandName: "Aaj Ka Rashifal",
    title: "Aaj Ka Rashifal: Kundli AI — Google Play | Rashifal.net",
    metaDescription:
      "आज का राशिफल Android ऐप — 12 राशियाँ, मुफ्त कुंडली, 36 गुण मिलान, पंचांग, AI ज्योतिषी। Google Play: com.gjam.aajkarashifal। वेब हब भी मुफ्त।",
    h1: "Aaj Ka Rashifal: Kundli AI",
    tagline:
      "GJAM TECHNOLOGIES का आधिकारिक ऐप — दैनिक राशिफल, जन्म कुंडली, कुंडली मिलान, पंचांग और 24×7 AI ज्योतिषी (हिंदी/अंग्रेज़ी)।",
    badge: "Google Play · हिंदी + English",
    playStorePrimary: true,
    primaryCta: "वेब पर आज का फल",
    primaryPath: "/rashifal/aaj-ka-rashifal",
    secondaryCta: "मुफ्त कुंडली (वेब)",
    secondaryPath: "/kundli",
    features: [
      {
        title: "दैनिक राशिफल",
        desc: "आज, कल, साप्ताहिक, मासिक — 12 राशियाँ, गोचर आधारित, स्टार रेटिंग, शुभ रंग/संख्या, उपाय; WhatsApp शेयर।",
      },
      {
        title: "मुफ्त जन्म कुंडली",
        desc: "उत्तर भारतीय लग्न व चंद्र चार्ट, नक्षत्र-पाद, विम्शोत्तरी दशा, मंगलिक / काल सर्प / साढ़े साती — 170+ भारतीय शहर।",
      },
      {
        title: "कुंडली मिलान (36 गुण)",
        desc: "अष्टकूट गुण मिलान, मंगलिक जाँच, स्पष्ट निर्णय।",
      },
      {
        title: "AI ज्योतिषी + पंचांग",
        desc: "आपकी कुंडली पर आधारित चैट; तिथि, नक्षत्र, राहु काल, मुहूर्त, चौघड़िया। न्यूमरोलॉजी, टैरो और और टूल।",
      },
    ],
    steps: [
      { title: "Play Store से इंस्टॉल", desc: "Android पर Aaj Ka Rashifal: Kundli AI खोजें या लिंक टैप करें।" },
      { title: "सुबह राशिफल", desc: "रिमाइंडर चालू करें — आज का फल एक नज़र में।" },
      { title: "वेब पर भी", desc: "बिना डाउनलोड rashifal.net/aaj-ka-rashifal और 30+ भाषाएँ।" },
    ],
    faq: [
      {
        q: "Play Store लिंक क्या है?",
        a: "https://play.google.com/store/apps/details?id=com.gjam.aajkarashifal — पैकेज com.gjam.aajkarashifal, डेवलपर GJAM TECHNOLOGIES।",
      },
      {
        q: "वेब और ऐप में क्या अंतर?",
        a: "ऐप में AI ज्योतिषी, पूर्ण पंचांग, मिलान, प्रीमियम रिपोर्ट और रिमाइंडर। वेब पर तेज़ राशिफल, कुंडली मेकर और बहु-भाषा SEO पेज।",
      },
    ],
    installTitle: "डाउनलोड और समर्थन",
    installSteps: [
      "Google Play: Aaj Ka Rashifal: Kundli AI",
      "समर्थन: japangor@gmail.com · gjam.in",
      "ज्योतिष मार्गदर्शन हेतु; चिकित्सा/कानूनी/वित्त के लिए विशेषज्ञ से सलाह लें।",
    ],
  },
};

const EN: Record<AppSlug, AppMarketing> = {
  rashifal: {
    slug: "rashifal",
    brandName: "RashiFal",
    title: "RashiFal App — Free Hindi Horoscope Web App | Rashifal.net",
    metaDescription:
      "RashiFal on the web: 12 signs, kundli, 30+ languages. Full Android experience: Aaj Ka Rashifal: Kundli AI on Google Play (com.gjam.aajkarashifal).",
    h1: "RashiFal — web + Android",
    tagline:
      "Fast web toolkit here; AI astrologer, matchmaking, and panchang live in the official Play Store app.",
    badge: "Web · + Play Store",
    playStorePrimary: false,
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
        q: "Where is the Android app?",
        a: "On Google Play: Aaj Ka Rashifal: Kundli AI (com.gjam.aajkarashifal) — kundli, AI chat, panchang, reminders. This website runs in 30+ languages without install.",
      },
      {
        q: "Is my data private?",
        a: "Kundli runs in the browser; no account required. See Privacy for ads and analytics.",
      },
    ],
    installTitle: "Web or Android",
    installSteps: [
      "Android: install Aaj Ka Rashifal: Kundli AI from Google Play",
      "No install: rashifal.net in Chrome → Add to Home screen",
      "iPhone: Safari → Share → Add to Home Screen",
    ],
  },
  "aaj-ka-rashifal": {
    slug: "aaj-ka-rashifal",
    brandName: "Aaj Ka Rashifal",
    title: "Aaj Ka Rashifal: Kundli AI — Google Play | Rashifal.net",
    metaDescription:
      "Daily horoscope Android app — 12 signs, free kundli, 36 guna match, panchang, AI astrologer. Google Play com.gjam.aajkarashifal. Free web hub too.",
    h1: "Aaj Ka Rashifal: Kundli AI",
    tagline:
      "Official GJAM TECHNOLOGIES app — daily rashifal, birth kundli, matchmaking, panchang, and 24×7 AI astrologer (Hindi & English).",
    badge: "Google Play · Hindi + English",
    playStorePrimary: true,
    primaryCta: "Today on web",
    primaryPath: "/rashifal/aaj-ka-rashifal",
    secondaryCta: "Free kundli (web)",
    secondaryPath: "/kundli",
    features: [
      {
        title: "Daily horoscope",
        desc: "Today, tomorrow, weekly, monthly — 12 signs, transit-based, star ratings, lucky colour/number, upay; WhatsApp share.",
      },
      {
        title: "Free janam kundli",
        desc: "North Indian lagna & Chandra chart, nakshatra-pada, Vimshottari dasha, Manglik / Kaal Sarp / Sade Sati — 170+ Indian cities.",
      },
      { title: "Kundli Milan (36 guna)", desc: "Full Ashtakoot matching, Manglik check, clear verdict." },
      {
        title: "AI astrologer + panchang",
        desc: "Chat using your chart; tithi, nakshatra, Rahu Kaal, muhurat, choghadiya. Numerology, tarot, and more.",
      },
    ],
    steps: [
      { title: "Install from Play", desc: "Search Aaj Ka Rashifal: Kundli AI on Android or use the button below." },
      { title: "Morning rashifal", desc: "Turn on reminders — today’s forecast at a glance." },
      { title: "Web too", desc: "rashifal.net hub without download; 30+ languages on the site." },
    ],
    faq: [
      {
        q: "What is the Play Store link?",
        a: "https://play.google.com/store/apps/details?id=com.gjam.aajkarashifal — package com.gjam.aajkarashifal by GJAM TECHNOLOGIES.",
      },
      {
        q: "Web vs app?",
        a: "The app adds AI astrologer, full panchang, matching, premium reports, and reminders. The web offers fast rashifal, kundli maker, and multilingual SEO pages.",
      },
    ],
    installTitle: "Download & support",
    installSteps: [
      "Google Play: Aaj Ka Rashifal: Kundli AI",
      "Support: japangor@gmail.com · gjam.in",
      "For guidance only; consult professionals for medical, legal, or financial decisions.",
    ],
  },
};

const INDEX_HI: AppsIndexCopy = {
  title: "RashiFal और Aaj Ka Rashifal ऐप | Rashifal.net",
  metaDescription:
    "Aaj Ka Rashifal: Kundli AI Google Play पर; rashifal.net पर मुफ्त वेब — RashiFal और आज का हब।",
  h1: "हमारे ऐप",
  intro:
    "Android: Google Play पर Aaj Ka Rashifal: Kundli AI। iPhone/डेस्कटॉप: rashifal.net वेब ऐप — होम स्क्रीन पर जोड़ें।",
  cardCta: "ऐप पेज देखें",
};

const INDEX_EN: AppsIndexCopy = {
  title: "RashiFal & Aaj Ka Rashifal Apps | Rashifal.net",
  metaDescription:
    "Aaj Ka Rashifal: Kundli AI on Google Play; free web at rashifal.net — RashiFal toolkit and daily hub.",
  h1: "Our apps",
  intro:
    "Android: Aaj Ka Rashifal: Kundli AI on Google Play. iPhone/desktop: rashifal.net web app — add to home screen.",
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