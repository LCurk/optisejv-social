// Glasba v ozadju za reele (Instagram, Facebook, TikTok), ki se uvažajo prek Metricoola:
// uvoz ne zna dodati zvoka iz knjižnice omrežja, zato ima vsak reel našo glasbo (glasba/*.m4a, brez avtorskih pravic).
//   node scripts/zvok.mjs            doda glasbo vsem reelom brez zvoka (instagram/ in tiktok/)
// izdelaj.mjs uporablja dodajGlasbo() ob vsakem izrisu reela.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const koren = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

// Skladba po opisu zvoka v objavi (o.zvok): hiter ritem → odločna, umirjeno → mirna, sicer svetla.
export function glasbaZa(o) {
  const z = (o.zvok ?? "").toLowerCase();
  if (/mirn|mehk|topl|nežn|umirjen/.test(z)) return "mirna";
  if (/hit|ritmič|elektron|utrip|udarec|energ|igriv/.test(z)) return "odlocna";
  return "svetla";
}

const imaZvok = (f) =>
  execFileSync("ffprobe", ["-v", "error", "-select_streams", "a", "-show_entries", "stream=codec_name", "-of", "csv=p=0", f], {
    encoding: "utf8",
  }).trim() !== "";

// Glasba tiho v ozadju (-22 LUFS), da se besedilo bere; video se ne kodira znova. AAC 112 kb/s (pod mejo 128 kb/s za Instagram prek Metricoola).
export function dodajGlasbo(datoteka, o) {
  const d = Number(
    execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", datoteka], { encoding: "utf8" }),
  );
  const zac = datoteka.replace(/\.mp4$/, ".brez-zvoka.mp4");
  fs.renameSync(datoteka, zac);
  execFileSync(
    "ffmpeg",
    [
      "-v", "error", "-y",
      "-i", zac,
      "-stream_loop", "-1", "-i", path.join(koren, "glasba", glasbaZa(o) + ".m4a"),
      "-filter_complex",
      `[1:a]atrim=0:${d.toFixed(2)},asetpts=N/SR/TB,afade=t=in:d=0.3,afade=t=out:st=${Math.max(0, d - 1.2).toFixed(2)}:d=1.2,loudnorm=I=-22:TP=-2:LRA=7,aresample=48000[a]`,
      "-map", "0:v", "-map", "[a]",
      "-c:v", "copy", "-c:a", "aac", "-b:a", "112k", "-ac", "2",
      "-t", d.toFixed(2),
      "-movflags", "+faststart",
      datoteka,
    ],
    { stdio: "inherit" },
  );
  fs.rmSync(zac);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let n = 0;
  for (const mesec of fs.readdirSync(path.join(koren, "instagram")).filter((m) => /^\d{4}-\d{2}$/.test(m))) {
    const { objave } = JSON.parse(fs.readFileSync(path.join(koren, "instagram", mesec, "objave.json"), "utf8"));
    const naDan = {};
    for (const o of objave) (naDan[o.datum] ??= []).push(o);
    for (const o of objave) {
      if (o.vrsta !== "reel" || o.video) continue;
      const ime = naDan[o.datum].length > 1 ? `objava-${naDan[o.datum].indexOf(o) + 1}` : "objava";
      for (const kanal of ["instagram", "tiktok"]) {
        const dni = path.join(koren, kanal, mesec, "po-dnevih");
        if (!fs.existsSync(dni)) continue;
        for (const dan of fs.readdirSync(dni).filter((x) => x.startsWith(o.datum + "-"))) {
          const f = path.join(dni, dan, ime, "reel.mp4");
          if (fs.existsSync(f) && !imaZvok(f)) {
            dodajGlasbo(f, o);
            n++;
            console.log(`♪ ${path.relative(koren, f)} (${glasbaZa(o)})`);
          }
        }
      }
    }
  }
  console.log(`✓ glasba dodana ${n} reelom`);
}
