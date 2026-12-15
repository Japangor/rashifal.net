/**
 * Static HTML shells for key rashifal URLs (crawlers without full JS).
 */
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { SIGNS } from "../src/lib/signs.ts";
import { generateReading, metaDescription } from "../src/lib/horoscopeEngine.ts";
import hiMessages from "../src/i18n/messages/hi.json" with { type: "json" };
import hiPack from "../src/i18n/horoscope/hi.json" with { type: "json" };

const __dirname = dirname(fileURLToPath(import.meta.url));
const dist = join(__dirname, "..", "dist");
const indexHtml = readFileSync(join(dist, "index.html"), "utf8");

const routes = [
  ...SIGNS.map((s) => ({ path: `rashifal/${s.id}`, period: "daily", sign: s })),
  ...SIGNS.map((s) => ({ path: `rashifal/${s.id}/kal`, period: "tomorrow", sign: s })),
];

for (const r of routes) {
  const reading = generateReading(r.sign.id, r.period, hiPack, hiMessages, "hi-IN");
  const desc = metaDescription(r.sign.id, r.period, hiMessages);
  const article = `
<article id="seo-prerender" style="max-width:42rem;margin:1rem auto;padding:1rem;font-family:system-ui,sans-serif">
  <h1>${reading.title}</h1>
  <p><small>${reading.dateLabel}</small></p>
  <p><strong>${reading.summary}</strong></p>
  <p>${reading.body}</p>
  <p><strong>उपाय:</strong> ${reading.upay}</p>
  <p>भाग्यांक: ${reading.luckyNumber} · शुभ रंग: ${reading.luckyColor}</p>
</article>`;

  const html = indexHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${reading.title} | Rashifal.net</title>`)
    .replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${desc.replace(/"/g, "&quot;")}"`
    )
    .replace('<div id="root"></div>', `${article}<div id="root"></div>`);

  const dir = join(dist, r.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}

console.log(`prerender: ${routes.length} hindi sign pages`);