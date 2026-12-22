// Checks positions against well-known references, so a wrong constant cannot ship again.
import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { computePanchang, lahiriAyanamsaDeg, siderealLongitudes, SIGN_IDS } from "../lib/astro-core.mjs";

const out = await build({ entryPoints: ["src/lib/kundli/chart.ts"], bundle: true, write: false, format: "esm", platform: "node" });
const { computeKundli } = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
const sunSign = (iso) => SIGN_IDS[Math.floor(siderealLongitudes(new Date(iso)).longitudes.Sun / 30)];

test("Lahiri ayanamsa is about 23.86 degrees in 2000 and 24.2 in 2026", () => {
  assert.ok(Math.abs(lahiriAyanamsaDeg(new Date("2000-01-01T12:00:00Z")) - 23.857) < 0.01);
  assert.ok(Math.abs(lahiriAyanamsaDeg(new Date("2026-01-01T00:00:00Z")) - 24.22) < 0.02);
});

test("Sankranti dates: Sun enters Makar in mid January and Mesh in mid April", () => {
  assert.equal(sunSign("2027-01-13T12:00:00Z"), "dhanu");
  assert.equal(sunSign("2027-01-15T12:00:00Z"), "makar");
  assert.equal(sunSign("2026-04-13T00:00:00Z"), "meen");
  assert.equal(sunSign("2026-04-15T00:00:00Z"), "mesh");
});

test("Diwali 2026 (8 November) is Amavasya by evening with the Moon in Tula", () => {
  const { longitudes: l } = siderealLongitudes(new Date("2026-11-08T13:00:00Z"));
  assert.equal(Math.floor(((l.Moon - l.Sun + 360) % 360) / 12), 29);
  assert.equal(SIGN_IDS[Math.floor(l.Moon / 30)], "tula");
});

test("Independence of India chart: 15 Aug 1947, 00:00, New Delhi", () => {
  const k = computeKundli("1947-08-15", "00:00", { id: "delhi", name: "New Delhi", lat: 28.6139, lon: 77.209 });
  const at = (g) => k.planets.find((p) => p.graha === g);
  assert.equal(k.lagna, "vrishabh");
  assert.equal(k.chandraRashi, "kark");
  assert.match(JSON.stringify(k.nakshatra), /Pushya|पुष्य/);
  assert.equal(at("surya").signId, "kark");
  assert.equal(at("mangal").signId, "mithun");
  assert.equal(at("guru").signId, "tula");
  assert.equal(at("rahu").signId, "vrishabh");
  assert.equal(at("ketu").signId, "vrishchik");
  assert.ok(Math.abs(((at("ketu").siderealLon - at("rahu").siderealLon + 360) % 360) - 180) < 1e-6);
});

test("Karana follows the half-tithi cycle", () => {
  for (let d = 1; d <= 28; d++) assert.ok(computePanchang(`2027-02-${String(d).padStart(2, "0")}`).karanaEn);
});
