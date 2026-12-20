// Studio TikTok videi: izris iz studio/<mesec>/objave.json (vsebina: studio/vsebina/*.mjs).
// Navpični videi 1080 × 1920 (30 fps, H.264) z glasbo, fotografijami iz resničnega življenja
// (studio/fotografije/) in posnetki zaslonov prave aplikacije Studio (zasloni/studio-*.webp).
//
//   node scripts/studio.mjs vsebina                # iz studio/vsebina/*.mjs napiše studio/<mesec>/objave.json
//   node scripts/studio.mjs 2027-01                # izriše vse videe meseca
//   node scripts/studio.mjs 2027-01 S0105          # samo videi, katerih id se začne s tem
//   node scripts/studio.mjs 2027-01 --nadaljuj     # preskoči že izrisane videe
//   node scripts/studio.mjs 2027-01 --brez-videa   # samo naslovnice, opisi, NAVODILA in PLAN (hiter pregled)
//
// Izhod: tiktok-studio/<mesec>/po-dnevih/<datum>-<dan>/<mapa>/{video.mp4,naslovnica.jpg,opis.txt}, NAVODILA.md, PLAN.md.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const BREZ_VIDEA = args.includes("--brez-videa");
const [mesec = "", filter = ""] = args.filter((a) => !a.startsWith("--"));
const STUDIO = path.join(koren, "studio");
const FOTO_MAPA = path.join(STUDIO, "fotografije");

// ── vsebina → objave.json ───────────────────────────────────────────────────────────────────
if (mesec === "vsebina") {
  const mape = path.join(STUDIO, "vsebina");
  for (const f of fs.readdirSync(mape).filter((x) => /^\d{4}-\d{2}\.mjs$/.test(x))) {
    const m = f.replace(".mjs", "");
    const { default: objave } = await import(pathToFileURL(path.join(mape, f)).href);
    objave.sort((a, b) => (a.datum + a.ura).localeCompare(b.datum + b.ura));
    fs.mkdirSync(path.join(STUDIO, m), { recursive: true });
    fs.writeFileSync(path.join(STUDIO, m, "objave.json"), JSON.stringify({ mesec: m, objave }, null, 1) + "\n");
    console.log(`✓ studio/${m}/objave.json (${objave.length} videov)`);
  }
  process.exit(0);
}

const FOTO = JSON.parse(fs.readFileSync(path.join(FOTO_MAPA, "fotografije.json"), "utf8"));
const { objave } = JSON.parse(fs.readFileSync(path.join(STUDIO, mesec, "objave.json"), "utf8"));
const mapaMeseca = path.join(koren, "tiktok-studio", mesec);
const poDnevih = path.join(mapaMeseca, "po-dnevih");

const BARVA = "#3f5946";
const URL_APP = "studio.optisejv.si";
const STEBRI = {
  lastnica: ["ZA LASTNICO", "#3f5946"],
  instruktor: ["ZA INŠTRUKTORJA", "#2f6b73"],
  stranka: ["ZA STRANKO", "#a4573a"],
  demo: ["DEMO", "#3f5946"],
  nasvet: ["NASVET ZA STUDIO", "#6b5a2e"],
  praznik: ["PRAZNIK", "#8a3d4f"],
  resnica: ["MIT ALI RESNICA", "#4a4a8a"],
  utrinek: ["DAN V STUDIU", "#3f5946"],
  vprasanje: ["ODGOVOR", "#2f6b73"],
};

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const poudari = (s = "") =>
  esc(s)
    .replace(/(\d) (€|%|h\b|s\b)/g, "$1\u00a0$2")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
const ZNAK = `<svg viewBox="0 0 64 64" class="znak"><path d="M46.49 28.12 A15 15 0 1 1 35.88 17.51" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/><circle cx="42.6" cy="21.4" r="4.3" fill="#f0bd4f"/></svg>`;
const PISAVE = "file://" + path.join(koren, "scripts/pisave/pisave.css");
// Fotografija po imenu ali iz zbirke (<id>-1.jpg, <id>-2.jpg ...): zbirka se vrti po videih in prizorih,
// da se isti kader ne ponavlja (izbira je določena z id-jem videa, zato je izris vedno enak).
const ALIAS = { ura: "zvezek", knjiga: "zvezek", stopala: "pilates", dvorana2: "dvorana", zima2: "zima" };
// Rezerva, kadar zbirka z lastnim imenom še nima fotografij.
const REZERVA = { zvezek: "miza", kava: "miza", telefon: "tipkanje", rastline: "recepcija", roze: "pomlad", bozic: "zima", ognjemet: "mesto", denar: "miza", srce: "pomlad", kurent: "vas", pirhi: "potica", skupina: "pilates", raztezanje: "joga", barre: "joga", laptop: "laptop" };
const hash = (s) => {
  let h = 0;
  for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
};
const zbirke = {};
function zbirka(id) {
  id = ALIAS[id] ?? id;
  if (!zbirke[id]) {
    const f = fs.readdirSync(FOTO_MAPA).filter((x) => x === id + ".jpg" || new RegExp(`^${id}-\\d+\\.jpg$`).test(x)).sort();
    zbirke[id] = f.length || !REZERVA[id] ? f : zbirka(REZERVA[id]);
  }
  return zbirke[id];
}
const fotoPot = (datoteka) => path.join(FOTO_MAPA, datoteka);
function izberiFoto(id, seed) {
  const z = zbirka(id);
  if (!z.length) throw new Error(`Manjka fotografija ali zbirka »${id}«`);
  return z[seed % z.length];
}
const zaslonPot = (ime) => path.join(koren, "zasloni", ime + ".webp");
const ZASLON_VELIKOST = {
  "studio-zaslon": [1440, 900],
  "studio-pregled": [1220, 810],
  "studio-urnik": [1220, 814],
  "studio-rezervacije": [436, 930],
  "studio-prisotnost": [436, 930],
};

// Zasloni, ki jih ni na seznamu (npr. portal-<orodje>.webp), dobijo velikost z ffprobe.
function velikostZaslona(ime) {
  if (!ZASLON_VELIKOST[ime]) {
    const r = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", zaslonPot(ime)]).toString().trim().split(",").map(Number);
    ZASLON_VELIKOST[ime] = r;
  }
  return ZASLON_VELIKOST[ime];
}

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:Manrope,Inter,sans-serif;color:#faf7f0;background:var(--bg)}
.p{position:relative;width:1080px;height:1920px;padding:210px 150px 470px 84px;display:flex;flex-direction:column}
.p.gr{background:radial-gradient(120% 80% at 0% 0%,#4d6b58 0%,#3f5946 38%,#1f2e25 100%)}
.p.kr{background:#f4eee2;color:#1f2e25}
.p.tr{background:radial-gradient(120% 80% at 100% 0%,#c9714a 0%,#a4573a 40%,#4b2616 100%)}
.vrh{display:flex;align-items:center;justify-content:space-between;position:relative;z-index:3}
.oznaka{font-family:Sora,sans-serif;font-weight:700;font-size:25px;letter-spacing:.16em;padding:12px 22px;border-radius:999px;background:var(--st);color:#faf7f0;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.znak{width:60px;height:60px;color:#faf7f0}
.kr .znak{color:var(--zel)}
.dno{position:absolute;left:84px;bottom:410px;display:flex;align-items:center;gap:14px;font-family:Sora;font-weight:600;font-size:25px;opacity:.9;z-index:3}
.dno .znak{width:42px;height:42px}
.sredina{flex:1;display:flex;flex-direction:column;justify-content:center;gap:30px;position:relative;z-index:2}
.sredina.zgoraj{justify-content:flex-start;padding-top:50px}
h1{font-family:Sora;font-weight:800;font-size:112px;line-height:1.02;letter-spacing:-.03em;text-wrap:balance}
h2{font-family:Sora;font-weight:700;font-size:70px;line-height:1.07;letter-spacing:-.02em;text-wrap:balance}
em{font-style:normal;color:#f2c76b}
.kr em{color:#3f5946;background:linear-gradient(transparent 62%,rgba(240,189,79,.55) 62%)}
.pod{font-size:42px;line-height:1.3;opacity:.92;max-width:830px}
.bes{font-size:40px;line-height:1.35;opacity:.92;max-width:830px}
.nad{font-family:Sora;font-weight:600;font-size:28px;letter-spacing:.14em;text-transform:uppercase;color:#f2c76b}
.stev{font-family:Sora;font-weight:700;font-size:36px;width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:#f2c76b;color:#1f2e25}
.stev.siroka{width:auto;padding:0 32px;border-radius:42px;font-size:30px;letter-spacing:.08em;align-self:flex-start}
.velika{font-family:Sora;font-weight:800;font-size:200px;line-height:1;letter-spacing:-.05em;color:#f2c76b;font-variant-numeric:tabular-nums}
.velika.srednja{font-size:150px}
ul.sez{list-style:none;display:flex;flex-direction:column;gap:30px;margin-top:10px}
ul.sez li{font-size:46px;line-height:1.25;padding-left:76px;position:relative;font-weight:600}
ul.sez li::before{content:"";position:absolute;left:0;top:.05em;width:50px;height:50px;border-radius:50%;background:#f2c76b url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='%231f2e25' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/32px no-repeat}
ul.sez li.skrit{visibility:hidden}
ul.sez li.minus::before{background:#e48a72 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 6l12 12M18 6L6 18' fill='none' stroke='%23fff' stroke-width='3.2' stroke-linecap='round'/%3E%3C/svg%3E") center/30px no-repeat}
.kart{background:rgba(250,247,240,.96);color:#1f2e25;border-radius:34px;padding:38px 42px;box-shadow:0 30px 70px -20px rgba(0,0,0,.5)}
.kart small{display:block;font-family:Sora;font-weight:700;font-size:26px;letter-spacing:.14em;margin-bottom:12px}
.kart p{font-size:44px;line-height:1.28;font-weight:600}
.kart.pred{background:rgba(250,247,240,.16);color:#faf7f0;border:3px dashed rgba(250,247,240,.45);box-shadow:none}
.kart.pred p{text-decoration:line-through;text-decoration-thickness:3px;opacity:.8}
.kart.po small{color:#3f5946}
.cta-g{display:inline-flex;align-self:flex-start;font-family:Sora;font-weight:700;font-size:44px;background:#f2c76b;color:#1f2e25;padding:28px 44px;border-radius:999px}
.mali{font-size:32px;opacity:.85}
.naprava{position:relative;align-self:center;background:#fff;box-shadow:0 40px 90px -20px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);overflow:hidden}
.naprava.rac{border-radius:26px}
.naprava.tel{border-radius:58px;border:14px solid #15201a;background:#15201a}
.naprava.tel .vsebinaz{border-radius:44px;overflow:hidden}
.vsebinaz{position:relative;overflow:hidden;width:100%;height:100%}
.vsebinaz img{position:absolute;display:block;max-width:none}
.oz{position:absolute;border:6px solid #f0bd4f;border-radius:18px;box-shadow:0 0 0 9999px rgba(10,20,14,.38),0 0 34px 6px rgba(240,189,79,.7)}
.oz.brez-senc{box-shadow:0 0 34px 6px rgba(240,189,79,.7)}
.fbg-t::after{content:"";position:absolute;inset:0}
.temno1{background:linear-gradient(180deg,rgba(8,16,12,.62) 0%,rgba(8,16,12,.5) 45%,rgba(8,16,12,.86) 100%)}
.temno2{background:linear-gradient(180deg,rgba(8,16,12,.72) 0%,rgba(8,16,12,.76) 100%)}
.temno3{background:linear-gradient(180deg,rgba(8,16,12,.35) 0%,rgba(8,16,12,.2) 40%,rgba(8,16,12,.9) 100%)}
.sloj{position:absolute;inset:0;z-index:1}
body.prozoren{background:transparent}
.p.prozoren-p{background:none!important}
.oznaka-zaslon{font-family:Sora;font-weight:700;font-size:30px;background:#f2c76b;color:#1f2e25;padding:12px 24px;border-radius:999px;align-self:center;box-shadow:0 8px 24px rgba(0,0,0,.3)}
`;

function naprava(s) {
  const [sw, sh] = velikostZaslona(s.zaslon);
  const tel = sw < 600;
  const iz = s.izrez ?? [0, 0, sw, sh];
  const [x, y, w, h] = iz;
  const sirina = tel ? Math.round(s.sirina ?? 480) : 846;
  const notr = tel ? sirina - 28 : sirina;
  const faktor = notr / w;
  const vis = Math.round(h * faktor);
  const maxV = s.visina ?? (tel ? 980 : 880);
  const zunaj = tel ? vis + 28 : vis;
  const skaliraj = zunaj > maxV ? maxV / zunaj : 1;
  const okvir = `<div class="naprava ${tel ? "tel" : "rac"}" style="width:${sirina}px;height:${zunaj}px">
    <div class="vsebinaz"><img src="file://${zaslonPot(s.zaslon)}" style="width:${sw * faktor}px;left:${-x * faktor}px;top:${-y * faktor}px">
    ${(s.oz ?? []).map(([ox, oy, ow, oh]) => `<div class="oz ${s.oz.length > 1 ? "brez-senc" : ""}" style="left:${(ox - x) * faktor}px;top:${(oy - y) * faktor}px;width:${ow * faktor}px;height:${oh * faktor}px"></div>`).join("")}
    </div></div>`;
  return skaliraj < 1 ? `<div style="align-self:center;transform:scale(${skaliraj});transform-origin:top center;height:${zunaj * skaliraj}px">${okvir}</div>` : okvir;
}

function vsebina(s, vsiv) {
  switch (s.t) {
    case "hook":
      return `<div class="sredina">${s.nad ? `<p class="nad">${esc(s.nad)}</p>` : ""}<h1>${poudari(s.n)}</h1>${s.p ? `<p class="pod">${poudari(s.p)}</p>` : ""}</div>`;
    case "tocka":
      return `<div class="sredina">${s.st ? `<span class="stev${String(s.st).length > 2 ? " siroka" : ""}">${esc(s.st)}</span>` : ""}<h2>${poudari(s.n)}</h2>${s.b ? `<p class="bes">${poudari(s.b)}</p>` : ""}</div>`;
    case "seznam":
      return `<div class="sredina"><h2>${poudari(s.n)}</h2><ul class="sez">${s.tocke.map((t, i) => `<li class="${i >= vsiv ? "skrit" : ""}${s.minus ? " minus" : ""}">${poudari(t)}</li>`).join("")}</ul></div>`;
    case "stat":
      return `<div class="sredina"><p class="nad">${esc(s.nad ?? "")}</p><p class="velika${String(s.stat).length > 5 ? " srednja" : ""}">${esc(s.stat)}</p><h2>${poudari(s.n)}</h2>${s.b ? `<p class="bes">${poudari(s.b)}</p>` : ""}</div>`;
    case "pp":
      return `<div class="sredina"><div class="kart pred"><small>${esc(s.prejOz ?? "PREJ")}</small><p>${esc(s.prej)}</p></div><p style="font-size:60px;text-align:center;margin:-8px 0">↓</p><div class="kart po"><small>${esc(s.poOz ?? "S STUDIEM")}</small><p>${poudari(s.po)}</p></div></div>`.replace("↓", "&#8595;");
    case "zaslon":
      return `<div class="sredina zgoraj" style="gap:24px"><h2 style="font-size:58px">${poudari(s.n)}</h2>${naprava(s)}${s.b ? `<p class="bes" style="font-size:36px;text-align:center;align-self:center">${poudari(s.b)}</p>` : ""}</div>`;
    case "cta":
      return `<div class="sredina"><h1 style="font-size:98px">${poudari(s.n)}</h1>${s.b ? `<p class="pod">${poudari(s.b)}</p>` : ""}<span class="cta-g">${esc(s.cta ?? URL_APP)}</span><p class="mali">30 dni brezplačno, brez kartice. Demo brez prijave.</p></div>`;
    default:
      throw new Error("Neznan tip prizora: " + s.t);
  }
}

// Prizor → HTML. S fotografijo je ozadje ločeno (premika se v ffmpeg), besedilo je na prozornem sloju.
function stran(s, o, { vsiv = 99, prozoren = false } = {}) {
  const [oz, barvaSt] = STEBRI[o.steber] ?? STEBRI.demo;
  const sFoto = Boolean(s.f);
  const svetlo = s.t === "cta" && !sFoto && s.svetlo;
  const podlaga = sFoto ? `prozoren-p` : svetlo ? "kr" : s.tema === "terakota" ? "tr" : "gr";
  const temnost = sFoto ? `<div class="sloj ${s.t === "hook" ? "temno1" : s.t === "zaslon" || s.t === "seznam" || s.t === "stat" ? "temno2" : "temno3"}"></div>` : "";
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${PISAVE}"><style>:root{--st:${barvaSt};--zel:${BARVA};--bg:${prozoren ? "transparent" : "#1f2e25"}}${CSS}</style></head>
<body class="${prozoren ? "prozoren" : ""}"><div class="p ${podlaga}">${prozoren ? "" : temnost}<div class="vrh"><span class="oznaka">${esc(oz)}</span>${ZNAK}</div>${vsebina(s, vsiv)}<div class="dno">${ZNAK}<span>${URL_APP}</span></div></div></body></html>`;
}
// Prozorni sloj (prekrivni): temnost je v samem prekrivniku, da se fotografija vidi skozi.
function stranPrekrivna(s, o, vsiv) {
  let h = stran(s, o, { vsiv, prozoren: true });
  const razred = s.t === "hook" ? "temno1" : s.t === "zaslon" || s.t === "seznam" || s.t === "stat" ? "temno2" : "temno3";
  return h.replace('<div class="vrh">', `<div class="sloj ${razred}"></div><div class="vrh">`);
}

// ── izris ───────────────────────────────────────────────────────────────────────────────────
let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  const g = execFileSync("npm", ["root", "-g"]).toString().trim();
  ({ chromium } = createRequire(path.join(g, "x"))("playwright"));
}
const brskalnik = await chromium.launch();
const page = await brskalnik.newPage();
await page.setViewportSize({ width: 1080, height: 1920 });

async function slika(html, datoteka, prozorno = false) {
  const tmp = datoteka.replace(/\.\w+$/, ".html");
  fs.writeFileSync(tmp, html);
  await page.goto("file://" + tmp, { waitUntil: "networkidle" });
  const ok = await page.evaluate(async () => {
    await Promise.all([document.fonts.load("700 40px Sora", "čšž"), document.fonts.load("600 40px Manrope", "čšž")]);
    await document.fonts.ready;
    return [...document.images].every((i) => i.complete && i.naturalWidth > 0);
  });
  if (!ok) throw new Error("Slika se ni naložila: " + datoteka);
  await page.screenshot(datoteka.endsWith(".jpg") ? { path: datoteka, type: "jpeg", quality: 90 } : { path: datoteka, omitBackground: prozorno });
  fs.rmSync(tmp);
}

const OZ_W = 1240, OZ_H = 2204, FPS = 30;
const T_PREHOD = 0.18;
const TRAJANJE = { hook: 3.2, tocka: 4.8, seznam: 1.7, stat: 4.2, pp: 5.2, zaslon: 6, cta: 5 };

// Prizori z razkrivanjem (seznam) se razširijo v korake.
function korake(o) {
  const izhod = [];
  for (const s of o.prizori) {
    if (s.t === "seznam") {
      const n = s.tocke.length;
      for (let k = 1; k <= n; k++)
        izhod.push({ ...s, vsiv: k, d: k === n ? (s.d ?? 3.2) : (s.dt ?? TRAJANJE.seznam) });
    } else izhod.push({ ...s, d: s.d ?? TRAJANJE[s.t] ?? 4 });
  }
  // Video naj traja vsaj 31 s (največ 50 % počasneje), da ima gledalec čas prebrati besedilo.
  const skupaj = izhod.reduce((a, p) => a + p.d, 0);
  if (skupaj < 31) {
    const k = Math.min(1.9, 31 / skupaj);
    for (const p of izhod) p.d = Math.round(p.d * k * 10) / 10;
  }
  return izhod;
}

function ffmpegVideo(prizori, glasba, izhod, tmp) {
  const a = ["-y", "-loglevel", "error"];
  const f = [];
  let vhod = 0;
  let skupaj = 0;
  prizori.forEach((p, i) => {
    const d = p.d + T_PREHOD;
    const n = Math.round(d * FPS);
    if (p.foto) {
      const b = vhod++, ov = vhod++;
      a.push("-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", p.foto);
      a.push("-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", p.slika);
      const fx = (1.7 + i * 0.37).toFixed(2), fy = (2.3 + i * 0.29).toFixed(2);
      const rast = `trunc(${OZ_W}*(1+${p.zoomNavzdol ? "0.07-0.07" : "0.07"}*t/${d.toFixed(2)})/2)*2`;
      const fokus = p.fokus ?? 0.5;
      const x = `(iw-1080)*${fokus}+14*sin(2*PI*t/${fx})+5*sin(2*PI*t*1.9)+2*sin(2*PI*t*7)`;
      const y = `(ih-1920)/2+12*cos(2*PI*t/${fy})+4*sin(2*PI*t*2.3)+2*cos(2*PI*t*6.1)`;
      f.push(
        `[${b}:v]scale=${OZ_W}:${OZ_H}:force_original_aspect_ratio=increase,crop=${OZ_W}:${OZ_H}:x='(iw-${OZ_W})*${fokus}':y='(ih-${OZ_H})/2',` +
          `scale=w='${rast}':h=-2:eval=frame,crop=1080:1920:x='${x}':y='${y}',setsar=1,noise=alls=8:allf=t+u,eq=saturation=0.97:contrast=1.03,vignette=PI/5[bg${i}]`,
      );
      f.push(`[bg${i}][${ov}:v]overlay=0:0,fps=${FPS},trim=end_frame=${n},format=yuv420p[v${i}]`);
    } else {
      const v = vhod++;
      a.push("-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", p.slika);
      const z = p.t === "hook" ? 0.07 : 0.04;
      f.push(`[${v}:v]scale=w='trunc(1080*(1+${z}*t/${d.toFixed(2)})/2)*2':h=-2:eval=frame,crop=1080:1920,fps=${FPS},trim=end_frame=${n},setsar=1,format=yuv420p[v${i}]`);
    }
  });
  let prej = "v0", odmik = 0;
  for (let i = 1; i < prizori.length; i++) {
    odmik += prizori[i - 1].d;
    f.push(`[${prej}][v${i}]xfade=transition=${prizori[i].prehod ?? "fade"}:duration=${T_PREHOD}:offset=${odmik.toFixed(2)}[x${i}]`);
    prej = `x${i}`;
  }
  skupaj = prizori.reduce((s, p) => s + p.d, 0) + T_PREHOD;
  const tihi = path.join(tmp, "tih.mp4");
  a.push("-filter_complex", f.join(";"), "-map", `[${prej}]`, "-c:v", "libx264", "-preset", "medium", "-crf", "26", "-pix_fmt", "yuv420p", "-r", String(FPS), tihi);
  execFileSync("ffmpeg", a, { stdio: "inherit" });
  // Glasba: izbrana podlaga, mehak začetek in konec, tiho v ozadju (-20 LUFS), AAC 112 kb/s.
  const pot = path.join(koren, "glasba", glasba + ".m4a");
  const zacetek = ((o_hash(izhod) % 20) + 1) * 1.5; // vsak video začne drugje v podlagi
  execFileSync("ffmpeg", [
    "-v", "error", "-y", "-i", tihi, "-stream_loop", "-1", "-ss", String(zacetek), "-i", pot,
    "-filter_complex", `[1:a]atrim=0:${skupaj.toFixed(2)},asetpts=N/SR/TB,afade=t=in:d=0.4,afade=t=out:st=${Math.max(0, skupaj - 1.4).toFixed(2)}:d=1.4,loudnorm=I=-20:TP=-2:LRA=7,aresample=48000[a]`,
    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "112k", "-ac", "2", "-t", skupaj.toFixed(2), "-movflags", "+faststart", izhod,
  ], { stdio: "inherit" });
  return skupaj;
}
function o_hash(s) {
  let h = 0;
  for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

const DNI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
const DNI_V = DNI.map((d) => d[0].toUpperCase() + d.slice(1));
const dd = (d) => new Date(d + "T12:00:00Z");
const dan = (d) => `${DNI[dd(d).getUTCDay()]} ${dd(d).getUTCDate()}. ${dd(d).getUTCMonth() + 1}.`;
const mapaDneva = (d) => path.join(poDnevih, `${d}-${DNI[dd(d).getUTCDay()]}`);

function avtorstvo(o) {
  const ids = new Set((o.datoteke ?? []).map((d) => d.replace(/\.jpg$/, "")));
  const v = [...ids].map((i) => FOTO[i]).filter((x) => x?.avtor && x.licenca && !/^(cc0|pdm|public domain)$/i.test(x.licenca)).map((x) => `📷 ${x.avtor}, ${x.licenca}`);
  return v.length ? "\n\n" + [...new Set(v)].join("\n") : "";
}

// Prizori z izbranimi fotografijami (za vse videe vnaprej, da so opisi in navodila vedno enaki).
function pripravi(o) {
  const kor = korake(o);
  // Vsak prizor dobi svojo datoteko iz zbirke; ista zbirka v istem videu ne ponovi kadra.
  const uporabljene = {};
  for (const s of kor) {
    if (!s.f) continue;
    const k = (uporabljene[s.f] = (uporabljene[s.f] ?? -1) + 1);
    s.dat = s.dat ?? izberiFoto(s.f, hash(o.id) + k * 3 + (s.vsiv ? 0 : 0));
  }
  // seznam: koraki razkrivanja imajo isto fotografijo (s.dat se podeduje iz prvega koraka)
  for (let i = 1; i < kor.length; i++) if (kor[i].t === "seznam" && kor[i - 1].t === "seznam" && kor[i].n === kor[i - 1].n) kor[i].dat = kor[i - 1].dat;
  o.kor = kor;
  o.datoteke = [...new Set(kor.filter((s) => s.dat).map((s) => s.dat))];
}
for (const o of objave) pripravi(o);
const opisBesedilo = (o) => `${o.opis}\n\n${o.kljucniki.join(" ")}${avtorstvo(o)}\n`;
fs.mkdirSync(poDnevih, { recursive: true });
const trajanja = {};
for (const o of objave) {
  const cilj = path.join(mapaDneva(o.datum), o.mapa);
  if (!o.id.startsWith(filter)) {
    trajanja[o.id] = null;
    continue;
  }
  if (args.includes("--nadaljuj") && fs.existsSync(path.join(cilj, "opis.txt")) && fs.existsSync(path.join(cilj, "video.mp4"))) {
    trajanja[o.id] = null;
    continue;
  }
  fs.rmSync(cilj, { recursive: true, force: true });
  fs.mkdirSync(cilj, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(cilj, ".t-"));
  const kor = o.kor;
  const prvi = kor[0];
  if (prvi.f) {
    const bg = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0}html,body{width:1080px;height:1920px;overflow:hidden}body{background:url('file://${fotoPot(prvi.dat)}') ${Math.round((prvi.fokus ?? 0.5) * 100)}% 50%/cover}</style></head><body></body></html>`;
    await slika(bg, path.join(cilj, "naslovnica.jpg"));
    // prekrivnik na fotografijo: skupna slika iz dveh plasti
    const b2 = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${PISAVE}"><style>:root{--st:${(STEBRI[o.steber] ?? STEBRI.demo)[1]};--zel:${BARVA};--bg:#1f2e25}${CSS}.zadaj{position:absolute;inset:0;background:url('file://${fotoPot(prvi.dat)}') ${Math.round((prvi.fokus ?? 0.5) * 100)}% 50%/cover}</style></head><body><div class="zadaj"></div>${stranPrekrivna(prvi, o, 99).match(/<body[^>]*>([\s\S]*)<\/body>/)[1]}</body></html>`;
    await slika(b2, path.join(cilj, "naslovnica.jpg"));
  } else await slika(stran(prvi, o), path.join(cilj, "naslovnica.jpg"));

  if (!BREZ_VIDEA) {
    const pr = [];
    for (const [i, s] of kor.entries()) {
      const ime = path.join(tmp, String(i + 1).padStart(2, "0"));
      const p = { d: s.d, t: s.t, prehod: s.prehod, fokus: s.fokus };
      if (s.f) {
        p.foto = fotoPot(s.dat);
        p.slika = ime + ".png";
        await slika(stranPrekrivna(s, o, s.vsiv), p.slika, true);
      } else {
        p.slika = ime + ".png";
        await slika(stran(s, o, { vsiv: s.vsiv }), p.slika);
      }
      pr.push(p);
    }
    trajanja[o.id] = ffmpegVideo(pr, o.glasba ?? "studio-jutro", path.join(cilj, "video.mp4"), tmp);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.writeFileSync(path.join(cilj, "opis.txt"), opisBesedilo(o));
  console.log("✓", o.id, o.naslov ?? "");
}
await brskalnik.close();

// ── NAVODILA.md po dnevih in PLAN.md ────────────────────────────────────────────────────────
const poDnevu = {};
for (const o of objave) (poDnevu[o.datum] ??= []).push(o);
const trajanjeObjave = (o) => {
  const v = path.join(mapaDneva(o.datum), o.mapa, "video.mp4");
  if (fs.existsSync(v))
    return Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v]).toString());
  return korake(o).reduce((s, p) => s + p.d, 0);
};
for (const [d, v] of Object.entries(poDnevu)) {
  const x = dd(d);
  let t = `# ${DNI_V[x.getUTCDay()]}, ${x.getUTCDate()}. ${x.getUTCMonth() + 1}. ${x.getUTCFullYear()}\n\nDanes: ${v.map((o) => `video ob ${o.ura}`).join(", ")}.\n`;
  for (const o of v) {
    t += `\n## ${o.ura} · ${STEBRI[o.steber][0]}${o.praznik ? ` · ${o.praznik}` : ""}\n\n**${o.naslov}** · mapa \`${o.mapa}/\`\n\n`;
    t += `1. TikTok → **+** → **Naloži** → izberi \`${o.mapa}/video.mp4\` (${trajanjeObjave(o).toFixed(0)} s).\n`;
    t += `2. **Zvok:** video ima našo glasbo v ozadju (\`${o.glasba}\`, brez avtorskih pravic). Pri ročni objavi jo lahko utišaš in dodaš priljubljen zvok.\n`;
    t += `3. **Naslovnica:** »Uredi naslovnico« → izberi prvi kader.\n4. **Opis:** kopiraj iz \`${o.mapa}/opis.txt\` (spodaj je isto).\n5. Objavi ob ${o.ura}. Isti video lahko objaviš še kot Instagram Reel in YouTube Short.\n6. Prvo uro odgovarjaj na komentarje.\n\n`;
    t += `**Opis:**\n\n\`\`\`text\n${opisBesedilo(o).trim()}\n\`\`\`\n`;
  }
  fs.mkdirSync(mapaDneva(d), { recursive: true });
  fs.writeFileSync(path.join(mapaDneva(d), "NAVODILA.md"), t);
}
let md = `# TikTok Studio · ${mesec}\n\nPrikaz za pilates, joga in barre studie: aplikacija **Studio** (studio.optisejv.si). Ustvarjeno iz \`studio/${mesec}/objave.json\` z \`node scripts/studio.mjs ${mesec}\`. Ne urejaj ročno: popravi vsebino v \`studio/vsebina/${mesec}.mjs\`, zaženi \`node scripts/studio.mjs vsebina\` in izris znova.\n\n`;
md += `**Kako uporabljaš:** vsak dan odpri \`po-dnevih/<datum>-<dan>/\` in sledi \`NAVODILA.md\` (ura, datoteka, opis za kopiranje).\n\n## Vse objave\n\n| Dan | Ura | Steber | Video | Trajanje |\n| --- | --- | --- | --- | --- |\n`;
for (const o of objave)
  md += `| ${dan(o.datum)}${o.praznik ? ` · ${o.praznik}` : ""} | ${o.ura} | ${STEBRI[o.steber][0]} | [${o.naslov}](#${o.id}) | ${trajanjeObjave(o).toFixed(0)} s |\n`;
for (const o of objave) {
  md += `\n---\n\n## <a id="${o.id}"></a>${dan(o.datum)} ob ${o.ura} · ${o.naslov}\n\nSteber: ${STEBRI[o.steber][0]}${o.praznik ? ` · ${o.praznik}` : ""} · glasba \`${o.glasba}\` · \`po-dnevih/${path.basename(mapaDneva(o.datum))}/${o.mapa}/\`\n\n**Prizori:**\n\n`;
  korake(o).filter((s, i, a) => !(s.t === "seznam" && s.vsiv < s.tocke.length)).forEach((s, i) => {
    md += `${i + 1}. ${s.d.toFixed(1)} s · ${s.f ? `📷 ${FOTO[s.f]?.opis} · ` : ""}${s.zaslon ? `🖥️ ${s.zaslon} · ` : ""}${[s.nad, s.n, s.stat, s.prej, s.po, ...(s.tocke ?? []), s.b, s.p, s.cta].filter(Boolean).join(" · ")}\n`;
  });
  md += `\n**Opis:**\n\n\`\`\`text\n${o.opis}\n\n${o.kljucniki.join(" ")}\n\`\`\`\n`;
}
fs.writeFileSync(path.join(mapaMeseca, "PLAN.md"), md);
console.log(`✓ ${objave.length} objav, PLAN.md in NAVODILA.md`);
