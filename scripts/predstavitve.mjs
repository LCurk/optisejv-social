// Predstavitveni videi aplikacij iz zaslonov (zasloni) z animiranim ozadjem,
// prehodi in glasbo (glasba, scripts/glasba.py).
//   node scripts/predstavitve.mjs            # vsi videi
//   node scripts/predstavitve.mjs studio     # samo en
// Izhod: videi/<ime>/<ime>-9x16.mp4 (Reels, TikTok, Shorts), <ime>-4x5.mp4 (LinkedIn, objava na Instagramu)
// in naslovnica-9x16.jpg / naslovnica-4x5.jpg.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const koren = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const izhod = path.join(koren, "videi");
const def = JSON.parse(fs.readFileSync(path.join(izhod, "predstavitve.json"), "utf8"));
const APP = JSON.parse(
  fs.readFileSync(path.join(koren, "instagram/aplikacije.json"), "utf8"),
);
const PISAVE = "file://" + path.join(koren, "scripts/pisave/pisave.css");
const filter = process.argv[2] ?? "";
// Playwright iz projekta ali globalno nameščen (kot izdelaj.mjs).
let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  const globalno = execFileSync("npm", ["root", "-g"]).toString().trim();
  ({ chromium } = createRequire(path.join(globalno, "x"))("playwright"));
}

const FORMATI = [
  { oznaka: "9x16", w: 1080, h: 1920 },
  { oznaka: "4x5", w: 1080, h: 1350 },
];
const UVOD = 2.4,
  ZASLON = 3.4,
  KONEC = 3.2,
  PREHOD = 0.6;
const PREHODI = ["slideleft", "circleopen", "smoothup", "wipeleft", "radial", "slideup"];

function temnejsa(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const k = (s) =>
    Math.round(((n >> s) & 255) * f)
      .toString(16)
      .padStart(2, "0");
  return "#" + k(16) + k(8) + k(0);
}

function html(w, h, barva, telo) {
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${PISAVE}"><style>
*{margin:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;background:transparent;overflow:hidden}
body{font-family:Manrope,sans-serif;color:#fff;display:flex;flex-direction:column;align-items:center;--a:${barva}}
.oznaka{font:700 26px Manrope;letter-spacing:.18em;background:rgba(255,255,255,.16);padding:12px 26px;border-radius:99px}
h1{font:800 112px/1 Sora,sans-serif;letter-spacing:-.03em}
h2{font:700 54px/1.15 Sora,sans-serif;letter-spacing:-.02em;text-align:center;max-width:900px;text-wrap:balance}
p{font:500 40px/1.35 Manrope;text-align:center;max-width:860px;opacity:.92;text-wrap:balance}
.okvir{background:#fff;border-radius:26px;box-shadow:0 40px 90px rgba(0,0,0,.35);overflow:hidden;display:flex;flex-direction:column}
.okvir .vrh{height:34px;background:#eef0f2;display:flex;gap:10px;align-items:center;padding:0 18px}
.okvir .vrh i{width:13px;height:13px;border-radius:50%;background:#cfd3d8}
.okvir img{display:block;width:100%}
.telefon{background:#111;border-radius:56px;padding:16px;box-shadow:0 40px 90px rgba(0,0,0,.4)}
.telefon img{display:block;width:100%;border-radius:42px}
.url{font:700 46px Sora;background:#fff;color:var(--a);padding:22px 40px;border-radius:99px}
</style></head><body>${telo}</body></html>`;
}

// Prizor: prosojen PNG (okvir in napis), ozadje doda ffmpeg.
function prizorHtml(f, vrsta, podatki, barva, oznaka) {
  const { w, h } = f;
  const visok = h > 1500;
  if (vrsta === "uvod") {
    const [ime, opis] = podatki;
    return html(
      w,
      h,
      barva,
      `<div style="margin:auto;display:flex;flex-direction:column;align-items:center;gap:48px;padding:0 90px">
      <div class="oznaka">${oznaka}</div><h1>${ime}</h1><p>${opis}</p></div>`,
    );
  }
  if (vrsta === "konec") {
    const [cta, url] = podatki;
    return html(
      w,
      h,
      barva,
      `<div style="margin:auto;display:flex;flex-direction:column;align-items:center;gap:56px">
      <div class="oznaka">${oznaka}</div><h2 style="font-size:76px">${cta}</h2><div class="url">${url}</div></div>`,
    );
  }
  const [zaslon, napis] = podatki;
  const slika = "file://" + path.join(koren, "zasloni", zaslon + ".webp");
  const dim = execFileSync("python3", [
    "-c",
    `from PIL import Image;print(*Image.open(${JSON.stringify(slika.slice(7))}).size)`,
  ])
    .toString()
    .trim()
    .split(" ")
    .map(Number);
  const pokoncen = dim[1] > dim[0];
  const zgoraj = visok ? 230 : 110;
  const prostor = h - zgoraj - 220 - (visok ? 380 : 120);
  let naprava;
  if (pokoncen) {
    const sirina = Math.min(560, Math.round(((prostor - 32) * dim[0]) / dim[1]) + 32);
    naprava = `<div class="telefon" style="width:${sirina}px"><img src="${slika}"></div>`;
  } else {
    const sirina = Math.min(w - 60, Math.round(((prostor - 34) * dim[0]) / dim[1]));
    naprava = `<div class="okvir" style="width:${sirina}px"><div class="vrh"><i></i><i></i><i></i></div><img src="${slika}"></div>`;
  }
  return html(
    w,
    h,
    barva,
    `<div style="padding-top:${zgoraj}px;display:flex;flex-direction:column;align-items:center;gap:40px;height:100%">
    <div class="oznaka">${oznaka}</div><h2 style="min-height:124px;display:flex;align-items:center">${napis}</h2>
    <div style="flex:1;display:flex;align-items:${visok && pokoncen ? "flex-start" : "center"};padding-top:20px;padding-bottom:${visok && !pokoncen ? 200 : 0}px">${naprava}</div></div>`,
  );
}

function ff(args) {
  execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], {
    stdio: "inherit",
  });
}

const brskalnik = await chromium.launch();
const stran = await brskalnik.newPage();
const zacasna = fs.mkdtempSync(path.join(izhod, ".tmp-"));
try {
  for (const v of def.videi) {
    if (filter && v.ime !== filter) continue;
    const mapa = path.join(izhod, v.ime);
    fs.mkdirSync(mapa, { recursive: true });
    const prizori = [
      { vrsta: "uvod", podatki: v.uvod, app: v.aplikacija, d: UVOD },
      ...v.zasloni.map((z) => ({
        vrsta: "zaslon",
        podatki: z,
        app: z[2] ?? v.aplikacija,
        d: ZASLON,
      })),
      { vrsta: "konec", podatki: v.konec, app: v.aplikacija, d: KONEC },
    ];
    for (const f of FORMATI) {
      await stran.setViewportSize({ width: f.w, height: f.h });
      const posnetki = [];
      for (const [i, p] of prizori.entries()) {
        const barva = APP[p.app].barva;
        const png = path.join(zacasna, `${v.ime}-${f.oznaka}-${i}.png`);
        const htmlPot = png.replace(/\.png$/, ".html");
        fs.writeFileSync(htmlPot, prizorHtml(f, p.vrsta, p.podatki, barva, APP[p.app].oznaka));
        await stran.goto("file://" + htmlPot, { waitUntil: "networkidle" });
        await stran.evaluate(() => document.fonts.ready);
        await stran.screenshot({ path: png, omitBackground: true });
        if (i === 0) {
          // Naslovnica: prvi prizor na mirnem ozadju.
          ff([
            "-f",
            "lavfi",
            "-i",
            `gradients=s=${f.w}x${f.h}:c0=${barva}:c1=${temnejsa(barva, 0.55)}:x0=0:y0=0:x1=${f.w}:y1=${f.h}:d=1`,
            "-i",
            png,
            "-filter_complex",
            "[0][1]overlay",
            "-frames:v",
            "1",
            "-q:v",
            "3",
            path.join(mapa, `naslovnica-${f.oznaka}.jpg`),
          ]);
        }
        // Ozadje: počasi vrteč se preliv v barvi aplikacije; prizor pride od spodaj in se rahlo približa.
        const mp4 = path.join(zacasna, `${v.ime}-${f.oznaka}-${i}.mp4`);
        const zoom = `scale=w='trunc(${f.w}*(0.95+0.06*min(t/${p.d},1))/2)*2':h=-2:eval=frame`;
        ff([
          "-f",
          "lavfi",
          "-i",
          `gradients=s=${f.w}x${f.h}:c0=${barva}:c1=${temnejsa(barva, 0.5)}:c2=${temnejsa(barva, 0.8)}:n=3:speed=0.012:r=30:d=${p.d}`,
          "-loop",
          "1",
          "-t",
          String(p.d),
          "-r",
          "30",
          "-i",
          png,
          "-filter_complex",
          `[1]format=rgba,${zoom},fade=t=in:st=0:d=0.45:alpha=1[o];[0][o]overlay=x='(W-w)/2':y='(H-h)/2+50*max(0,1-t/0.5)':shortest=1,format=yuv420p`,
          "-c:v",
          "libx264",
          "-preset",
          "medium",
          "-crf",
          "20",
          "-t",
          String(p.d),
          mp4,
        ]);
        posnetki.push({ mp4, d: p.d });
      }
      // Prehodi med prizori.
      const vhodi = posnetki.flatMap((p) => ["-i", p.mp4]);
      let graf = "",
        prej = "[0]",
        cas = 0;
      for (let i = 1; i < posnetki.length; i++) {
        cas += posnetki[i - 1].d - PREHOD;
        const ven = i === posnetki.length - 1 ? "[v]" : `[x${i}]`;
        graf += `${prej}[${i}]xfade=transition=${PREHODI[(i - 1) % PREHODI.length]}:duration=${PREHOD}:offset=${cas.toFixed(2)}${ven};`;
        prej = ven;
      }
      const skupaj = posnetki.reduce((s, p) => s + p.d, 0) - PREHOD * (posnetki.length - 1);
      const glasba = path.join(koren, "glasba", v.glasba + ".m4a");
      ff([
        ...vhodi,
        "-i",
        glasba,
        "-filter_complex",
        graf +
          `[${posnetki.length}]atrim=0:${skupaj.toFixed(2)},afade=t=in:d=0.4,afade=t=out:st=${(skupaj - 1.6).toFixed(2)}:d=1.6,volume=0.9[a]`,
        "-map",
        "[v]",
        "-map",
        "[a]",
        "-c:v",
        "libx264",
        "-preset",
        "medium",
        "-crf",
        "21",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "112k",
        "-movflags",
        "+faststart",
        "-t",
        skupaj.toFixed(2),
        path.join(mapa, `${v.ime}-${f.oznaka}.mp4`),
      ]);
      console.log(`${v.ime}-${f.oznaka}.mp4  ${skupaj.toFixed(1)} s`);
    }
  }
} finally {
  await brskalnik.close();
  fs.rmSync(zacasna, { recursive: true, force: true });
}
