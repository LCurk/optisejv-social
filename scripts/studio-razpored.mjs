// Razpored za serijo Studio (TikTok, Shorts, YouTube): CSV v obliki predloge Metricool + pregledna tabela.
//   node scripts/studio-razpored.mjs
// Vir: studio/<mesec>/objave.json, studio/youtube-shorts/objave.json, youtube-studio/razpored.csv (iz scripts/studio-yt.mjs).
// Izhod: razpored/studio/metricool-<mesec>.csv, metricool-youtube-shorts.csv, metricool-youtube-dolgi.csv, vse-objave.csv.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const kanali = fs.readFileSync(path.join(koren, "scripts/kanali.mjs"), "utf8");
const MC = kanali.match(/const MC_STOLPCI = \(\s*"([^"]+)"/)[1].split(",");
const MC_OMREZJA = ["Facebook", "Twitter/X", "LinkedIn", "GBP", "Instagram", "Pinterest", "TikTok", "Youtube", "Threads", "Bluesky"];
const JAVNO = "https://cdn.jsdelivr.net/gh/LCurk/optisejv-social@main/";
const javno = (p) => JAVNO + p.split("/").map(encodeURIComponent).join("/");
const celica = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const mcCelica = (v) => (v === "true" || v === "false" ? v : celica(v));
const DNI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
const dan = (d) => DNI[new Date(d + "T12:00:00Z").getUTCDay()];
const opisIz = (mapa) => fs.readFileSync(path.join(koren, mapa, "opis.txt"), "utf8").trim();

function vrstica(r) {
  const v = Object.fromEntries(MC.map((k) => [k, ""]));
  Object.assign(v, { Text: r.besedilo, Date: r.datum, Time: r.ura + ":00", Draft: "false", Shortener: "false" });
  for (const o of MC_OMREZJA) v[o] = r.omrezja.includes(o) ? "true" : "false";
  v["Picture Url 1"] = javno(r.video);
  Object.assign(v, r.dodatno);
  return MC.map((k) => mcCelica(v[k])).join(",");
}
const izhodMapa = path.join(koren, "razpored/studio");
fs.mkdirSync(izhodMapa, { recursive: true });
const pisi = (ime, vrstice) => fs.writeFileSync(path.join(izhodMapa, ime), "\uFEFF" + MC.join(",") + "\n" + vrstice.join("\n") + "\n");
const pregled = [["datum", "dan", "ura", "kanal", "vrsta", "naslov", "mapa", "opis"]];
const bez = (s) => s.replace(/\*/g, "");

for (const m of ["2026-12", "2027-01", "2027-02", "2027-03", "2027-04", "youtube-shorts"]) {
  const { objave } = JSON.parse(fs.readFileSync(path.join(koren, "studio", m, "objave.json"), "utf8"));
  const kratki = m === "youtube-shorts";
  const vr = [];
  for (const o of objave) {
    const mapa = `tiktok-studio/${m}/po-dnevih/${o.datum}-${dan(o.datum)}/${o.mapa}`;
    if (!fs.existsSync(path.join(koren, mapa, "video.mp4"))) continue;
    const opis = opisIz(mapa);
    const dodatno = { "Video Thumbnail Url": javno(`${mapa}/naslovnica.jpg`), "TikTok Post Privacy": "PUBLIC_TO_EVERYONE" };
    if (kratki)
      Object.assign(dodatno, { "Youtube Video Title": bez(o.naslov).slice(0, 90) + " #shorts", "Youtube Type": "SHORT", "Youtube Video Privacy": "PUBLIC", "Youtube video for kids": "false", "Youtube Video Category": "EDUCATION", "Youtube notify subscribers": "true" });
    vr.push(vrstica({ besedilo: opis, datum: o.datum, ura: o.ura, omrezja: kratki ? ["TikTok", "Youtube"] : ["TikTok"], video: `${mapa}/video.mp4`, dodatno }));
    pregled.push([o.datum, dan(o.datum), o.ura, kratki ? "TikTok + YouTube Shorts" : "TikTok", o.steber, o.naslov, mapa, opis]);
  }
  if (vr.length) pisi(`metricool-${m}.csv`, vr);
}

// Dolgi YouTube videi
const csvD = fs.readFileSync(path.join(koren, "youtube-studio/razpored.csv"), "utf8").trim().split("\n").slice(1);
const vrD = [];
for (const l of csvD) {
  const [st, vrsta, naslovQ, datum, ura, mapa] = l.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((x) => x.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));
  if (!fs.existsSync(path.join(koren, mapa, "youtube.mp4"))) continue;
  const opis = fs.readFileSync(path.join(koren, mapa, "opis.txt"), "utf8").split("\n\n").slice(1).join("\n\n").trim();
  const oznake = (opis.match(/#[\p{L}\d_]+/gu) ?? []).map((x) => x.slice(1)).join(",");
  vrD.push(vrstica({ besedilo: opis, datum, ura, omrezja: ["Youtube"], video: `${mapa}/youtube.mp4`, dodatno: { "Youtube Video Title": naslovQ.slice(0, 100), "Youtube Type": "VIDEO", "Youtube Video Privacy": "PUBLIC", "Youtube video for kids": "false", "Youtube Video Category": "EDUCATION", "Youtube notify subscribers": "true", "Youtube Video Tags": oznake, "Video Thumbnail Url": javno(`${mapa}/naslovnica.jpg`) } }));
  pregled.push([datum, dan(datum), ura, "YouTube (dolgi)", vrsta, naslovQ, mapa, opis]);
}
if (vrD.length) pisi("metricool-youtube-dolgi.csv", vrD);
pregled.slice(1).sort((a, b) => (a[0] + a[2]).localeCompare(b[0] + b[2]));
const telo = pregled.slice(1).sort((a, b) => (a[0] + a[2]).localeCompare(b[0] + b[2]));
fs.writeFileSync(path.join(izhodMapa, "vse-objave.csv"), "\uFEFF" + [pregled[0], ...telo].map((r) => r.map(celica).join(",")).join("\n") + "\n");
console.log(`✓ razpored/studio: ${telo.length} objav`);
