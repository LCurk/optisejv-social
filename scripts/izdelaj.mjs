// Izriše objave za Instagram iz instagram/<mesec>/objave.json:
// carousel in slika → PNG 1080×1350, reel → MP4 1080×1920 (H.264, 30 fps) in naslovnica,
// zgodbe → PNG 1080×1920. Rabi Playwright (Chromium) in ffmpeg.
//
//   node scripts/izdelaj.mjs 2026-12            # vse
//   node scripts/izdelaj.mjs 2026-12 06-studio  # samo objave, katerih id se začne s tem
//   node scripts/izdelaj.mjs 2026-12 --tiktok   # iste objave za TikTok v tiktok/<mesec>/
//
// TikTok: vse je pokončno 1080×1920; carousel in slika postaneta foto objava (photo mode), reel video.
// Robovi so večji, ker TikTok zgoraj pokaže zavihke, desno gumbe in spodaj opis z imenom zvoka.
import { besediloGovora, dodajGlasbo, dodajGovorInGlasbo, glasbaZa, sintetiziraj } from "./zvok.mjs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argumenti = process.argv.slice(2);
const TIKTOK = argumenti.includes("--tiktok");
const [mesec = "2026-12", filter = ""] = argumenti.filter((a) => !a.startsWith("--"));
const virMapa = path.join(koren, "instagram", mesec);
const mapa = path.join(koren, TIKTOK ? "tiktok" : "instagram", mesec);
fs.mkdirSync(mapa, { recursive: true });
const podatki = JSON.parse(fs.readFileSync(path.join(virMapa, "objave.json"), "utf8"));
// Velikost strani carousela in slike: Instagram 4 : 5, TikTok 9 : 16.
const STRAN_H = TIKTOK ? 1920 : 1350;
const skupno = JSON.parse(
  fs.readFileSync(path.join(koren, "instagram/aplikacije.json"), "utf8"),
);
const APP = { ...skupno, ...(podatki.aplikacije ?? {}) };
// Fotografije: instagram/fotografije/<id>.jpg, opis in avtorstvo v fotografije.json.
const FOTO_MAPA = path.join(koren, "instagram/fotografije");
const FOTO = JSON.parse(fs.readFileSync(path.join(FOTO_MAPA, "fotografije.json"), "utf8"));
const manjka = new Set();
function foto(id) {
  if (!FOTO[id]) throw new Error("Fotografija ni v fotografije.json: " + id);
  const f = path.join(FOTO_MAPA, id + ".jpg");
  if (fs.existsSync(f)) return "file://" + f;
  manjka.add(id);
  return null;
}
// Dokler fotografije ni, jo zamenja »nadomestek« iz fotografije.json: druga fotografija
// ({ "foto": id }), zaslon aplikacije na barvnem ozadju ({ "zaslon": ime }) ali stran brez slike ({ "brez": true }).
// Vrne { foto: id } ali { zaslon: ime } ali null (progast nadomestek z opisom).
function vir(id) {
  if (!FOTO[id]) throw new Error("Fotografija ni v fotografije.json: " + id);
  if (fs.existsSync(path.join(FOTO_MAPA, id + ".jpg"))) return { foto: id };
  const n = FOTO[id].nadomestek;
  manjka.add(id);
  if (n?.foto && fs.existsSync(path.join(FOTO_MAPA, n.foto + ".jpg"))) return { foto: n.foto };
  if (n?.zaslon) return { zaslon: n.zaslon };
  if (n?.brez) return { brez: true };
  return null;
}
const zaslonOzadje = (ime, razred = "") =>
  `<div class="fbg zbg ${razred}"><img src="${zaslon(ime)}"></div>`;
function avtorstvo(o) {
  const ids = new Set(
    [...(o.strani ?? []), ...(o.prizori ?? [])].map((s) => s.foto).filter(Boolean),
  );
  const vrstice = [...ids]
    .map((id) => FOTO[id])
    .filter((f) => f.avtor && f.licenca && !/^(cc0|pdm)$/i.test(f.licenca))
    .map((f) => `📷 ${f.avtor}, ${f.licenca.toUpperCase()}`);
  return vrstice.length ? "\n\n" + [...new Set(vrstice)].join("\n") : "";
}
const zaslon = (ime) => "file://" + path.join(koren, "zasloni", ime + ".webp");

const ZNAK = `<svg viewBox="0 0 64 64" class="znak"><path d="M46.49 28.12 A15 15 0 1 1 35.88 17.51" fill="none" stroke="#faf7f0" stroke-width="6.5" stroke-linecap="round"/><circle cx="42.6" cy="21.4" r="4.3" fill="#f0bd4f"/></svg>`;

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// *beseda* → poudarjeno; enota (€, %, h) ostane v isti vrstici kot število.
const poudari = (s = "") =>
  esc(s)
    .replace(/(\d) (€|%|h\b)/g, "$1\u00a0$2")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
// Ikona zaznamka (shrani), brez pisave z emojiji.
const ZAZNAMEK = `<svg viewBox="0 0 64 64" class="ikona"><path d="M18 8h28a4 4 0 0 1 4 4v44L32 45 14 56V12a4 4 0 0 1 4-4z" fill="#f0bd4f"/></svg>`;

const PISAVE = "file://" + path.join(koren, "scripts/pisave/pisave.css");
// Zaslon aplikacije kot nadomestek fotografije (tudi v ozadju prizora reela).
const CSS_ZASLON = `.fbg{position:absolute;inset:0;background-size:cover;background-position:center}
.zbg{display:flex;align-items:center;justify-content:center;padding:calc(var(--pt) + 70px) 70px 46%;box-sizing:border-box;background:radial-gradient(120% 80% at 50% 20%,color-mix(in srgb,var(--a) 85%,#fff) 0%,var(--a) 45%,color-mix(in srgb,var(--a) 55%,#000) 100%)}
.zbg img{max-width:100%;max-height:100%;border-radius:22px;box-shadow:0 40px 90px rgba(0,0,0,.45),0 0 0 10px rgba(255,255,255,.14);transform:rotate(-2deg)}
.zbg::after{background:linear-gradient(180deg,rgba(8,20,20,0) 55%,rgba(8,20,20,.55) 100%)}
.s-kartica .zbg{padding:calc(var(--pt) + 60px) 80px 50px}
.s-kartica .zbg::after{background:none}
`;
const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{font-family:Manrope,Inter,sans-serif;color:#faf7f0;background:#123f42}
.p{position:relative;width:var(--w);height:var(--h);padding:var(--pt) var(--pr) var(--pb) 84px;display:flex;flex-direction:column;
  background:radial-gradient(120% 80% at 0% 0%,color-mix(in srgb,var(--a) 92%,#fff 8%) 0%,var(--a) 35%,color-mix(in srgb,var(--a) 45%,#0b1f20) 100%)}
.p.svetla{background:#faf7f0;color:#14292a}
.vrh{display:flex;align-items:center;justify-content:space-between}
.oznaka{font-family:Sora,sans-serif;font-weight:700;font-size:26px;letter-spacing:.18em;padding:12px 22px;border-radius:999px;
  background:rgba(250,247,240,.14);border:2px solid rgba(250,247,240,.35)}
.svetla .oznaka{background:var(--a);color:#faf7f0;border-color:var(--a)}
.st{font-family:Sora;font-size:24px;opacity:.7;letter-spacing:.06em}
.znak{width:64px;height:64px}
.dno{position:absolute;left:84px;right:var(--pr);bottom:calc(var(--pb) - 40px);display:flex;align-items:center;gap:16px;font-family:Sora;font-weight:600;font-size:26px;opacity:.9}
.dno .znak{width:46px;height:46px}
.svetla .dno .znak path{stroke:var(--a)}
.sredina{flex:1;display:flex;flex-direction:column;justify-content:center;gap:34px;padding-bottom:60px}
h1{font-family:Sora;font-weight:800;font-size:92px;line-height:1.02;letter-spacing:-.025em;text-wrap:balance}
h2{font-family:Sora;font-weight:700;font-size:64px;line-height:1.08;letter-spacing:-.02em;text-wrap:balance}
.nad{font-family:Sora;font-weight:600;font-size:30px;letter-spacing:.14em;text-transform:uppercase;color:#f0bd4f}
.svetla .nad{color:var(--a)}
.pod{font-size:40px;line-height:1.3;opacity:.88;max-width:860px}
ul{list-style:none;display:flex;flex-direction:column;gap:26px}
li{font-size:42px;line-height:1.3;padding-left:52px;position:relative}
li::before{content:"";position:absolute;left:0;top:.42em;width:24px;height:24px;border-radius:50%;background:#f0bd4f}
.svetla li::before{background:var(--a)}
.velika{font-family:Sora;font-weight:800;font-size:150px;line-height:1;letter-spacing:-.04em;color:#f0bd4f;font-variant-numeric:tabular-nums}
.velika.dolga{font-size:112px}
.korak{font-family:Sora;font-weight:700;font-size:34px;width:76px;height:76px;border-radius:50%;display:grid;place-items:center;background:#f0bd4f;color:#14292a}
.korak.siroka{width:auto;min-width:76px;padding:0 28px;border-radius:38px;font-size:30px;white-space:nowrap;justify-self:start;align-self:flex-start}
.besedilo{font-size:40px;line-height:1.35;opacity:.9;max-width:880px}
.slika{border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 40px 80px -30px rgba(0,0,0,.55);align-self:center;display:flex}
.slika img{display:block;max-width:100%;max-height:100%;object-fit:contain}
.cta{display:inline-flex;align-self:flex-start;font-family:Sora;font-weight:700;font-size:38px;background:#f0bd4f;color:#14292a;padding:24px 36px;border-radius:999px}
.puscica{font-size:60px}
.orodje-pot{font-family:ui-monospace,Menlo,monospace;font-size:28px;opacity:.75}
.odgovor{font-family:Sora;font-weight:800;font-size:120px;letter-spacing:-.03em;color:#f0bd4f}
.voscilo{align-items:center;text-align:center}
.voscilo .znak{width:200px;height:200px}
.voscilo h1{font-size:120px}
.hook h1{font-size:118px;line-height:1}
.hook em,.shrani em{font-style:normal;color:#f0bd4f}
.hook .pod{font-size:44px}
.shrani .ikona{width:150px;height:150px}
.shrani h2{font-size:78px}
.shrani .pot{font-family:Sora;font-weight:600;font-size:30px;opacity:.85}
.fbg{position:absolute;inset:0;background-size:cover;background-position:center}
.fbg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,20,20,.55) 0%,rgba(8,20,20,.05) 28%,rgba(8,20,20,.1) 50%,rgba(8,20,20,.82) 100%)}
${CSS_ZASLON}
.fbg.manjka{background:repeating-linear-gradient(135deg,#2a3b3b 0 40px,#324545 40px 80px)}
.fbg.manjka::before{content:"FOTO: " attr(data-opis);position:absolute;top:42%;left:84px;right:84px;font:600 30px/1.35 ui-monospace,Menlo,monospace;color:#f0bd4f;z-index:1}
.s-foto>*:not(.fbg):not(.kartica){position:relative;z-index:2}
.s-foto .dno{position:absolute!important}
.s-foto .sredina.spodaj{justify-content:flex-end;padding-bottom:70px}
.s-foto h1,.s-foto h2,.s-foto .besedilo,.s-foto .pod{text-shadow:0 2px 24px rgba(0,0,0,.35)}
.s-foto .oznaka{background:var(--a);border-color:var(--a)}
.s-temno .fbg::after{background:linear-gradient(180deg,rgba(6,14,14,.6) 0%,rgba(6,14,14,.68) 45%,rgba(6,14,14,.86) 100%)}
.s-temno h1,.s-temno h2,.s-temno .pod,.s-temno .besedilo,.s-temno .nad{text-shadow:0 2px 18px rgba(0,0,0,.6)}
.kartica{position:absolute;left:0;right:0;bottom:0;height:var(--kh);background:var(--a);z-index:1}
.s-kartica .fbg{bottom:var(--kh)}
.s-kartica .fbg::after{background:linear-gradient(180deg,rgba(8,20,20,.45) 0%,rgba(8,20,20,0) 30%)}
.s-kartica .sredina{justify-content:flex-end;gap:22px;padding-bottom:60px}
.s-kartica h2{font-size:56px}
.s-kartica .besedilo{font-size:34px}
body:has(.prekrivni){background:transparent}
.prekrivni{background:transparent!important}
.prekrivni .fbg{background:none!important}
.prekrivni .zbg img{visibility:hidden}
.zg-nalepka{margin-top:20px;border:4px dashed rgba(250,247,240,.6);border-radius:36px;padding:44px;font-size:36px;text-align:center;opacity:.9}
`;

const vrh = (app, stevec) =>
  `<div class="vrh"><span class="oznaka">${esc(APP[app].oznaka)}</span>${stevec ? `<span class="st">${stevec}</span>` : ZNAK}</div>`;
const dno = (app) =>
  `<div class="dno">${ZNAK}<span>@optisejv${app !== "optisejv" ? " · " + esc(APP[app].url) : ""}</span></div>`;

function vsebina(s, app, visoka) {
  const sl = (h) =>
    `<div class="slika" style="max-height:${h}px"><img src="${zaslon(s.slika)}"></div>`;
  switch (s.tip) {
    case "naslov":
      return `<div class="sredina">${s.nadnaslov ? `<p class="nad">${esc(s.nadnaslov)}</p>` : ""}<h1>${poudari(s.naslov)}</h1>${s.podnaslov ? `<p class="pod">${esc(s.podnaslov)}</p>` : ""}${visoka ? "" : `<p class="puscica">→</p>`}</div>`;
    case "besedilo":
    case "seznam":
      return `<div class="sredina"><h2>${esc(s.naslov)}</h2><ul>${s.tocke.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
    case "korak":
      return `<div class="sredina"><span class="korak${String(s.stevilka).length > 3 ? " siroka" : ""}">${esc(s.stevilka)}</span><h2>${esc(s.naslov)}</h2><p class="besedilo">${esc(s.besedilo)}</p></div>`;
    case "stevilka":
      return `<div class="sredina">${s.korak ? `<span class="korak${String(s.korak).length > 3 ? " siroka" : ""}">${esc(s.korak)}</span>` : ""}<p class="velika${s.stevilka.length > 9 ? " dolga" : ""}">${esc(s.stevilka)}</p><h2>${esc(s.naslov)}</h2><p class="besedilo">${esc(s.besedilo)}</p></div>`;
    case "zaslon":
      return `<div class="sredina" style="gap:28px"><h2>${esc(s.naslov)}</h2><p class="besedilo">${esc(s.besedilo)}</p>${sl(visoka ? 1020 : 640)}</div>`;
    case "orodje":
      return `<div class="sredina"><p class="nad">${esc(s.nadnaslov ?? "Brezplačno orodje")}</p><h2>${esc(s.naslov)}</h2><p class="besedilo">${esc(s.besedilo)}</p><p class="orodje-pot">portal.optisejv.si/${esc(s.pot)}</p></div>`;
    case "vprasanje":
      return `<div class="sredina"><h2>${esc(s.vprasanje)}</h2><p class="odgovor">→ ${esc(s.odgovor)}</p></div>`;
    case "konec":
      return `<div class="sredina"><h2>${esc(s.naslov)}</h2><span class="cta">${esc(s.cta)}</span></div>`;
    case "foto":
      return `<div class="sredina spodaj">${s.nadnaslov ? `<p class="nad">${esc(s.nadnaslov)}</p>` : ""}${s.velik ? `<h1>${esc(s.naslov)}</h1>` : `<h2>${esc(s.naslov)}</h2>`}${s.besedilo ? `<p class="besedilo">${esc(s.besedilo)}</p>` : ""}${s.cta ? `<span class="cta">${esc(s.cta)}</span>` : ""}</div>`;
    case "foto-kartica":
      return `<div class="sredina">${s.nadnaslov ? `<p class="nad">${esc(s.nadnaslov)}</p>` : ""}<h2>${esc(s.naslov)}</h2>${s.besedilo ? `<p class="besedilo">${esc(s.besedilo)}</p>` : ""}</div>`;
    // Kratki video: hook v prvi sekundi (*beseda* je poudarjena) in poziv k shranjevanju.
    case "hook":
      return `<div class="sredina hook">${s.nadnaslov ? `<p class="nad">${esc(s.nadnaslov)}</p>` : ""}<h1>${poudari(s.naslov)}</h1>${s.podnaslov ? `<p class="pod">${esc(s.podnaslov)}</p>` : ""}</div>`;
    case "shrani":
      return `<div class="sredina shrani">${ZAZNAMEK}<h2>${poudari(s.naslov ?? "Shrani si, da ne iščeš znova")}</h2>${s.besedilo ? `<p class="besedilo">${esc(s.besedilo)}</p>` : ""}${s.pot ? `<p class="pot">portal.optisejv.si/${esc(s.pot).replace(/\//g, "/<wbr>")}</p>` : ""}${s.cta ? `<span class="cta">${esc(s.cta)}</span>` : ""}</div>`;
    case "voscilo":
      return `<div class="sredina voscilo">${ZNAK}<h1>${esc(s.naslov)}</h1><p class="pod">${esc(s.podnaslov)}</p><p class="besedilo">${esc(s.besedilo)}</p></div>`;
    default:
      throw new Error("Neznan tip strani: " + s.tip);
  }
}

function stran(s, privzeta, { w, h, stevec, prekrivni = false }) {
  const app = s.aplikacija ?? privzeta;
  const visoka = h > 1400;
  // Reel: zgoraj 220 px in spodaj 420 px pokrije vmesnik Instagrama.
  // Instagram reel: zgoraj 230 px in spodaj 440 px za vmesnik. TikTok: zavihki zgoraj,
  // gumbi desno (do ~150 px od roba), opis in zvok spodaj (~560 px).
  const pt = TIKTOK ? 210 : visoka ? 230 : 84,
    pb = TIKTOK ? 560 : visoka ? 440 : 150,
    pr = TIKTOK ? 170 : 84;
  let razred = "p",
    ozadje = "";
  const v = s.foto ? vir(s.foto) : null;
  if (s.foto && !v?.brez) {
    razred += s.tip === "foto-kartica" ? " s-foto s-kartica" : " s-foto";
    // Besedilo na sredini (hook, naslov, koraki) potrebuje temnejšo fotografijo kot napis spodaj.
    if (s.tip !== "foto" && s.tip !== "foto-kartica") razred += " s-temno";
    ozadje = v?.foto
      ? `<div class="fbg" style="background-image:url('${foto(v.foto)}');background-position:${v.foto === s.foto ? (s.fokus ?? "center") : "center"}"></div>`
      : v?.zaslon
        ? zaslonOzadje(v.zaslon)
        : `<div class="fbg manjka" data-opis="${esc(FOTO[s.foto].opis)}"></div>`;
    if (s.tip === "foto-kartica") ozadje += `<div class="kartica"></div>`;
    // Reel: fotografija se premika posebej, besedilo ostane pri miru (prozoren sloj).
    if (prekrivni) razred += " prekrivni";
  }
  const kh = visoka ? 900 : 560;
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${PISAVE}"><style>:root{--w:${w}px;--h:${h}px;--a:${APP[app].barva};--pt:${pt}px;--pb:${pb}px;--pr:${pr}px;--kh:${kh}px}${CSS}</style></head>
<body><div class="${razred}">${ozadje}${vrh(app, stevec)}${vsebina(s, app, visoka)}${dno(app)}</div></body></html>`;
}

async function izrisi(page, html, w, h, datoteka, prozorno = false) {
  await page.setViewportSize({ width: w, height: h });
  // Iz datoteke, da brskalnik sme naložiti lokalne posnetke zaslonov.
  const tmp = datoteka.replace(/\.\w+$/, ".html");
  fs.writeFileSync(tmp, html);
  await page.goto("file://" + tmp, { waitUntil: "networkidle" });
  const ok = await page.evaluate(async () => {
    await Promise.all([
      document.fonts.load("700 40px Sora", "čšž"),
      document.fonts.load("500 40px Manrope", "čšž"),
    ]);
    await document.fonts.ready;
    const nalozene = [...document.fonts]
      .filter((f) => f.status === "loaded")
      .map((f) => f.family.replace(/"/g, ""));
    return (
      nalozene.includes("Sora") &&
      nalozene.includes("Manrope") &&
      [...document.images].every((i) => i.complete && i.naturalWidth > 0)
    );
  });
  if (!ok) throw new Error("Pisava ali slika se ni naložila: " + datoteka);
  await page.screenshot(
    datoteka.endsWith(".jpg")
      ? { path: datoteka, type: "jpeg", quality: 90 }
      : { path: datoteka, omitBackground: prozorno },
  );
  fs.rmSync(tmp);
}

// Ozadje za prizor s fotografijo: 15 % večje od kadra, da se lahko »kamera« premika.
const OZ_W = 1240,
  OZ_H = 2204;
function ozadjeHtml(id, app) {
  const v = vir(id);
  const slog = v?.foto
    ? `background:url('${foto(v.foto)}') center/cover`
    : "background:repeating-linear-gradient(135deg,#2a3b3b 0 40px,#324545 40px 80px)";
  const telo = v?.zaslon ? zaslonOzadje(v.zaslon) : "";
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${PISAVE}"><style>:root{--a:${APP[app].barva};--pt:${(230 * OZ_H) / 1920}px}*{margin:0}html,body{width:${OZ_W}px;height:${OZ_H}px;overflow:hidden}body{position:relative;${slog}}${CSS_ZASLON}.zbg::after{display:none}.zbg{padding:${Math.round((330 * OZ_H) / 1920)}px 130px ${Math.round(OZ_H * 0.5)}px}</style></head><body>${telo}</body></html>`;
}

// prizori: [{ slika, ozadje?, trajanje }]. Prizor z ozadjem dobi učinek posnetka iz roke:
// rahlo tresenje in nihanje kamere, počasno približevanje in filmsko zrno; besedilo ostane pri miru.
function reel(prizori, datoteka, kratek = false) {
  const T = kratek ? 0.2 : 0.35,
    fps = 30;
  const args = ["-y", "-loglevel", "error"];
  const f = [];
  let vhod = 0;
  prizori.forEach((p, i) => {
    const d = p.trajanje + T,
      n = Math.round(d * fps);
    if (p.ozadje) {
      const b = vhod++,
        o = vhod++;
      // Pravi video posnetek kot ozadje (fotografije.json: "video"), sicer mirujoča fotografija.
      if (p.video) args.push("-ss", String(p.zacetek ?? 0), "-t", String(d), "-i", p.video);
      else args.push("-loop", "1", "-framerate", String(fps), "-t", String(d), "-i", p.ozadje);
      args.push("-loop", "1", "-framerate", String(fps), "-t", String(d), "-i", p.slika);
      const pokrij = p.video
        ? `fps=${fps},scale=${OZ_W}:${OZ_H}:force_original_aspect_ratio=increase,crop=${OZ_W}:${OZ_H},eq=brightness=-0.06,`
        : "";
      const fx = (1.7 + i * 0.37).toFixed(2),
        fy = (2.3 + i * 0.29).toFixed(2);
      // Približevanje: slika v trajanju prizora zraste za 6 %, izrez 1080 × 1920 niha okoli sredine.
      const rast = `trunc(${OZ_W}*(1+0.06*t/${d.toFixed(2)})/2)*2`;
      const x = `(iw-1080)/2+14*sin(2*PI*t/${fx})+5*sin(2*PI*t*1.9)+2*sin(2*PI*t*7)`;
      const y = `(ih-1920)/2+12*cos(2*PI*t/${fy})+4*sin(2*PI*t*2.3)+2*cos(2*PI*t*6.1)`;
      f.push(
        `[${b}:v]${pokrij}scale=w='${rast}':h=-2:eval=frame,crop=1080:1920:x='${x}':y='${y}',setsar=1,` +
          `noise=alls=9:allf=t+u,eq=saturation=0.96:contrast=1.03,vignette=PI/5[bg${i}]`,
      );
      f.push(`[bg${i}][${o}:v]overlay=0:0,fps=${fps},trim=end_frame=${n},format=yuv420p[v${i}]`);
    } else {
      const v = vhod++;
      args.push("-loop", "1", "-framerate", String(fps), "-t", String(d), "-i", p.slika);
      // Kratki video: kader se v prizoru približa (hook hitreje), da slika ni mirna.
      const zoom = p.zoom
        ? `scale=w='trunc(1080*(1+${p.zoom}*t/${d.toFixed(2)})/2)*2':h=-2:eval=frame,crop=1080:1920,`
        : "";
      f.push(`[${v}:v]${zoom}fps=${fps},trim=end_frame=${n},setsar=1,format=yuv420p[v${i}]`);
    }
  });
  let prej = "v0",
    odmik = 0;
  for (let i = 1; i < prizori.length; i++) {
    odmik += prizori[i - 1].trajanje;
    f.push(`[${prej}][v${i}]xfade=transition=fade:duration=${T}:offset=${odmik.toFixed(2)}[x${i}]`);
    prej = `x${i}`;
  }
  const premik = prizori.some((p) => p.ozadje || p.zoom);
  args.push(
    "-filter_complex",
    f.join(";"),
    "-map",
    `[${prej}]`,
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    ...(premik ? [] : ["-tune", "stillimage"]),
    "-crf",
    premik ? "24" : "22",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    "-r",
    String(fps),
    datoteka,
  );
  execFileSync("ffmpeg", args, { stdio: "inherit" });
}

// Playwright iz projekta (devDependency) ali globalno nameščen.
let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  const globalno = execFileSync("npm", ["root", "-g"]).toString().trim();
  ({ chromium } = createRequire(path.join(globalno, "x"))("playwright"));
}
// Izhod po dnevih: po-dnevih/<datum>-<dan>/ z NAVODILA.md, mapo za vsako objavo (objava ali
// objava-1, objava-2 …) in zgodbo. Mapa izhod/ iz prejšnjih različic se pobriše.
const DNI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
const DNI_VELIKA = DNI.map((d) => d[0].toUpperCase() + d.slice(1));
const datumX = (d) => new Date(d + "T12:00:00Z");
const dan = (d) => {
  const x = datumX(d);
  return `${DNI[x.getUTCDay()]} ${x.getUTCDate()}. ${x.getUTCMonth() + 1}.`;
};
const mapaDneva = (d) => path.join(poDnevih, `${d}-${DNI[datumX(d).getUTCDay()]}`);
const poDnevih = path.join(mapa, "po-dnevih");
fs.rmSync(path.join(mapa, "izhod"), { recursive: true, force: true });
const objaveDneva = {};
// Objava s poljem »mapa« je dodana pozneje: ima svojo mapo in ne preimenuje obstoječih.
for (const o of podatki.objave) if (!o.mapa) (objaveDneva[o.datum] ??= []).push(o);
const zgodbeDneva = {};
if (!TIKTOK) for (const z of podatki.zgodbe ?? []) (zgodbeDneva[z.datum] ??= []).push(z);
const imeObjave = (o) => {
  if (o.mapa) return o.mapa;
  const v = objaveDneva[o.datum];
  return v.length > 1 ? `objava-${v.indexOf(o) + 1}` : "objava";
};
const imeZgodbe = (z) => {
  const v = zgodbeDneva[z.datum];
  return v.length > 1 ? `zgodba-${v.indexOf(z) + 1}.jpg` : "zgodba.jpg";
};
// TikTok: največ ogledov zvečer; več objav na isti dan razporedi čez dan. Polje tiktok_ura to preglasi.
const ura = (o) => {
  if (!TIKTOK) return o.ura;
  if (o.tiktok_ura) return o.tiktok_ura;
  if (o.mapa) return "21:00";
  const v = objaveDneva[o.datum];
  return v.length > 1 ? ["12:00", "16:00", "20:00", "21:00"][v.indexOf(o)] : "19:00";
};
if (!filter) fs.rmSync(poDnevih, { recursive: true, force: true });

// Video iz prizorov: sličice (Playwright) → ffmpeg s prehodi → glasba ali govor z glasbo.
async function izdelajVideo(o, scene, cilj, izhod, naslovnica = true) {
  const tmp = fs.mkdtempSync(path.join(cilj, ".prizori-"));
  const prizori = [];
  for (const [i, s] of scene.entries()) {
    const ime = path.join(tmp, String(i + 1).padStart(2, "0"));
    const p = { slika: ime + ".png", trajanje: s.trajanje };
    if (o.kratek) p.zoom = s.tip === "hook" ? 0.07 : 0.035;
    const imaFoto = Boolean(s.foto) && !vir(s.foto)?.brez;
    if (imaFoto) {
      p.ozadje = ime + "-ozadje.png";
      const fv = FOTO[s.foto]?.video && path.join(FOTO_MAPA, FOTO[s.foto].video);
      if (fv && fs.existsSync(fv)) {
        p.video = fv;
        p.zacetek = (FOTO[s.foto].zacetek ?? 0) + i * 2.5;
      } else await izrisi(page, ozadjeHtml(s.foto, s.aplikacija ?? o.aplikacija), OZ_W, OZ_H, p.ozadje);
    }
    const html = stran(s, o.aplikacija, { w: 1080, h: 1920, prekrivni: imaFoto });
    await izrisi(page, html, 1080, 1920, p.slika, imaFoto);
    prizori.push(p);
  }
  if (naslovnica) await izrisi(
    page,
    stran(scene[0], o.aplikacija, { w: 1080, h: 1920 }),
    1080,
    1920,
    path.join(cilj, "naslovnica.jpg"),
  );
  // Govor: vsak prizor dobi glas; prizor traja vsaj toliko, kot glas govori (+ kratek premor).
  const segmenti = [];
  if (o.govor) {
    let zacetek = 0;
    for (const [i, s] of scene.entries()) {
      const wav = path.join(tmp, `govor-${i}.wav`);
      const d = sintetiziraj(besediloGovora(s), wav);
      prizori[i].trajanje = Math.max(s.trajanje ?? 2, d + 0.55);
      segmenti.push({ wav, zacetek: zacetek + 0.2 });
      zacetek += prizori[i].trajanje;
    }
  }
  reel(prizori, path.join(cilj, izhod), o.kratek);
  // Uvoz prek Metricoola ne doda zvoka iz knjižnice omrežja, zato ima reel našo glasbo v ozadju (in govor, če ga ima).
  if (o.govor) dodajGovorInGlasbo(path.join(cilj, izhod), o, segmenti);
  else dodajGlasbo(path.join(cilj, izhod), o);
  fs.rmSync(tmp, { recursive: true, force: true });
}

// Strani carousela ali slike → prizori za Short (trajanje po vrsti strani, na koncu poziv).
const TRAJANJE = { naslov: 2.8, hook: 2.6, besedilo: 3.4, seznam: 3.4, korak: 2.6, stevilka: 2.6, foto: 3.4, "foto-kartica": 3.2, zaslon: 3.2, orodje: 3.0, vprasanje: 3.0, shrani: 2.8, konec: 2.8 };
function sceneShorta(o) {
  const sc = o.strani.map((s) => ({ ...s, trajanje: s.trajanje ?? TRAJANJE[s.tip] ?? 2.8 }));
  if (!["konec", "shrani"].includes(sc.at(-1).tip))
    sc.push({ tip: "shrani", naslov: "Shrani si, da ne iščeš znova", besedilo: "Več na portalu.", cta: o.aplikacija === "optisejv" ? "portal.optisejv.si" : APP[o.aplikacija].url, trajanje: 2.6 });
  return sc;
}

const brskalnik = await chromium.launch();
const page = await brskalnik.newPage();
for (const o of podatki.objave) {
  if (!o.id.startsWith(filter)) continue;
  const cilj = path.join(mapaDneva(o.datum), imeObjave(o));
  fs.rmSync(cilj, { recursive: true, force: true });
  fs.mkdirSync(cilj, { recursive: true });
  if (o.video) {
    // Predstavitveni video (scripts/predstavitve.mjs) že ima glasbo in prehode.
    const vmapa = path.join(koren, "videi", o.video);
    fs.copyFileSync(path.join(vmapa, `${o.video}-9x16.mp4`), path.join(cilj, "reel.mp4"));
    fs.copyFileSync(path.join(vmapa, "naslovnica-9x16.jpg"), path.join(cilj, "naslovnica.jpg"));
  } else if (o.vrsta === "reel") {
    await izdelajVideo(o, o.prizori, cilj, "reel.mp4");
  } else {
    for (const [i, s] of o.strani.entries()) {
      const stevec = o.strani.length > 1 ? `${i + 1}/${o.strani.length}` : "";
      await izrisi(
        page,
        stran(s, o.aplikacija, { w: 1080, h: STRAN_H, stevec }),
        1080,
        STRAN_H,
        path.join(cilj, `${String(i + 1).padStart(2, "0")}.jpg`),
      );
    }
    // YouTube Shorts: iste strani kot kratek video z glasbo (short.mp4), da ima YouTube video vsak dan objave.
    if (TIKTOK) await izdelajVideo(o, sceneShorta(o), cilj, "short.mp4", false);
  }
  fs.writeFileSync(
    path.join(cilj, "opis.txt"),
    `${o.opis}\n\n${o.kljucniki.join(" ")}${avtorstvo(o)}\n`,
  );
  console.log("✓", o.id);
}
for (const z of TIKTOK ? [] : (podatki.zgodbe ?? [])) {
  if (!z.id.startsWith(filter)) continue;
  const cilj = mapaDneva(z.datum);
  fs.mkdirSync(cilj, { recursive: true });
  const s = { tip: "naslov", nadnaslov: z.naslov, naslov: z.besedilo, podnaslov: "" };
  let html = stran(s, z.aplikacija, { w: 1080, h: 1920 });
  html = html.replace(
    /<\/div>(<div class="dno">)/,
    `<div class="zg-nalepka">Tukaj dodaj nalepko:<br>${esc(z.nalepka)}</div></div>$1`,
  );
  await izrisi(page, html, 1080, 1920, path.join(cilj, imeZgodbe(z)));
  console.log("✓", z.id);
}
await brskalnik.close();

const VRSTA = { carousel: "Carousel", reel: "Reel", slika: "Slika" };
const datoteke = (o) =>
  o.vrsta === "reel"
    ? "`reel.mp4`, naslovnica `naslovnica.jpg`"
    : o.strani.length > 1
      ? `\`01.jpg\` … \`${String(o.strani.length).padStart(2, "0")}.jpg\``
      : "`01.jpg`";
const naslovObjave = (o) => o.naslov ?? (o.strani?.[0] ?? o.prizori[0]).naslov;
const trajanje = (o) =>
  o.video
    ? Number(
        execFileSync("ffprobe", [
          "-v",
          "error",
          "-show_entries",
          "format=duration",
          "-of",
          "csv=p=0",
          path.join(koren, "videi", o.video, `${o.video}-9x16.mp4`),
        ]).toString(),
      )
    : o.prizori.reduce((a, p) => a + p.trajanje, 0);
const serija = (o) => (o.serija ? ` · ${o.serija}` : "");

// NAVODILA.md za vsak dan z objavo ali zgodbo: kaj, kdaj in kako objaviti, korak za korakom.
function navodilaDneva(d) {
  const x = datumX(d);
  let t = `# ${DNI_VELIKA[x.getUTCDay()]}, ${x.getUTCDate()}. ${x.getUTCMonth() + 1}. ${x.getUTCFullYear()}\n\n`;
  const objave = objaveDneva[d] ?? [];
  const zgodbe = zgodbeDneva[d] ?? [];
  t += `Danes: ${[...objave.map((o) => `${TIKTOK ? (o.vrsta === "reel" ? "video" : "foto objava") : VRSTA[o.vrsta].toLowerCase()} ob ${ura(o)}`), ...zgodbe.map(() => "zgodba")].join(", ")}.\n`;
  for (const o of objave) {
    const m = imeObjave(o);
    t += `\n## ${ura(o)} · ${TIKTOK ? (o.vrsta === "reel" ? "Video" : "Foto objava") : VRSTA[o.vrsta]} · ${APP[o.aplikacija].oznaka}${serija(o)}${o.pripni ? " · 📌 pripni" : ""}\n\n`;
    t += `**${naslovObjave(o)}** · datoteke v mapi \`${m}/\`\n\n`;
    if (TIKTOK) {
      const video = o.vrsta === "reel";
      const n = video ? 0 : o.strani.length;
      t += video
        ? `1. TikTok → **+** → **Naloži** → izberi \`${m}/reel.mp4\` (${trajanje(o).toFixed(0)} s).\n`
        : `1. TikTok → **+** → **Naloži** → zavihek **Fotografije** → po vrsti ${n > 1 ? `\`01.jpg\` … \`${String(n).padStart(2, "0")}.jpg\`` : "`01.jpg`"} iz \`${m}/\` (foto objava, gledalec lista).\n`;
      t += o.video
        ? `2. **Zvok:** video že ima svojo glasbo (brez avtorskih pravic). Pusti jo ali jo utišaj in dodaj priljubljen zvok.\n`
        : `2. **Zvok:** video ima našo glasbo v ozadju (brez avtorskih pravic). Pri ročni objavi jo lahko utišaš in dodaš priljubljen zvok, ki ustreza: ${o.zvok ?? "mirna, nevsiljiva glasba."}\n`;
      t += video
        ? `3. **Naslovnica:** »Uredi naslovnico« → izberi prvi kader (naslov).\n`
        : `3. **Naslov objave:** ${naslovObjave(o)}\n`;
      t += `4. **Opis:** kopiraj besedilo iz \`${m}/opis.txt\` (spodaj je isto).\n`;
      t += `5. Objavi ob ${ura(o)}${o.pripni ? ", nato na profilu dolgo pritisni na objavo → »Pripni«" : ""}.\n`;
      t += `6. Prvo uro odgovarjaj na komentarje; na vprašanje lahko odgovoriš z novim videom (»Odgovori z videom«).\n\n`;
      t += `**Opis:**\n\n\`\`\`text\n${fs.readFileSync(path.join(mapaDneva(d), m, "opis.txt"), "utf8").trim()}\n\`\`\`\n`;
      continue;
    }
    if (o.vrsta === "reel") {
      t += `1. Instagram → **+** → **Reel** → izberi \`${m}/reel.mp4\` (${trajanje(o).toFixed(0)} s).\n`;
      t += o.video
        ? `2. **Glasba:** video že ima svojo glasbo (brez avtorskih pravic), ne dodajaj druge.\n`
        : `2. **Glasba:** video ima našo glasbo v ozadju (brez avtorskih pravic). Pri ročni objavi jo lahko utišaš in dodaš priljubljeno: ${o.zvok}\n`;
      t += `3. **Naslovnica:** »Uredi naslovnico« → »Dodaj iz galerije« → \`${m}/naslovnica.jpg\`.\n`;
      t += `4. **Opis:** kopiraj celotno besedilo iz \`${m}/opis.txt\` (spodaj je isto).\n`;
      t += `5. Vključi »Deli tudi v vir«.\n`;
    } else {
      const n = o.strani.length;
      t += `1. Instagram → **+** → **Objava** → ${n > 1 ? `izberi več slik in klikni po vrsti \`01.jpg\` … \`${String(n).padStart(2, "0")}.jpg\`` : "izberi `01.jpg`"} iz \`${m}/\`. Obreži na 4 : 5 (pokončno).\n`;
      t += `2. **Opis:** kopiraj celotno besedilo iz \`${m}/opis.txt\` (spodaj je isto).\n`;
    }
    t += `${o.vrsta === "reel" ? 6 : 3}. **Nadomestno besedilo (alt):** »Napredne nastavitve« → »Dostopnost« → prilepi: ${o.alt}\n`;
    t += `${o.vrsta === "reel" ? 7 : 4}. Objavi ob ${ura(o)}${o.pripni ? ", nato »⋯« → »Pripni na profil«" : ""}.\n`;
    t += `${o.vrsta === "reel" ? 8 : 5}. Po objavi: »Deli« → »Dodaj v zgodbo«.\n\n`;
    t += `**Opis:**\n\n\`\`\`text\n${fs.readFileSync(path.join(mapaDneva(d), m, "opis.txt"), "utf8").trim()}\n\`\`\`\n`;
  }
  for (const z of zgodbe) {
    t += `\n## Zgodba · ${APP[z.aplikacija].oznaka}\n\n`;
    t += `1. Instagram → **+** → **Zgodba** → izberi \`${imeZgodbe(z)}\`.\n`;
    t += `2. Na označeno mesto dodaj nalepko: **${z.nalepka}**.\n`;
    t += `3. Objavi. Zvečer poglej odgovore in se zahvali tistim, ki so odgovorili.\n`;
  }
  t += TIKTOK
    ? `\n## Še 10 minut\n\nOdgovori na komentarje. Poglej 5 do 10 videov iz iste dejavnosti in pusti koristen komentar: tako TikTok spozna, komu pokazati tvoje objave.\n`
    : `\n## Še 10 minut\n\nOdgovori na komentarje in sporočila. Všečkaj in komentiraj 3 objave drugih profilov iz iste dejavnosti.\n`;
  return t;
}
if (!filter)
  for (const d of new Set([...Object.keys(objaveDneva), ...Object.keys(zgodbeDneva)]))
    fs.writeFileSync(path.join(mapaDneva(d), "NAVODILA.md"), navodilaDneva(d));

// PLAN.md: vsak dan v mesecu (tudi dnevi brez objave) in povzetek vsake objave.
let md = TIKTOK
  ? `# TikTok @optisejv · ${podatki.mesec}\n\nUstvarjeno iz \`instagram/${mesec}/objave.json\` z ukazom \`node scripts/izdelaj.mjs ${mesec} --tiktok\`. Iste teme kot na Instagramu, izrisane za TikTok (1080 × 1920, večji robovi za gumbe). Ne urejaj ročno.\n\n**Pred prvo objavo:** preklopi na poslovni račun (Nastavitve → Račun → Preklopi na poslovni račun), da lahko v profil dodaš povezavo portal.optisejv.si brez 1.000 sledilcev. Opis profila je isti kot na Instagramu.\n\n`
  : `# Instagram @optisejv · ${podatki.mesec}\n\nUstvarjeno iz \`objave.json\` z ukazom \`node scripts/izdelaj.mjs ${mesec}\`. Ne urejaj ročno: popravi \`objave.json\` in ponovno zaženi.\n\n`;
md += `**Kako uporabljaš:** vsak dan odpri mapo \`po-dnevih/<datum>-<dan>/\` in sledi \`NAVODILA.md\`: tam so ura, datoteke, opis za kopiranje, glasba${TIKTOK ? "" : ", alt besedilo in nalepka za zgodbo"}.\n\n`;
md += `Vsaka objava ima v levem zgornjem kotu oznako aplikacije (OPTISEJV, STUDIO, FREELANCER …) v barvi aplikacije. Profil je eden, izdelki so ločeni.\n\n`;
md += `**Tedenske serije** (sledilci vedo, kaj pride kdaj): ponedeljek »Nasvet«, torek »60 sekund« (kratek video s hookom), sreda ali četrtek »Orodje tedna« (kalkulator ali aplikacija), petek »Iz Slovenije«. Objave »Praznik« so vezane na datum.\n\n`;
md += `## Vsak dan\n\n| Dan | Kaj objaviš | Mapa |\n| --- | --- | --- |\n`;
const [leto, mes] = mesec.split("-").map(Number);
const dniVMesecu = new Date(Date.UTC(leto, mes, 0)).getUTCDate();
for (let i = 1; i <= dniVMesecu; i++) {
  const d = `${mesec}-${String(i).padStart(2, "0")}`;
  const deli = [
    ...(objaveDneva[d] ?? []).map(
      (o) =>
        `${ura(o)} ${TIKTOK ? (o.vrsta === "reel" ? "video" : "foto") : VRSTA[o.vrsta].toLowerCase()} ${APP[o.aplikacija].oznaka}${serija(o)}${o.pripni ? " 📌" : ""}: [${naslovObjave(o)}](#${o.id})`,
    ),
    ...(zgodbeDneva[d] ?? []).map((z) => `zgodba ${APP[z.aplikacija].oznaka}: ${z.besedilo}`),
  ];
  md += deli.length
    ? `| **${dan(d)}** | ${deli.join("<br>")} | \`po-dnevih/${path.basename(mapaDneva(d))}/\` |\n`
    : `| ${dan(d)} | brez objave: odgovori na komentarje in sporočila | |\n`;
}
md += `\n📌 = pripni na profil.\n`;
for (const o of podatki.objave) {
  md += `\n---\n\n## <a id="${o.id}"></a>${dan(o.datum)} ob ${ura(o)} · ${VRSTA[o.vrsta]} · ${APP[o.aplikacija].oznaka}\n\n`;
  md += `Steber: ${o.steber}${o.serija ? ` · serija »${o.serija}«` : ""}${o.fiksno ? " · vezano na datum" : ""}${o.pripni ? " · pripni na profil" : ""} · \`po-dnevih/${path.basename(mapaDneva(o.datum))}/${imeObjave(o)}/\`: ${datoteke(o)}\n\n`;
  if (o.video) {
    md += `**Predstavitveni video** iz \`videi/${o.video}/\` (${trajanje(o).toFixed(0)} s, z glasbo), izris: \`node scripts/predstavitve.mjs ${o.video}\`.\n\n`;
  } else if (o.vrsta === "reel") {
    md += `**Prizori** (skupaj ${o.prizori.reduce((a, p) => a + p.trajanje, 0).toFixed(0)} s):\n\n`;
    o.prizori.forEach((p, i) => {
      md += `${i + 1}. ${p.trajanje} s · ${[p.foto ? `📷 ${FOTO[p.foto].opis}` : null, p.naslov ?? p.vprasanje, p.stevilka, p.odgovor, p.besedilo, p.podnaslov, p.cta].filter(Boolean).join(" · ")}\n`;
    });
    md += `\n**Zvok:** naša glasba v ozadju (\`glasba/${glasbaZa(o)}.m4a\`). Pri ročni objavi jo lahko zamenjaš: ${o.zvok}\n\n`;
  } else {
    md += `**Strani:**\n\n`;
    o.strani.forEach((s, i) => {
      md += `${i + 1}. ${[s.foto ? `📷 ${FOTO[s.foto].opis}` : null, s.nadnaslov, s.naslov, s.stevilka, s.podnaslov, s.besedilo, ...(s.tocke ?? []), s.cta].filter(Boolean).join(" · ")}\n`;
    });
    md += "\n";
  }
  md += `**Opis** (v \`opis.txt\`):\n\n\`\`\`text\n${o.opis}\n\n${o.kljucniki.join(" ")}\n\`\`\`\n\n**Nadomestno besedilo (alt):** ${o.alt}\n`;
}
fs.writeFileSync(path.join(mapa, "PLAN.md"), md);
console.log("✓ PLAN.md in po-dnevih/*/NAVODILA.md");
if (manjka.size)
  console.log(
    `\nⓘ Brez lastne fotografije (${manjka.size}, izrisane z nadomestkom iz fotografije.json): ${[...manjka].join(", ")}\n  Fotografijo shrani kot instagram/fotografije/<id>.jpg ali jo prenesi z node scripts/fotografije.mjs`,
  );
