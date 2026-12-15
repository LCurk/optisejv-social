// Logotip in naslovnice profilov OptiSejv.
//   node scripts/profil.mjs
// Izhod v profil/: logo.svg, logo-1080.png (profilna slika), naslovnice za Facebook, YouTube, LinkedIn in X.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const koren = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const izhod = path.join(koren, "profil");
let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  const globalno = execFileSync("npm", ["root", "-g"]).toString().trim();
  ({ chromium } = createRequire(path.join(globalno, "x"))("playwright"));
}

// Znak: odprt krog (»sejv«) s piko; barve znamke.
const ZNAK = `<path d="M46.49 28.12 A15 15 0 1 1 35.88 17.51" fill="none" stroke="#faf7f0" stroke-width="6.5" stroke-linecap="round"/><circle cx="42.6" cy="21.4" r="4.3" fill="#f0bd4f"/>`;
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#26807f"/><stop offset="1" stop-color="#123f42"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><svg x="18" y="18" width="64" height="64" viewBox="0 0 64 64">${ZNAK}</svg></svg>\n`;
fs.mkdirSync(izhod, { recursive: true });
fs.writeFileSync(path.join(izhod, "logo.svg"), logo);

// Naslovnice: [ime, širina, višina, varno območje (širina, višina) na sredini, kjer je besedilo].
const NASLOVNICE = [
  ["naslovnica-facebook", 1640, 624, 1400, 500],
  ["naslovnica-youtube", 2560, 1440, 1546, 423],
  ["naslovnica-linkedin", 2256, 382, 1700, 300],
  ["naslovnica-x", 3000, 1000, 2400, 640],
];
const css = fs.readFileSync(path.join(koren, "scripts/pisave/pisave.css"), "utf8").replace(/url\(/g, `url(file://${path.join(koren, "scripts/pisave")}/`);
const naslovnica = (w, h, vw, vh) => `<!doctype html><meta charset="utf-8"><style>${css}
*{margin:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;background:radial-gradient(circle at 78% 30%,#2f9190 0,#1d6466 38%,#123f42 100%);display:grid;place-items:center;overflow:hidden;font-family:Manrope,sans-serif;color:#faf7f0}
.v{width:${vw}px;height:${vh}px;display:flex;align-items:center;gap:${vh * 0.14}px}
svg{width:${vh * 0.62}px;height:${vh * 0.62}px;flex:none}
h1{font-family:Sora,sans-serif;font-weight:600;font-size:${vh * 0.2}px;letter-spacing:-.02em;line-height:1}
p{font-size:${vh * 0.095}px;margin-top:${vh * 0.06}px;opacity:.92}
b{color:#f0bd4f;font-weight:700}
</style><div class="v"><svg viewBox="0 0 64 64">${ZNAK}</svg><div><h1>OptiSejv</h1><p>Slovenske aplikacije za tvoj poklic</p><p><b>portal.optisejv.si</b></p></div></div>`;

const b = await chromium.launch();
const pg = await b.newPage();
await pg.setViewportSize({ width: 1080, height: 1080 });
await pg.setContent(`<style>*{margin:0}svg{display:block;width:1080px;height:1080px}</style>${logo}`);
await pg.screenshot({ path: path.join(izhod, "logo-1080.png") });
for (const [ime, w, h, vw, vh] of NASLOVNICE) {
  const html = path.join(izhod, `.${ime}.html`);
  fs.writeFileSync(html, naslovnica(w, h, vw, vh));
  await pg.setViewportSize({ width: w, height: h });
  await pg.goto("file://" + html);
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(izhod, `${ime}.png`) });
  fs.rmSync(html);
}
await b.close();
console.log(`✓ profil: logo.svg, logo-1080.png, ${NASLOVNICE.map((n) => n[0]).join(", ")}`);
