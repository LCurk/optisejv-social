// Prenese manjkajoče fotografije iz instagram/fotografije/fotografije.json.
//
//   node scripts/fotografije.mjs            # vse manjkajoče z virom »openverse«
//   node scripts/fotografije.mjs bled-zima  # samo ta id (tudi če datoteka obstaja)
//
// Vir »openverse«: iskalnik prostih fotografij (api.openverse.org, brez ključa). Vzame samo licence,
// ki dovolijo komercialno rabo in predelavo brez deljenja pod enakimi pogoji: CC0, PDM, CC BY.
// Avtorja in licenco zapiše v fotografije.json; izdelaj.mjs ju doda v opis objave (CC BY to zahteva).
// Vir »ai«: fotografije z ljudmi, ki jih ustvari generator slik (brez resničnih oseb, zato brez
// vprašanja o privolitvi). Te ta skripta ne prenaša; shrani jih kot <id>.jpg v isto mapo.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mapa = path.join(koren, "instagram/fotografije");
const register = path.join(mapa, "fotografije.json");
const FOTO = JSON.parse(fs.readFileSync(register, "utf8"));
const samo = process.argv[2];

const UA = "OptiSejvInstagram/1.0 (https://portal.optisejv.si)";
const pocakaj = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
// curl s ponovitvijo: Openverse brez ključa in Wikimedia omejita hitrost (429).
function curl(url, izhod) {
  for (let poskus = 1; ; poskus++) {
    try {
      pocakaj(1500);
      return execFileSync("curl", [
        "-sfL",
        "--max-time",
        "90",
        "-A",
        UA,
        ...(izhod ? ["-o", izhod] : []),
        url,
      ]);
    } catch (e) {
      if (poskus >= 4) throw e;
      pocakaj(5000 * poskus);
    }
  }
}
// Wikimedia: izvirnik je lahko velik in omejen, zato vzamemo standardno pomanjšavo (1920 ali 1280 px).
function wikimediaPomanjsava(x) {
  const m = x.url.match(
    /^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons)\/(\w\/\w\w)\/([^/]+)$/,
  );
  if (!m) return x.url;
  const sirina = x.width >= 1920 ? 1920 : x.width >= 1280 ? 1280 : null;
  return sirina ? `${m[1]}/thumb/${m[2]}/${m[3]}/${sirina}px-${m[3]}` : x.url;
}

let napake = 0;
for (const [id, f] of Object.entries(FOTO)) {
  if (samo ? id !== samo : fs.existsSync(path.join(mapa, id + ".jpg"))) continue;
  if ((f.vir ?? "openverse") !== "openverse") {
    console.log(`– ${id}: vir »${f.vir}«, shrani ročno kot ${id}.jpg`);
    continue;
  }
  try {
    const q = new URLSearchParams({
      q: f.isci,
      license: "cc0,pdm,by",
      license_type: "commercial,modification",
      source: "wikimedia",
      page_size: "20",
    });
    const r = JSON.parse(curl(`https://api.openverse.org/v1/images/?${q}`).toString());
    const zavrnjeni = new Set(f.zavrni ?? []);
    // Kratka stranica pomanjšave vsaj 1000 px; pokončne in kvadratne imajo prednost (kader 4 : 5 in 9 : 16).
    const kratka = (x) =>
      Math.min(x.height, x.width) * Math.min(1, 1920 / Math.max(x.width, x.height));
    const kandidati = r.results
      .filter(
        (x) =>
          !zavrnjeni.has(x.id) &&
          x.width &&
          x.height &&
          /\.jpe?g$/i.test(x.url) &&
          kratka(x) >= 1000,
      )
      .sort((a, b) => b.height / b.width - a.height / a.width);
    const izbran =
      (f.openverse_id && r.results.find((x) => x.id === f.openverse_id)) || kandidati[0];
    if (!izbran) throw new Error(`ni primerne fotografije za »${f.isci}«`);
    const surova = path.join(mapa, `.${id}.prenos`);
    curl(wikimediaPomanjsava(izbran), surova);
    // Najdaljša stranica 1600 px, kakovost JPEG ~85 %: dovolj za 1080 × 1920, majhno v repozitoriju.
    execFileSync("ffmpeg", [
      "-loglevel",
      "error",
      "-y",
      "-i",
      surova,
      "-vf",
      "scale='if(gt(iw,ih),min(1600,iw),-2)':'if(gt(iw,ih),-2,min(1600,ih))'",
      "-q:v",
      "4",
      path.join(mapa, id + ".jpg"),
    ]);
    fs.rmSync(surova);
    Object.assign(f, {
      openverse_id: izbran.id,
      naslov: izbran.title,
      avtor: izbran.creator || "neznan avtor",
      licenca: `${izbran.license}${izbran.license_version ? " " + izbran.license_version : ""}`,
      povezava: izbran.foreign_landing_url,
    });
    console.log(`✓ ${id}: ${izbran.title} · ${f.avtor} · ${f.licenca}`);
  } catch (e) {
    napake++;
    console.error(`✗ ${id}: ${e.message}`);
  }
}
fs.writeFileSync(register, JSON.stringify(FOTO, null, 2) + "\n");
if (napake) process.exitCode = 1;
