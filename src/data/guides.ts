export type GuideCopy = { title: string; description: string; paragraphs: string[] };

export type Guide = GuideCopy & { slug: string; en: GuideCopy };

export const GUIDES: Guide[] = [
  {
    slug: "rashifal-kya-hai",
    title: "राशिफल क्या है?",
    description: "वैदिक ज्योतिष में दैनिक, साप्ताहिक और वार्षिक राशिफल का अर्थ और उपयोग।",
    paragraphs: [
      "राशिफल पुरातन ज्योतिष की वह विधा है जिसमें ग्रहों की चाल और राशि पर उनके प्रभाव से जीवन के विभिन्न पहलुओं का मार्गदर्शन किया जाता है।",
      "दैनिक राशिफल आपके दिन की योजना, स्वभाव और संबंधों के लिए सामान्य दिशा देता है। यह जन्म कुंडली का विकल्प नहीं है, बल्कि राशि आधारित संक्षिप्त फलकथन है।",
      "भारत में चंद्र राशि (मून साइन) को दैनिक फल के लिए प्रमुख माना जाता है, क्योंकि चंद्रमा मन और भावनाओं का कारक है।",
    ],
    en: {
      title: "What is a rashifal?",
      description: "What daily, weekly and yearly horoscopes mean in Vedic astrology, and how to use them.",
      paragraphs: [
        "A rashifal is the traditional reading of how planetary movement and a Moon sign colour the main parts of daily life.",
        "A daily horoscope gives a general direction for plans, temperament and relationships. It does not replace a birth chart; it is a short Moon-sign forecast.",
        "In India the Chandra rashi, or Moon sign, is the usual basis for daily predictions because the Moon moves quickly and is linked with the mind.",
      ],
    },
  },
  {
    slug: "chandra-rashi-kaise-jane",
    title: "चंद्र राशि कैसे जानें?",
    description: "जन्म तिथि, समय और स्थान से मून साइन — और नाम अक्षर विकल्प।",
    paragraphs: [
      "सटीक चंद्र राशि जानने के लिए जन्म कुंडली (जन्म समय व स्थान सहित) आवश्यक है। कई ऑनलाइन कुंडली टूल चंद्र राशि स्पष्ट बताते हैं।",
      "यदि केवल नाम पता हो, तो पारंपरिक नाम राशि तालिका से प्रथम अक्षर के अनुसार राशि चुनकर दैनिक फल पढ़ा जाता है — यह व्यापक प्रचलन में है।",
      "सूर्य राशि (वेस्टर्न होरोस्कोप) और चंद्र राशि अलग हो सकती हैं; दोनों को मिलाकर न पढ़ें।",
    ],
    en: {
      title: "How to find your Moon sign",
      description: "Use birth date, time and place for the Moon sign, or the first letter of a name as a fallback.",
      paragraphs: [
        "An accurate Moon sign needs a birth chart with date, time and place. Many kundli tools show the Chandra rashi clearly.",
        "If only a name is known, the traditional name-letter table is widely used to pick a sign for the daily reading.",
        "The Western Sun sign and the Vedic Moon sign can differ. Read them separately rather than mixing the two systems.",
      ],
    },
  },
  {
    slug: "aaj-aur-kal-ka-rashifal",
    title: "आज का और कल का राशिफल क्यों पढ़ें?",
    description: "दैनिक गोचर आधारित फल — करियर, धन और प्रेम के लिए संकेत।",
    paragraphs: [
      "आज का राशिफल वर्तमान ग्रह स्थिति (गोचर) के साथ आपकी राशि के संयोग से बनता है। कल का राशिफल अगले दिन की योजना में सहायक हो सकता है।",
      "इसे करियर निर्णय, परिवार से बातचीत या स्वास्थ्य की दिनचर्या के लिए सौम्य मार्गदर्शन की तरह देखें, न कि अचूक भविष्यवाणी।",
    ],
    en: {
      title: "Why read today's and tomorrow's horoscope",
      description: "Daily transit readings for career, money and relationships.",
      paragraphs: [
        "Today's horoscope combines the current planetary transits with your Moon sign. Tomorrow's reading can help with the next day's plans.",
        "Treat it as gentle guidance for work decisions, family conversations or a health routine, not as a fixed prediction.",
      ],
    },
  },
  {
    slug: "kundli-lagna-chandra",
    title: "कुंडली में लग्न और चंद्र राशि",
    description: "जन्म कुंडली पढ़ने की शुरुआत — लग्न, राशि, नक्षत्र और दैनिक राशिफल का संबंध।",
    paragraphs: [
      "कुंडली जन्म समय और स्थान पर आकाशीय स्थिति का नक्शा है। लग्न (उदय राशि) शरीर, व्यक्तित्व और जीवन की दिशा का संकेत देता है; चंद्र राशि मन और भावनाओं की।",
      "दैनिक पत्रिका राशिफल अक्सर चंद्र राशि पर आधारित होता है क्योंकि चंद्रमा तेज़ी से गोचर करता है। लग्न फल के लिए पूर्ण कुंडली और दशा देखना श्रेष्ठ है।",
      "Rashifal.net का कुंडली मेकर लाहिरी अयनांश पर साइडेरियल चार्ट देता है — मुहूर्त और विवाह मिलान हेतु विशेषज्ञ से परामर्श लें।",
    ],
    en: {
      title: "Lagna and Moon sign in a kundli",
      description: "How the ascendant, Moon sign and nakshatra relate to a daily horoscope.",
      paragraphs: [
        "A kundli maps the sky at the birth time and place. Lagna, the rising sign, points to body, personality and life direction; the Moon sign points to the mind.",
        "Newspaper horoscopes usually follow the Moon sign because the Moon changes quickly. For lagna results, a full chart and dasha are the better guide.",
        "The Rashifal.net kundli maker draws a sidereal chart with Lahiri ayanamsa. For muhurat or marriage matching, consult a qualified jyotish.",
      ],
    },
  },
  {
    slug: "prem-rashifal",
    title: "प्रेम राशिफल क्या है?",
    description: "रिश्तों, विवाह और प्रेम जीवन पर राशि आधारित संकेत।",
    paragraphs: [
      "प्रेम राशिफल प्रेम संबंधों, संवाद और भावनात्मक अवसरों पर केंद्रित होता है। साप्ताहिक प्रेम फल लंबी अवधि के रिश्तों के लिए भी पढ़ा जाता है।",
      "व्यक्तिगत अनुकूलता (मिलान) हेतु कुंडली मिलान अधिक विश्वसनीय होता है।",
    ],
    en: {
      title: "What is a love horoscope?",
      description: "Moon-sign notes on relationships, marriage and emotional life.",
      paragraphs: [
        "A love horoscope focuses on relationships, conversation and emotional openings. Weekly love readings are also used for longer partnerships.",
        "For personal compatibility, kundli matching is the more reliable method.",
      ],
    },
  },
];

export function guideCopy(guide: Guide, hindi: boolean): GuideCopy {
  return hindi ? guide : guide.en;
}
