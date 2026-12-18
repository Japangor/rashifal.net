import type { SignId } from "../lib/signs";
import type { HoroscopePeriod } from "../lib/signs";

export type SignStrings = {
  name: string;
  dates: string;
};

export type AppMessages = {
  lang: { siteLanguage: string };
  nav: {
    home: string;
    today: string;
    tomorrow: string;
    weekly: string;
    findRashi: string;
    kundli: string;
    tools?: string;
    aiJyotish?: string;
    panchang?: string;
    guides: string;
    apps?: string;
  };
  footer: string;
  home: {
    title: string;
    metaDescription: string;
    h1: string;
    intro: string;
    pickSign: string;
    siteJsonLd: string;
    quickToday: string;
    quickTomorrow: string;
    quickWeekly: string;
    quickNameRashi: string;
    featuresTitle: string;
    features: { title: string; desc: string }[];
    toolOpen?: string;
    toolAiHint?: string;
    toolKundliHint?: string;
    toolTodayHint?: string;
    toolNameHint?: string;
    liveBadge?: string;
    heroKundli?: string;
    explorerHint?: string;
    readFull?: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
  hub: {
    aaj: { title: string; desc: string; h1: string };
    kal: { title: string; desc: string; h1: string };
    saptahik: { title: string; desc: string; h1: string };
    pickSign: string;
  };
  sign: {
    breadcrumbHome: string;
    breadcrumbHub: string;
    nameLetters: string;
    datesNote: string;
    upayLabel: string;
    luckyNumber: string;
    luckyColor: string;
    tabs: { today: string; tomorrow: string; weekly: string; love: string; monthly: string };
  };
  scores: {
    health: string;
    wealth: string;
    family: string;
    love: string;
    career: string;
    marriage: string;
  };
  panchang: {
    tithiPrefix: string;
    nakshatraPrefix: string;
    note: string;
  };
  calculator: {
    title: string;
    metaDescription: string;
    h1: string;
    intro: string;
    byName: string;
    namePlaceholder: string;
    nameNote: string;
    byDob: string;
    dobNote: string;
    readHoroscope: string;
  };
  guide: {
    indexTitle: string;
    indexDesc: string;
    indexH1: string;
  };
  signs: Record<SignId, SignStrings>;
  meta: {
    signRashiSuffix: string;
    metaDescriptionPeriod: Record<HoroscopePeriod, string>;
    metaDescriptionTail: string;
  };
};

export type HoroscopePack = {
  colors: string[];
  openers: string[];
  bodyBits: string[];
  upay: string[];
  period: Record<HoroscopePeriod, string>;
  loveTwist: string;
  summarySuffix: string;
  /** Daily transit line, e.g. "Moon in {moon}, your {house}th house." ({moon} = localized rashi name). */
  transitLead?: string;
  /** Optional ordinal words for houses 1–12, used for {ord} in transitLead. */
  ordinals?: string[];
};