// Podcast: iz zvočnega posnetka epizode naredi video za YouTube (16 : 9) in kratke odseke (9 : 16).
//   node scripts/podcast.mjs 1
// Vhod: podcast/posnetki/<st>.m4a (ali .wav, .mp3), podatki v podcast/epizode.json.
// Izhod: podcast/izhod/<st>/epizoda.mp4, odsek-1.mp4 … (odseki z »do« > »od«), naslovnica.jpg.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POD = path.join(koren, "podcast");
const APP = JSON.parse(
  fs.readFileSync(path.join(koren, "instagram/aplikacije.json"), "utf8"),
);
const { epizode } = JSON.parse(fs.readFileSync(path.join(POD, "epizode.json"), "utf8"));
const st = Number(process.argv[2]);
const ep = epizode.find((e) => e.st === st);
if (!ep) throw new Error("Ni epizode " + process.argv[2]);
const zvok = ["m4a", "wav", "mp3"]
  .map((k) => path.join(POD, "posnetki", `${st}.${k}`))
  .find((f) => fs.existsSync(f));
if (!zvok) throw new Error(`Ni posnetka: podcast/posnetki/${st}.m4a`);
const izhod = path.join(POD, "izhod", String(st));
fs.mkdirSync(izhod, { recursive: true });

const barva = APP[ep.aplikacija].barva;
const temna = (f) =>
  "#" +
  [16, 8, 0]
    .map((s) =>
      Math.round(((parseInt(barva.slice(1), 16) >> s) & 255) * f)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");
const PISAVE = "file://" + path.join(koren, "scripts/pisave/pisave.css");
const ff = (args) =>
  execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], {
    stdio: "inherit",
  });
let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  const globalno = execFileSync("npm", ["root", "-g"]).toString().trim();
  ({ chromium } = createRequire(path.join(globalno, "x"))("playwright"));
}
const brskalnik = await chromium.launch();
const stran = await brskalnik.newPage();
// Napisi kot prosojen PNG (pisave Sora in Manrope kot na objavah).
async function napisi(w, h, napis, cilj) {
  const pokoncno = h > w;
  const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${PISAVE}"><style>
*{margin:0}html,body{width:${w}px;height:${h}px;background:transparent}body{color:#fff;font-family:Manrope;display:flex;flex-direction:column;align-items:center;padding-top:${Math.round(h * (pokoncno ? 0.13 : 0.11))}px;gap:${pokoncno ? 44 : 36}px}
.o{font:700 ${pokoncno ? 28 : 26}px Manrope;letter-spacing:.2em;background:rgba(255,255,255,.16);padding:12px 26px;border-radius:99px}
h1{font:800 ${pokoncno ? 76 : 72}px/1.1 Sora;letter-spacing:-.02em;text-align:center;max-width:${pokoncno ? 900 : 1500}px;text-wrap:balance}</style></head>
<body><div class="o">OPTISEJV · PODCAST</div><h1>${napis.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</h1></body></html>`;
  const f = cilj + ".html";
  fs.writeFileSync(f, html);
  await stran.setViewportSize({ width: w, height: h });
  await stran.goto("file://" + f, { waitUntil: "networkidle" });
  await stran.evaluate(() => document.fonts.ready);
  await stran.screenshot({ path: cilj, omitBackground: true });
  fs.rmSync(f);
}
const trajanje = Number(
  execFileSync("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "csv=p=0",
    zvok,
  ]).toString(),
);

// Ozadje v barvi aplikacije, napisi, valovna oblika in vrstica napredka.
async function video(w, h, od, dolzina, napis, cilj) {
  const png = cilj.replace(/\.mp4$/, "-napisi.png");
  await napisi(w, h, napis, png);
  const ozadje = `gradients=s=${w}x${h}:c0=${barva}:c1=${temna(0.5)}:c2=${temna(0.8)}:n=3:speed=0.004:r=25:d=${dolzina}`;
  const valH = Math.round(h * 0.18);
  const graf = [
    `[1:a]atrim=${od}:${od + dolzina},asetpts=PTS-STARTPTS,asplit[a][b]`,
    `[b]showwaves=s=${w - 160}x${valH}:mode=cline:rate=25:draw=full:scale=cbrt:colors=0xFFFFFF,format=rgba,colorkey=0x000000:0.2:0.1[val]`,
    `[0][2]overlay[o1]`,
    `[o1][val]overlay=80:${Math.round(h * (h > w ? 0.55 : 0.6))}[o2]`,
    `[o2]drawbox=x=0:y=ih-12:w=iw:h=12:color=white@0.15:t=fill,drawbox=x=0:y=ih-12:w='iw*t/${dolzina}':h=12:color=white@0.9:t=fill,format=yuv420p[v]`,
  ].join(";");
  ff([
    "-f",
    "lavfi",
    "-i",
    ozadje,
    "-i",
    zvok,
    "-loop",
    "1",
    "-r",
    "25",
    "-i",
    png,
    "-filter_complex",
    graf,
    "-map",
    "[v]",
    "-map",
    "[a]",
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    w > h ? "30" : "26",
    "-tune",
    "stillimage",
    "-c:a",
    "aac",
    "-b:a",
    "112k",
    "-movflags",
    "+faststart",
    "-t",
    String(dolzina),
    cilj,
  ]);
  fs.rmSync(png);
}

await video(1920, 1080, 0, trajanje, `${st}. ${ep.naslov}`, path.join(izhod, "epizoda.mp4"));
ff([
  "-ss",
  "3",
  "-i",
  path.join(izhod, "epizoda.mp4"),
  "-frames:v",
  "1",
  "-q:v",
  "3",
  path.join(izhod, "naslovnica.jpg"),
]);
console.log(`✓ epizoda.mp4 (${(trajanje / 60).toFixed(1)} min)`);
// Naslov, opis in poglavja za YouTube iz scenarija in časov (posnetki/<st>.json, če ga je naredil podcast_glas.py).
{
  const md = fs.readFileSync(
    path.join(
      POD,
      fs.readdirSync(POD).find((f) => f.startsWith(String(st).padStart(2, "0") + "-")),
    ),
    "utf8",
  );
  const naslovYT = md.match(/\*\*Naslov za YouTube:\*\* (.+)/)?.[1] ?? ep.naslov;
  const opisYT = md.match(/\*\*Opis za YouTube:\*\*\s*```text\n([\s\S]*?)```/)?.[1].trim() ?? "";
  const casiDat = path.join(POD, "posnetki", `${st}.json`);
  const cas = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  const poglavja = fs.existsSync(casiDat)
    ? JSON.parse(fs.readFileSync(casiDat, "utf8"))
        .poglavja.map(
          (p, i) =>
            `${i ? cas(p.od) : "0:00"} ${{ Hook: "Uvod", "Kdo smo": "O podcastu" }[p.poglavje] ?? p.poglavje}`,
        )
        .join("\n")
    : (md.match(/\*\*Poglavja:\*\*\n([\s\S]*?)\n\n/)?.[1] ?? "");
  const glas = fs.existsSync(casiDat)
    ? "\n\nGlas: Artur (Piper TTS, model ppisljar, podatki Artur CC BY 4.0). Glasba: OptiSejv."
    : "";
  fs.writeFileSync(
    path.join(izhod, "youtube.txt"),
    `NASLOV\n${naslovYT}\n\nOPIS\n${opisYT}\n\nPoglavja:\n${poglavja}${glas}\n`,
  );
}
for (const [i, o] of ep.odseki.entries()) {
  if (!(o.do > o.od)) {
    console.log(`· odsek ${i + 1}: vpiši čas v epizode.json`);
    continue;
  }
  await video(
    1080,
    1920,
    o.od,
    Math.min(o.do, trajanje) - o.od,
    o.napis,
    path.join(izhod, `odsek-${i + 1}.mp4`),
  );
  console.log(`✓ odsek-${i + 1}.mp4 (${(o.do - o.od).toFixed(0)} s)`);
}
await brskalnik.close();
