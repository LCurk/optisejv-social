// YouTube videi (dolgi, 16:9) in Shorts/TikTok (navpični) za vodnike in orodja na portal.optisejv.si/studio.
// Vsebina: studio/vsebina/youtube.mjs (dejstva s strani portala).
//
//   node scripts/studio-yt.mjs vsebina              # napiše studio/youtube-shorts/objave.json (kratki videi), PLAN-dolgi in razpored
//   node scripts/studio.mjs youtube-shorts          # izris kratkih videov (isti izrisovalnik kot TikTok Studio)
//   node scripts/studio-yt.mjs dolgi [slug]         # izris dolgih videov 1920 × 1080 v youtube-studio/<št>-<slug>/
//   node scripts/studio-yt.mjs dolgi --brez-videa   # samo naslovnice, opisi, PLAN.md in razpored.csv
//
// Dolgi video: kavelj, težava, točke, primer s številkami, vprašanja, zaslon aplikacije, poziv. Glasba v ozadju, podnapisi so v sliki.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { C, H, ST, T, V, Z } from "../studio/vsebina/_pomoc.mjs";

const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const BREZ_VIDEA = args.includes("--brez-videa");
const [nacin = "", filter = ""] = args.filter((a) => !a.startsWith("--"));
const STUDIO = path.join(koren, "studio");
const FOTO_MAPA = path.join(STUDIO, "fotografije");
const { items, url } = await import(pathToFileURL(path.join(STUDIO, "vsebina/youtube.mjs")).href);

// Vrstni red objave: najprej vodnik in najbolj uporabne teme, nato ostalo. Dolgi video je v torek ob 17.00, kratki dan zatem ob 19.00.
const VRSTNI_RED = [
  "vodenje-pilates-studia", "manj-neprihodov-na-vadbe", "kalkulator-cene-paketa", "urnik-brez-prekrivanj", "pravila-odpovedi-rezervacije",
  "kalkulator-izplacila-instruktorja", "paketi-in-karte-za-vadbe", "kalkulator-zasedenosti-urnika", "nadomescanje-instruktorja",
  "generator-pravil-odpovedi", "kalkulator-tocke-preloma-studia", "obracun-ur-instruktorjev", "rezervacije-whatsapp-ali-aplikacija",
  "kalkulator-cene-individualne-ure", "zadrzevanje-strank-studia", "modeli-placila-instruktorjev", "kalkulator-veljavnosti-paketa",
  "prva-vadba-nove-stranke", "pridobivanje-novih-strank-studia", "generator-opisa-vadbe", "evidenca-delovnega-casa-v-studiu",
  "vprasalnik-o-zdravju-vadecih", "mindbody-alternativa",
];
const START = "2026-12-22"; // torek
const dodaj = (d, n) => new Date(Date.parse(d + "T12:00:00Z") + n * 86400000).toISOString().slice(0, 10);
const razvrsti = VRSTNI_RED.map((s, i) => {
  const it = items.find((x) => x.slug === s);
  if (!it) throw new Error("Manjka " + s);
  return { ...it, st: String(i + 1).padStart(2, "0"), datumD: dodaj(START, i * 7), datumK: dodaj(START, i * 7 + 1) };
});
if (razvrsti.length !== items.length) throw new Error("Vrstni red ne pokriva vseh vsebin");
const povezava = (it) => (it.vrsta === "orodje" ? url.orodje(it.slug) : it.vrsta === "clanek" ? url.clanek(it.slug) : url.vodnik());
const VRSTA = { orodje: "Brezplačno orodje", clanek: "Članek", vodnik: "Vodnik" };
const DNI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
const FOTO = JSON.parse(fs.readFileSync(path.join(FOTO_MAPA, "fotografije.json"), "utf8"));

// ── kratki videi → studio/youtube-shorts/objave.json ────────────────────────────────────────
function kratek(it) {
  const f = it.foto;
  const pr = [H(it.hook, it.hookPod, f, { nad: VRSTA[it.vrsta].toUpperCase() })];
  it.t.forEach(([n, b], i) => pr.push(T(String(i + 1), n, b, i === 1 ? "dvorana" : f)));
  if (it.stat) pr.push(ST(it.stat.v, it.stat.n, it.stat.b, it.stat.nad, f));
  if (it.vrsta === "orodje") pr.push(Z(`portal-${it.slug}`, "Orodje na portalu", "Vpiši svoje številke. Brez prijave.", null, []));
  else pr.push(Z(it.zaslon.z, it.zaslon.n, it.zaslon.b, it.zaslon.izrez, it.zaslon.oz ?? []));
  pr.push(C(it.vrsta === "orodje" ? "Izračunaj za svoj studio" : "Preberi celoten članek", `Portal OptiSejv, razdelek Studio: ${it.slug.replace(/-/g, " ")}`, { cta: "portal.optisejv.si/studio" }));
  const opis = `${it.hook.replace(/\*/g, "")} ${it.tezava} ${VRSTA[it.vrsta]} na portalu OptiSejv: ${povezava(it)}\nStudio za pilates, jogo in barre: studio.optisejv.si, 30 dni brezplačno, brez kartice.`;
  return V(it.datumK, "19:00", it.steber, it.naslov.split(":")[0], it.glasba, pr, opis, [...it.kljucniki, "#optisejv", "#shorts"], { povezava: povezava(it), vrsta: it.vrsta });
}
if (nacin === "vsebina") {
  const ob = razvrsti.map(kratek);
  fs.mkdirSync(path.join(STUDIO, "youtube-shorts"), { recursive: true });
  fs.writeFileSync(path.join(STUDIO, "youtube-shorts/objave.json"), JSON.stringify({ mesec: "youtube-shorts", objave: ob }, null, 1) + "\n");
  console.log(`✓ studio/youtube-shorts/objave.json (${ob.length} kratkih videov)`);
  if (!BREZ_VIDEA) process.exit(0);
}

// ── dolgi videi ─────────────────────────────────────────────────────────────────────────────
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const poudari = (s = "") => esc(s).replace(/(\d) (€|%|h\b|min\b)/g, "$1\u00a0$2").replace(/\*(.+?)\*/g, "<em>$1</em>");
const hash = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0);
const PISAVE = "file://" + path.join(koren, "scripts/pisave/pisave.css");
const ZNAK = `<svg viewBox="0 0 64 64" class="znak"><path d="M46.49 28.12 A15 15 0 1 1 35.88 17.51" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/><circle cx="42.6" cy="21.4" r="4.3" fill="#f0bd4f"/></svg>`;
const REZERVA = { zvezek: "miza", kava: "miza", telefon: "tipkanje", rastline: "recepcija", roze: "pomlad", bozic: "zima", ognjemet: "mesto", denar: "miza", srce: "pomlad", kurent: "vas", pirhi: "potica", skupina: "pilates", raztezanje: "joga", barre: "joga" };
const zbirke = {};
function zbirka(id) {
  if (!zbirke[id]) {
    const f = fs.readdirSync(FOTO_MAPA).filter((x) => x === id + ".jpg" || new RegExp(`^${id}-\\d+\\.jpg$`).test(x)).sort();
    zbirke[id] = f.length || !REZERVA[id] ? f : zbirka(REZERVA[id]);
  }
  return zbirke[id];
}
const izberi = (id, seed) => {
  const z = zbirka(id);
  if (!z.length) throw new Error("Manjka zbirka " + id);
  return z[seed % z.length];
};
const DRUGE = ["pilates", "joga", "reformer", "dvorana", "recepcija", "jutro", "voda"];
const velikost = (ime) => execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", path.join(koren, "zasloni", ime + ".webp")]).toString().trim().split(",").map(Number);

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1920px;height:1080px;overflow:hidden}
body{font-family:Manrope,Inter,sans-serif;color:#faf7f0;background:var(--bg)}
.p{position:relative;width:1920px;height:1080px;padding:92px 130px 110px 130px;display:flex;flex-direction:column}
.p.gr{background:radial-gradient(120% 90% at 0% 0%,#4d6b58 0%,#3f5946 40%,#1f2e25 100%)}
.p.tr{background:radial-gradient(120% 90% at 100% 0%,#c9714a 0%,#a4573a 40%,#4b2616 100%)}
.p.prozoren-p{background:none}
.sloj{position:absolute;inset:0;z-index:1}
.t1{background:linear-gradient(90deg,rgba(8,16,12,.86) 0%,rgba(8,16,12,.62) 52%,rgba(8,16,12,.25) 100%)}
.t2{background:linear-gradient(90deg,rgba(8,16,12,.9) 0%,rgba(8,16,12,.76) 100%)}
.vrh{display:flex;align-items:center;justify-content:space-between;position:relative;z-index:3}
.oznaka{font-family:Sora,sans-serif;font-weight:700;font-size:24px;letter-spacing:.16em;padding:12px 24px;border-radius:999px;background:var(--st);color:#faf7f0;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.znak{width:58px;height:58px;color:#faf7f0}
.dno{position:absolute;left:130px;bottom:48px;display:flex;align-items:center;gap:14px;font-family:Sora;font-weight:600;font-size:24px;opacity:.9;z-index:3}
.dno .znak{width:40px;height:40px}
.pr{position:absolute;left:0;bottom:0;height:8px;background:#f2c76b;z-index:4}
.sredina{flex:1;display:flex;flex-direction:column;justify-content:center;gap:28px;position:relative;z-index:2;max-width:1180px}
h1{font-family:Sora;font-weight:800;font-size:104px;line-height:1.04;letter-spacing:-.03em;text-wrap:balance}
h2{font-family:Sora;font-weight:700;font-size:70px;line-height:1.08;letter-spacing:-.02em;text-wrap:balance}
em{font-style:normal;color:#f2c76b}
.pod{font-size:44px;line-height:1.32;opacity:.93;max-width:1100px}
.bes{font-size:46px;line-height:1.36;opacity:.95;max-width:1180px}
.nad{font-family:Sora;font-weight:600;font-size:28px;letter-spacing:.14em;text-transform:uppercase;color:#f2c76b}
.stev{font-family:Sora;font-weight:700;font-size:38px;min-width:88px;height:88px;padding:0 26px;border-radius:44px;display:inline-grid;place-items:center;background:#f2c76b;color:#1f2e25;align-self:flex-start}
.tab{display:flex;flex-direction:column;gap:14px;margin-top:6px;max-width:1300px}
.vr{display:flex;justify-content:space-between;align-items:baseline;gap:40px;padding:14px 30px;border-radius:20px;background:rgba(250,247,240,.1);font-size:40px;font-weight:600}
.vr b{font-family:Sora;font-weight:800;color:#f2c76b;font-size:44px;white-space:nowrap}
.vr.skrit{visibility:hidden}
.vr.zadnja{background:rgba(242,199,107,.2);outline:3px solid #f2c76b}
.vpr{font-family:Sora;font-weight:700;font-size:64px;line-height:1.12}
.odg{font-size:50px;line-height:1.35;max-width:1250px}
.dva{display:flex;gap:70px;align-items:center;flex:1;position:relative;z-index:2}
.dva .levo{flex:0 0 640px;display:flex;flex-direction:column;gap:26px}
.dva .levo h2{font-size:62px}
.dva .levo .bes{font-size:40px}
.naprava{position:relative;background:#fff;box-shadow:0 40px 90px -20px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);overflow:hidden}
.naprava.rac{border-radius:22px}
.naprava.tel{border-radius:50px;border:12px solid #15201a;background:#15201a}
.naprava.tel .vz{border-radius:38px}
.vz{position:relative;overflow:hidden;width:100%;height:100%}
.vz img{position:absolute;display:block;max-width:none}
.oz{position:absolute;border:5px solid #f0bd4f;border-radius:14px;box-shadow:0 0 0 9999px rgba(10,20,14,.38),0 0 30px 6px rgba(240,189,79,.7)}
.oz.brez{box-shadow:0 0 30px 6px rgba(240,189,79,.7)}
.cta-g{display:inline-flex;align-self:flex-start;font-family:Sora;font-weight:700;font-size:48px;background:#f2c76b;color:#1f2e25;padding:26px 48px;border-radius:999px}
.mali{font-size:32px;opacity:.88}
`;

function naprava2(s, maxW, maxH) {
  const [sw, sh] = velikost(s.zaslon);
  const tel = sw < 600;
  const [x, y, w, h] = s.izrez ?? [0, 0, sw, sh];
  const rob = tel ? 24 : 0;
  const f = Math.min((maxW - rob) / w, (maxH - rob) / h);
  const W = Math.round(w * f) + rob, Hh = Math.round(h * f) + rob;
  return `<div class="naprava ${tel ? "tel" : "rac"}" style="width:${W}px;height:${Hh}px;flex:none"><div class="vz"><img src="file://${path.join(koren, "zasloni", s.zaslon + ".webp")}" style="width:${sw * f}px;left:${-x * f}px;top:${-y * f}px">
    ${(s.oz ?? []).map(([ox, oy, ow, oh]) => `<div class="oz ${s.oz.length > 1 ? "brez" : ""}" style="left:${(ox - x) * f}px;top:${(oy - y) * f}px;width:${ow * f}px;height:${oh * f}px"></div>`).join("")}</div></div>`;
}

function vsebinaDolgi(s) {
  switch (s.t) {
    case "hook":
      return `<div class="sredina"><p class="nad">${esc(s.nad)}</p><h1>${poudari(s.n)}</h1>${s.p ? `<p class="pod">${poudari(s.p)}</p>` : ""}</div>`;
    case "tezava":
      return `<div class="sredina"><p class="nad">Težava</p><h2>${poudari(s.n)}</h2></div>`;
    case "tocka":
      return `<div class="sredina">${s.st ? `<span class="stev">${esc(s.st)}</span>` : ""}<h2>${poudari(s.n)}</h2><p class="bes">${poudari(s.b)}</p></div>`;
    case "primer":
      return `<div class="sredina"><p class="nad">${esc(s.nad)}</p><div class="tab">${s.vrstice.map(([a, b], i) => `<div class="vr${i >= s.vsiv ? " skrit" : ""}${i === s.vsiv - 1 && s.vsiv === s.vrstice.length ? " zadnja" : ""}"><span>${poudari(a)}</span><b>${esc(b)}</b></div>`).join("")}</div>${s.sklep && s.vsiv === s.vrstice.length ? `<p class="mali">${esc(s.sklep)}</p>` : ""}</div>`;
    case "faq":
      return `<div class="sredina"><p class="nad">Pogosto vprašanje</p><p class="vpr">${poudari(s.q)}</p><p class="odg">${poudari(s.a)}</p></div>`;
    case "zaslon":
      return `<div class="dva"><div class="levo"><p class="nad">${esc(s.nad ?? "V praksi")}</p><h2>${poudari(s.n)}</h2><p class="bes">${poudari(s.b)}</p></div>${naprava2(s, 1000, 780)}</div>`;
    case "cta":
      return `<div class="sredina"><h1 style="font-size:92px">${poudari(s.n)}</h1><p class="pod">${poudari(s.b)}</p><span class="cta-g">${esc(s.cta)}</span><p class="mali">Studio: 30 dni brezplačno, brez kartice. Demo brez prijave na studio.optisejv.si.</p></div>`;
  }
}
const STEBRI = { lastnica: ["ZA LASTNICO", "#3f5946"], instruktor: ["ZA INŠTRUKTORJA", "#2f6b73"], stranka: ["ZA STRANKO", "#a4573a"], nasvet: ["NASVET ZA STUDIO", "#6b5a2e"], resnica: ["MIT ALI RESNICA", "#4a4a8a"], vprasanje: ["ODGOVOR", "#2f6b73"] };
function stranD(s, it, { prozoren = false, napredek = 0 } = {}) {
  const [oz, bar] = STEBRI[it.steber] ?? STEBRI.nasvet;
  const sFoto = Boolean(s.f);
  const sloj = sFoto ? `<div class="sloj ${s.t === "hook" ? "t1" : "t2"}"></div>` : "";
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${PISAVE}"><style>:root{--st:${bar};--bg:${prozoren ? "transparent" : "#1f2e25"}}${CSS}</style></head>
<body><div class="p ${sFoto ? "prozoren-p" : s.tema === "terakota" ? "tr" : "gr"}">${sloj}<div class="vrh"><span class="oznaka">${esc(oz)}</span>${ZNAK}</div>${vsebinaDolgi(s)}<div class="dno">${ZNAK}<span>portal.optisejv.si/studio</span></div></div></body></html>`;
}

// Prizori dolgega videa iz vsebine. Trajanje glede na število besed (branje ~2,3 besede na sekundo).
const besede = (...x) => x.filter(Boolean).join(" ").split(/\s+/).length;
const trajanje = (min, ...x) => Math.round(Math.max(min, 2.6 + besede(...x) / 2.3) * 10) / 10;
function prizoriDolgi(it) {
  const f = (k) => (k % 2 === 0 ? it.foto : DRUGE[(hash(it.slug) + k) % DRUGE.length]);
  const p = [];
  const dod = (s, poglavje) => p.push({ ...s, poglavje });
  dod({ t: "hook", nad: VRSTA[it.vrsta], n: it.hook, p: it.hookPod, f: it.foto, d: 6 }, "Uvod");
  dod({ t: "tezava", n: it.tezava, f: f(1), d: trajanje(6, it.tezava) }, "Težava");
  it.tocke.forEach(([n, b], i) => {
    const naslov = n.replace(/^\d+\.\s*/, "");
    dod({ t: "tocka", st: /^\d+\./.test(n) ? n.match(/^\d+/)[0] : String(i + 1), n: naslov, b, f: i % 2 ? undefined : f(i + 2), d: trajanje(7, n, b) }, naslov);
  });
  if (it.primer) {
    const n = it.primer.vrstice.length;
    for (let k = 1; k <= n; k++) p.push({ t: "primer", nad: it.primer.n, vrstice: it.primer.vrstice, sklep: it.primer.sklep, vsiv: k, d: k === n ? 6 : 2.8, poglavje: k === 1 ? "Primer s številkami" : null });
  }
  if (it.vrsta === "orodje") dod({ t: "zaslon", nad: "Orodje na portalu", zaslon: `portal-${it.slug}`, n: "Vpiši svoje številke", b: "Orodje je brezplačno in deluje brez prijave. Primer v obrazcu so ponazoritvene številke.", d: 9 }, "Poskusi sam");
  it.faq.forEach(([q, a], i) => dod({ t: "faq", q, a, f: i ? it.foto : undefined, d: trajanje(8, q, a) }, i === 0 ? "Pogosta vprašanja" : null));
  const z = it.zaslon ?? { z: "studio-zaslon", izrez: [280, 200, 1120, 700], oz: [], n: "Tako to izgleda v Studiu", b: "Urnik, rezervacije in paketi na enem mestu." };
  dod({ t: "zaslon", nad: "Aplikacija Studio", zaslon: z.z, izrez: z.izrez, oz: z.oz, n: z.n, b: z.b, d: 9 }, "Aplikacija Studio");
  dod({ t: "cta", n: it.vrsta === "orodje" ? "Poskusi orodje in *Studio*" : "Preberi več in *preizkusi Studio*", b: `${VRSTA[it.vrsta]}: ${povezava(it).replace("https://", "")}`, cta: "studio.optisejv.si", d: 8 }, "Poziv");
  // vsaj 2 minuti
  const skupaj = p.reduce((a, s) => a + s.d, 0);
  if (skupaj < 120) {
    const k = Math.min(1.35, 120 / skupaj);
    for (const s of p) s.d = Math.round(s.d * k * 10) / 10;
  }
  // izbrane fotografije
  const rabljene = {};
  for (const s of p) if (s.f) { const k = (rabljene[s.f] = (rabljene[s.f] ?? -1) + 1); s.dat = izberi(s.f, hash(it.slug) + k * 3); }
  return p;
}

const OZ_W = 2100, OZ_H = 1181, FPS = 30, PR = 0.18;
function ffmpegDolgi(prizori, glasba, izhod, tmp) {
  const a = ["-y", "-loglevel", "error"], f = [];
  let vhod = 0;
  prizori.forEach((p, i) => {
    const d = p.d + PR, n = Math.round(d * FPS);
    if (p.foto) {
      const b = vhod++, ov = vhod++;
      a.push("-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", p.foto, "-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", p.slika);
      const fx = (1.7 + i * 0.37).toFixed(2), fy = (2.3 + i * 0.29).toFixed(2);
      const rast = `trunc(${OZ_W}*(1+0.06*t/${d.toFixed(2)})/2)*2`;
      f.push(`[${b}:v]scale=${OZ_W}:${OZ_H}:force_original_aspect_ratio=increase,crop=${OZ_W}:${OZ_H},scale=w='${rast}':h=-2:eval=frame,crop=1920:1080:x='(iw-1920)/2+14*sin(2*PI*t/${fx})+5*sin(2*PI*t*1.9)':y='(ih-1080)/2+10*cos(2*PI*t/${fy})+4*sin(2*PI*t*2.3)',setsar=1,noise=alls=8:allf=t+u,vignette=PI/5[bg${i}]`);
      f.push(`[bg${i}][${ov}:v]overlay=0:0,fps=${FPS},trim=end_frame=${n},format=yuv420p[v${i}]`);
    } else {
      const v = vhod++;
      a.push("-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", p.slika);
      f.push(`[${v}:v]scale=w='trunc(1920*(1+0.03*t/${d.toFixed(2)})/2)*2':h=-2:eval=frame,crop=1920:1080,fps=${FPS},trim=end_frame=${n},setsar=1,format=yuv420p[v${i}]`);
    }
  });
  let prej = "v0", odmik = 0;
  for (let i = 1; i < prizori.length; i++) {
    odmik += prizori[i - 1].d;
    f.push(`[${prej}][v${i}]xfade=transition=fade:duration=${PR}:offset=${odmik.toFixed(2)}[x${i}]`);
    prej = `x${i}`;
  }
  const skupaj = prizori.reduce((s, p) => s + p.d, 0) + PR;
  const tihi = path.join(tmp, "tih.mp4");
  a.push("-filter_complex", f.join(";"), "-map", `[${prej}]`, "-c:v", "libx264", "-preset", "medium", "-crf", "25", "-pix_fmt", "yuv420p", "-r", String(FPS), tihi);
  execFileSync("ffmpeg", a, { stdio: "inherit" });
  const zacetek = ((hash(izhod) % 20) + 1) * 1.5;
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tihi, "-stream_loop", "-1", "-ss", String(zacetek), "-i", path.join(koren, "glasba", glasba + ".m4a"),
    "-filter_complex", `[1:a]atrim=0:${skupaj.toFixed(2)},asetpts=N/SR/TB,afade=t=in:d=0.5,afade=t=out:st=${(skupaj - 2).toFixed(2)}:d=2,loudnorm=I=-21:TP=-2:LRA=7,aresample=48000[a]`,
    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-ac", "2", "-t", skupaj.toFixed(2), "-movflags", "+faststart", izhod], { stdio: "inherit" });
  return skupaj;
}

const cas = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function poglavja(prizori) {
  const izhod = [];
  let t = 0;
  for (const p of prizori) {
    if (p.poglavje && (izhod.length === 0 || t - izhod.at(-1).t >= 10)) izhod.push({ t, n: p.poglavje });
    t += p.d;
  }
  return izhod.length >= 3 ? izhod.map((x) => `${cas(x.t)} ${x.n}`).join("\n") : "";
}
function avtorstvo(prizori) {
  const ids = new Set(prizori.filter((p) => p.dat).map((p) => p.dat.replace(/\.jpg$/, "")));
  const v = [...ids].map((i) => FOTO[i]).filter((x) => x?.avtor && x.licenca && !/^(cc0|pdm|public domain)$/i.test(x.licenca)).map((x) => `📷 ${x.avtor}, ${x.licenca}`);
  return v.length ? "\n\nFotografije:\n" + [...new Set(v)].join("\n") : "";
}
function opisDolgi(it, prizori) {
  const kaz = poglavja(prizori);
  return `${it.hook.replace(/\*/g, "")} ${it.tezava}

${VRSTA[it.vrsta]} na portalu OptiSejv: ${povezava(it)}
Studio (urnik, rezervacije, stranke in paketi za pilates, jogo in barre): https://studio.optisejv.si, 30 dni brezplačno, brez kartice. Demo brez prijave.
${kaz ? `\nPoglavja:\n${kaz}\n` : ""}
${[...it.kljucniki, "#optisejv", "#studio"].join(" ")}${avtorstvo(prizori)}
`;
}

if (nacin === "dolgi") {
  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch {
    const g = execFileSync("npm", ["root", "-g"]).toString().trim();
    ({ chromium } = createRequire(path.join(g, "x"))("playwright"));
  }
  const br = await chromium.launch();
  const page = await br.newPage();
  await page.setViewportSize({ width: 1920, height: 1080 });
  const slika = async (html, dat, prozorno = false) => {
    const tmp = dat.replace(/\.\w+$/, ".html");
    fs.writeFileSync(tmp, html);
    await page.goto("file://" + tmp, { waitUntil: "networkidle" });
    const ok = await page.evaluate(async () => {
      await Promise.all([document.fonts.load("700 40px Sora", "čšž"), document.fonts.load("600 40px Manrope", "čšž")]);
      await document.fonts.ready;
      return [...document.images].every((i) => i.complete && i.naturalWidth > 0);
    });
    if (!ok) throw new Error("Slika se ni naložila: " + dat);
    await page.screenshot(dat.endsWith(".jpg") ? { path: dat, type: "jpeg", quality: 90 } : { path: dat, omitBackground: prozorno });
    fs.rmSync(tmp);
  };
  const vsa = {};
  for (const it of razvrsti) {
    const mapa = path.join(koren, "youtube-studio", `${it.st}-${it.slug}`);
    const prizori = prizoriDolgi(it);
    vsa[it.slug] = { prizori, mapa };
    if (filter && !it.slug.startsWith(filter)) continue;
    fs.rmSync(mapa, { recursive: true, force: true });
    fs.mkdirSync(mapa, { recursive: true });
    const tmp = fs.mkdtempSync(path.join(mapa, ".t-"));
    // naslovnica: kavelj na fotografiji
    const p0 = prizori[0];
    const nas = stranD({ ...p0, f: it.foto, nad: VRSTA[it.vrsta].toUpperCase() }, it, { prozoren: true });
    await slika(nas.replace("</head>", `<style>body{background:url('file://${path.join(FOTO_MAPA, p0.dat)}') 50% 50%/cover}</style></head>`), path.join(mapa, "naslovnica.jpg"));
    if (!BREZ_VIDEA) {
      const pr = [];
      for (const [i, s] of prizori.entries()) {
        const ime = path.join(tmp, String(i + 1).padStart(2, "0") + ".png");
        const p = { d: s.d, slika: ime };
        if (s.f) {
          p.foto = path.join(FOTO_MAPA, s.dat);
          await slika(stranD(s, it, { prozoren: true }), ime, true);
        } else await slika(stranD(s, it), ime);
        pr.push(p);
      }
      vsa[it.slug].trajanje = ffmpegDolgi(pr, it.glasba, path.join(mapa, "youtube.mp4"), tmp);
    }
    fs.rmSync(tmp, { recursive: true, force: true });
    fs.writeFileSync(path.join(mapa, "opis.txt"), `${it.naslov}\n\n${opisDolgi(it, prizori)}`);
    console.log("✓", it.st, it.slug);
  }
  await br.close();
}

// ── PLAN.md in razpored.csv ─────────────────────────────────────────────────────────────────
if (nacin === "vsebina" || nacin === "dolgi") {
  const dan = (d) => { const x = new Date(d + "T12:00:00Z"); return `${DNI[x.getUTCDay()]} ${x.getUTCDate()}. ${x.getUTCMonth() + 1}. ${x.getUTCFullYear()}`; };
  const dolzina = (it) => {
    const v = path.join(koren, "youtube-studio", `${it.st}-${it.slug}`, "youtube.mp4");
    return fs.existsSync(v) ? cas(Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v]).toString())) : cas(prizoriDolgi(it).reduce((a, s) => a + s.d, 0));
  };
  let md = `# YouTube Studio: vodnik in orodja\n\nZa vsak vodnik, članek in orodje v razdelku Studio na portalu OptiSejv: en **dolgi YouTube video** (16:9, 2 do 3 minute) in en **kratki video** (navpični, približno 33 s, za YouTube Shorts in TikTok). Pravila so enaka kot pri TikTok seriji: kavelj v prvih sekundah, glasba v ozadju, fotografije iz resničnega življenja, zasloni prave aplikacije ali orodja, poziv na koncu.\n\n- Dolgi videi: \`youtube-studio/<št>-<tema>/{youtube.mp4,naslovnica.jpg,opis.txt}\`\n- Kratki videi: \`tiktok-studio/youtube-shorts/po-dnevih/<datum>/<ura-tema>/{video.mp4,naslovnica.jpg,opis.txt}\`\n- Predlog objave: dolgi video v torek ob 17.00, kratki dan zatem ob 19.00. Prva objava ${dan(START)}.\n\n| # | Tema | Vrsta | Dolgi (torek 17.00) | Dolžina | Kratki (sreda 19.00) | Stran |\n| --- | --- | --- | --- | --- | --- | --- |\n`;
  for (const it of razvrsti) md += `| ${it.st} | ${it.naslov.split(":")[0]} | ${VRSTA[it.vrsta]} | ${dan(it.datumD)} | ${dolzina(it)} | ${dan(it.datumK)} | [${it.slug}](${povezava(it)}) |\n`;
  fs.mkdirSync(path.join(koren, "youtube-studio"), { recursive: true });
  fs.writeFileSync(path.join(koren, "youtube-studio", "PLAN.md"), md);
  const q = (x) => `"${String(x).replace(/"/g, '""')}"`;
  const csv = ["st,vrsta,tema,dolgi_datum,dolgi_ura,dolgi_mapa,kratki_datum,kratki_ura,kratki_mapa,povezava"];
  for (const it of razvrsti) {
    const k = kratek(it);
    const x = new Date(it.datumK + "T12:00:00Z");
    csv.push([it.st, it.vrsta, q(it.naslov), it.datumD, "17:00", `youtube-studio/${it.st}-${it.slug}`, it.datumK, "19:00", `tiktok-studio/youtube-shorts/po-dnevih/${it.datumK}-${DNI[x.getUTCDay()]}/${k.mapa}`, povezava(it)].join(","));
  }
  fs.writeFileSync(path.join(koren, "youtube-studio", "razpored.csv"), csv.join("\n") + "\n");
  console.log("✓ youtube-studio/PLAN.md, razpored.csv");
}
