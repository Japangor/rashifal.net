import type { KundliResult } from "./chart";
import { SIGNS } from "../signs";

export type KootaScore = { key: string; score: number; max: number };

export type MatchResult = {
  total: number;
  kootas: KootaScore[];
  boyManglik: boolean;
  girlManglik: boolean;
};

const RASHI_LORD = ["mars", "venus", "mercury", "moon", "sun", "mercury", "venus", "mars", "jupiter", "saturn", "saturn", "jupiter"] as const;

const VARNA = [3, 2, 1, 4, 3, 2, 1, 4, 3, 2, 1, 4];
const VASHYA = [0, 0, 1, 2, 3, 1, 1, 4, 1, 0, 1, 2];
const VASHYA_TABLE = [
  [2.0, 1.0, 1.0, 0.5, 1.0],
  [1.0, 2.0, 0.5, 0.0, 1.0],
  [1.0, 0.5, 2.0, 1.0, 1.0],
  [0.5, 0.0, 1.0, 2.0, 0.0],
  [1.0, 1.0, 1.0, 0.0, 2.0],
];
const YONI = [
  "horse", "elephant", "sheep", "serpent", "serpent", "dog", "cat", "sheep",
  "cat", "rat", "rat", "cow", "buffalo", "tiger", "buffalo", "tiger", "deer",
  "deer", "dog", "monkey", "mongoose", "monkey", "lion", "horse", "lion",
  "cow", "elephant",
];
const YONI_ENEMIES: Record<string, string> = {
  horse: "buffalo", buffalo: "horse", elephant: "lion", lion: "elephant",
  sheep: "monkey", monkey: "sheep", serpent: "mongoose", mongoose: "serpent",
  dog: "deer", deer: "dog", cat: "rat", rat: "cat", cow: "tiger", tiger: "cow",
};
const GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0];
const NADI_PATTERN = [0, 1, 2, 2, 1, 0];

const FRIENDS: Record<string, Set<string>> = {
  sun: new Set(["moon", "mars", "jupiter"]),
  moon: new Set(["sun", "mercury"]),
  mars: new Set(["sun", "moon", "jupiter"]),
  mercury: new Set(["sun", "venus"]),
  jupiter: new Set(["sun", "moon", "mars"]),
  venus: new Set(["mercury", "saturn"]),
  saturn: new Set(["mercury", "venus"]),
};
const ENEMIES: Record<string, Set<string>> = {
  sun: new Set(["venus", "saturn"]),
  moon: new Set(),
  mars: new Set(["mercury"]),
  mercury: new Set(["moon"]),
  jupiter: new Set(["mercury", "venus"]),
  venus: new Set(["sun", "moon"]),
  saturn: new Set(["sun", "moon", "mars"]),
};

function rel(a: string, b: string): number {
  if (FRIENDS[a]?.has(b)) return 2;
  if (ENEMIES[a]?.has(b)) return 0;
  return 1;
}

function signIndex(signId: string): number {
  return SIGNS.findIndex((s) => s.id === signId);
}

function manglik(k: KundliResult): boolean {
  const mars = k.planets.find((p) => p.graha === "mangal");
  if (!mars) return false;
  const lagnaIdx = signIndex(k.lagna);
  const moonIdx = signIndex(k.chandraRashi);
  const marsIdx = mars.signIndex;
  const fromLagna = ((marsIdx - lagnaIdx + 12) % 12) + 1;
  const fromMoon = ((marsIdx - moonIdx + 12) % 12) + 1;
  const bad = new Set([1, 4, 7, 8, 12]);
  return bad.has(fromLagna) || bad.has(fromMoon);
}

function goodTara(from: number, to: number): boolean {
  const n = (((to - from) % 27) + 27) % 27 + 1;
  const r = n % 9;
  return !(r === 3 || r === 5 || r === 7);
}

export function ashtakootMatch(boy: KundliResult, girl: KundliResult): MatchResult {
  const bs = signIndex(boy.chandraRashi);
  const gs = signIndex(girl.chandraRashi);
  const bn = boy.nakshatra.index;
  const gn = girl.nakshatra.index;

  const varna = VARNA[bs] >= VARNA[gs] ? 1.0 : 0.0;
  const vashya = VASHYA_TABLE[VASHYA[bs]][VASHYA[gs]];
  const tara = (goodTara(gn, bn) ? 1.5 : 0) + (goodTara(bn, gn) ? 1.5 : 0);

  const yb = YONI[bn];
  const yg = YONI[gn];
  const yoni = yb === yg ? 4.0 : YONI_ENEMIES[yb] === yg ? 0.0 : 2.0;

  const lb = RASHI_LORD[bs];
  const lg = RASHI_LORD[gs];
  let maitri: number;
  if (lb === lg) maitri = 5;
  else {
    const a = rel(lb, lg);
    const b = rel(lg, lb);
    const pair = new Set([a, b]);
    if (a === 2 && b === 2) maitri = 5;
    else if (pair.has(2) && pair.has(1)) maitri = 4;
    else if (a === 1 && b === 1) maitri = 3;
    else if (pair.has(2) && pair.has(0)) maitri = 1;
    else if (pair.has(1) && pair.has(0)) maitri = 0.5;
    else maitri = 0;
  }

  const gb = GANA[bn];
  const gg = GANA[gn];
  let gana: number;
  if (gb === gg) gana = 6;
  else if (new Set([gb, gg]).has(0) && new Set([gb, gg]).has(1)) gana = gb === 0 ? 6 : 5;
  else if (new Set([gb, gg]).has(0) && new Set([gb, gg]).has(2)) gana = 1;
  else gana = 0;

  const d1 = ((gs - bs + 12) % 12) + 1;
  const d2 = ((bs - gs + 12) % 12) + 1;
  const badPair = new Set([d1, d2]);
  const bhakoot =
    (badPair.has(2) && badPair.has(12)) ||
    (badPair.has(5) && badPair.has(9)) ||
    (badPair.has(6) && badPair.has(8))
      ? 0
      : 7;

  const nadi = NADI_PATTERN[bn % 6] === NADI_PATTERN[gn % 6] ? 0 : 8;

  const kootas: KootaScore[] = [
    { key: "varna", score: varna, max: 1 },
    { key: "vashya", score: vashya, max: 2 },
    { key: "tara", score: tara, max: 3 },
    { key: "yoni", score: yoni, max: 4 },
    { key: "maitri", score: maitri, max: 5 },
    { key: "gana", score: gana, max: 6 },
    { key: "bhakoot", score: bhakoot, max: 7 },
    { key: "nadi", score: nadi, max: 8 },
  ];
  const total = kootas.reduce((a, k) => a + k.score, 0);
  return { total, kootas, boyManglik: manglik(boy), girlManglik: manglik(girl) };
}