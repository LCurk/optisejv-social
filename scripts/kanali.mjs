// LinkedIn, YouTube Shorts in skupni razpored (CSV) iz istih objav kot Instagram in TikTok.
// Najprej izriši Instagram in TikTok (izdelaj.mjs <mesec> in izdelaj.mjs <mesec> --tiktok), nato:
//   node scripts/kanali.mjs 2027-01 [2027-02 …]
// Izhod:
//   linkedin/<mesec>/  PLAN.md, po-dnevih/<datum>-<dan>/NAVODILA.md in objava/ (dokument.pdf ali 01.jpg, opis.txt)
//   youtube/<mesec>/   PLAN.md, po-dnevih/<datum>-<dan>/NAVODILA.md (video vzame iz mape TikTok)
//   razpored.csv       vse objave vseh kanalov za vse izrisane mesece (pregled, preglednica)
//   razpored/metricool/<mesec>-<n>.csv  uvoz v Metricool (največ 50 vrstic na datoteko, javne povezave do datotek)
//   razpored/buffer/<kanal>-<mesec>.csv  uvoz v Buffer (samo objave z eno sliko, Buffer ne uvaža videov in carouselov)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAR = koren;
const APP = JSON.parse(fs.readFileSync(path.join(MAR, "instagram/aplikacije.json"), "utf8"));
const meseci = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs
      .readdirSync(path.join(MAR, "instagram"))
      .filter((m) => /^\d{4}-\d{2}$/.test(m))
      .sort();

// LinkedIn: aplikacije za podjetja in samostojne (brez aplikacij za pare), največ 3 objave na teden.
const LI_APLIKACIJE = new Set([
  "optisejv",
  "studio",
  "freelancer",
  "satje",
  "zidar",
  "cimer",
  "torta",
]);
const LI_PREDNOST = { "Orodje tedna": 0, "60 sekund": 1, Nasvet: 2, Praznik: 3, "Iz Slovenije": 4 };
const LI_NA_TEDEN = 3;

const DNI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
const datumX = (d) => new Date(d + "T12:00:00Z");
const imeDneva = (d) => `${d}-${DNI[datumX(d).getUTCDay()]}`;
const dan = (d) => {
  const x = datumX(d);
  return `${DNI[x.getUTCDay()]} ${x.getUTCDate()}. ${x.getUTCMonth() + 1}.`;
};
const bezNaslov = (s) => s.replace(/\*/g, "").replace(/\s+/g, " ").trim();

function povezava(o) {
  const deli = [...(o.strani ?? []), ...(o.prizori ?? [])];
  const pot = deli.find((s) => s.pot)?.pot;
  if (pot) return `https://portal.optisejv.si/${pot}`;
  const cta = deli.map((s) => s.cta ?? "").find((c) => /portal\.optisejv\.si\/\S+/.test(c));
  if (cta) return "https://" + cta.match(/portal\.optisejv\.si\/\S+/)[0];
  return "https://" + APP[o.aplikacija].url;
}
// »Povezava v profilu« ima smisel na Instagramu in TikToku, drugje povemo, kje je povezava.
function prevediOpis(opis, nadomestek) {
  return opis
    .replace(/[Pp]ovezava v profilu( 👆)?/g, nadomestek)
    .replace(/\(([^()]*?) v profilu\)/g, (_, a) => `(${a}: ${nadomestek.toLowerCase()})`)
    .replace(/ v profilu\b/g, "");
}

function ure(objave, tiktok) {
  // Ista pravila kot izdelaj.mjs: TikTok zvečer, več objav na dan razporedi čez dan.
  const naDan = {};
  for (const o of objave) if (!o.mapa) (naDan[o.datum] ??= []).push(o);
  return (o) => {
    if (!tiktok) return o.ura;
    if (o.tiktok_ura) return o.tiktok_ura;
    if (o.mapa) return "21:00";
    const v = naDan[o.datum];
    return v.length > 1 ? ["12:00", "16:00", "20:00", "21:00"][v.indexOf(o)] : "19:00";
  };
}
function imeObjaveZa(objave) {
  const naDan = {};
  for (const o of objave) if (!o.mapa) (naDan[o.datum] ??= []).push(o);
  return (o) => o.mapa ?? (naDan[o.datum].length > 1 ? `objava-${naDan[o.datum].indexOf(o) + 1}` : "objava");
}
// Javne povezave do datotek v tem repozitoriju (javen na GitHubu), za uvoz v Metricool in Buffer.
// jsDelivr (CDN za GitHub) vrne pravilno vrsto vsebine (video/mp4, application/pdf), raw.githubusercontent.com pa ne. Meja: 20 MB na datoteko.
const JAVNO = "https://cdn.jsdelivr.net/gh/LCurk/optisejv-social@main/";
const javno = (p) => JAVNO + p.split(path.sep).map(encodeURIComponent).join("/");
// Stolpci predloge Metricool (help.metricool.com, »Annex: Available Fields in the Template«).
// Glava je prepisana iz Metricoolove predloge (Import CSV → Download template), vrstni red mora biti enak.
const MC_STOLPCI = (
  "Text,Date,Time,Draft,Facebook,Twitter/X,LinkedIn,GBP,Instagram,Pinterest,TikTok,Youtube,Threads,Bluesky,Picture Url 1,Picture Url 2,Picture Url 3,Picture Url 4,Picture Url 5,Picture Url 6,Picture Url 7,Picture Url 8,Picture Url 9,Picture Url 10,Alt text picture 1,Alt text picture 2,Alt text picture 3,Alt text picture 4,Alt text picture 5,Alt text picture 6,Alt text picture 7,Alt text picture 8,Alt text picture 9,Alt text picture 10,Document title,Shortener,Video Thumbnail Url,Video Cover Frame,Twitter/X Can reply,Twitter/X Type,Twitter/X Poll Duration minutes,Twitter/X Poll Option 1,Twitter/X Poll Option 2,Twitter/X Poll Option 3,Twitter/X Poll Option 4,Pinterest Board,Pinterest Pin Title,Pinterest Pin Link,Pinterest Pin New Format,Pinterest AI generated content,Pinterest AI generated person,Instagram Post Type,Instagram Show Reel On Feed,Instagram Trial Reel Share Automatically,Instagram Paid Partnership,Instagram Paid Partnership Brands,Youtube Video Title,Youtube Type,Youtube Video Privacy,Youtube video for kids,Youtube AI generated content,Youtube notify subscribers,Youtube Video Category,Youtube Video Tags,Youtube playlist,GBP Post Type,Facebook Post Type,Facebook Title,First Comment Text,TikTok Title,TikTok disable comments,TikTok disable duet,TikTok disable stitch,TikTok Post Privacy,TikTok Branded Content,TikTok Your Brand,TikTok Auto Add Music,TikTok Photo Cover Index,TikTok musicId,TikTok music title,TikTok music author,TikTok music previewUrl,TikTok music thumbnailUrl,TikTok music soundVolume,TikTok music originalVolume,TikTok music startMillis,TikTok music endMillis,TikTok Ai generated content,LinkedIn Type,LinkedIn Poll Question,LinkedIn Poll Option 1,LinkedIn Poll Option 2,LinkedIn Poll Option 3,LinkedIn Poll Option 4,LinkedIn Poll Duration,LinkedIn Show link preview,LinkedIn Images as Carousel,Threads Reply Control,Threads Is Spoiler,Threads Post Type,Threads AI generated,Threads Share As Instagram Story,Threads Instagram Story Theme,Brand name,Tags"
).split(",");
const MC_OMREZJA = ["Facebook", "Twitter/X", "LinkedIn", "GBP", "Instagram", "Pinterest", "TikTok", "Youtube", "Threads", "Bluesky"];
const mc = {}; // mesec → vrstice
const bf = {}; // "kanal-mesec" → vrstice
function metricool(mesec, r) {
  const v = Object.fromEntries(MC_STOLPCI.map((k) => [k, ""]));
  v.Text = r.besedilo;
  v.Date = r.datum;
  v.Time = r.ura + ":00";
  v.Draft = "false";
  v.Shortener = "false";
  const omrezja = [r.omrezje].flat();
  for (const o of MC_OMREZJA) v[o] = omrezja.includes(o) ? "true" : "false";
  r.mediji.slice(0, 10).forEach((m, i) => {
    v[`Picture Url ${i + 1}`] = javno(m);
    if (r.alt && !m.endsWith(".mp4") && !m.endsWith(".pdf")) v[`Alt text picture ${i + 1}`] = r.alt;
  });
  Object.assign(v, r.dodatno ?? {});
  (mc[`${r.skupina}/${mesec}`] ??= []).push({ k: r.datum + r.ura, vrstica: MC_STOLPCI.map((k) => mcCelica(v[k])).join(",") });
}
// Buffer: samo besedilo in ena slika (brez videov in carouselov). Ena vrstica na objavo in kanal.
// Točke za izbor 10 najboljših objav na mesec in kanal (brezplačni Buffer ima v vrsti največ 10 objav):
// najprej uporabni nasveti in dokumenti, kratke predstavitve in čestitke zadnje; o.linkedin_prednost doda točke.
function tockeObjave(o) {
  return (
    ({ Nasvet: 4, "60 sekund": 3, "Orodje tedna": 2, "Iz Slovenije": 2, Praznik: 1 }[o.serija] ?? 2) +
    (o.vrsta === "carousel" ? 1 : 0) -
    (/v \d+ sekundah/.test(bezNaslov(o.naslov ?? (o.strani?.[0] ?? o.prizori[0]).naslov)) ? 3 : 0) +
    (o.linkedin_prednost ?? 0)
  );
}
const bfMeta = {}; // kanal → [{ datum, aplikacija, tocke }], vzporedno z bf[kanal]
function buffer(kanal, besedilo, slika, datum, ura, o) {
  (bf[kanal] ??= []).push([besedilo, slika ? javno(slika) : "", "", `${datum} ${ura}`]);
  (bfMeta[kanal] ??= []).push({ datum, aplikacija: o.aplikacija, tocke: tockeObjave(o) });
}
const csv = [];
const celica = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
// Kot v Metricoolovi predlogi: true/false brez narekovajev, besedilo v narekovajih.
const mcCelica = (v) => (v === "true" || v === "false" ? v : celica(v));
function vrstica(r) {
  csv.push(
    [r.datum, r.ura, r.kanal, r.vrsta, r.aplikacija, r.serija, r.naslov, r.datoteke, r.opis]
      .map(celica)
      .join(","),
  );
}

for (const mesec of meseci) {
  const podatki = JSON.parse(
    fs.readFileSync(path.join(MAR, "instagram", mesec, "objave.json"), "utf8"),
  );
  const objave = podatki.objave;
  const imeObjave = imeObjaveZa(objave);
  const igUra = ure(objave, false);
  const ttUra = ure(objave, true);
  const igMapa = (o) =>
    path.join("instagram", mesec, "po-dnevih", imeDneva(o.datum), imeObjave(o));
  const ttMapa = (o) =>
    path.join("tiktok", mesec, "po-dnevih", imeDneva(o.datum), imeObjave(o));
  const opisIz = (mapa) => fs.readFileSync(path.join(koren, mapa, "opis.txt"), "utf8").trim();
  const datotekeIz = (mapa) =>
    fs.existsSync(path.join(koren, mapa))
      ? fs
          .readdirSync(path.join(koren, mapa))
          .filter((f) => !f.endsWith(".txt"))
          .map((f) => path.join(mapa, f))
          .join(" ")
      : "";

  // Razpored: Instagram, zgodbe in TikTok.
  for (const o of objave) {
    const osnova = {
      datum: o.datum,
      aplikacija: APP[o.aplikacija].oznaka,
      serija: o.serija ?? "",
      naslov: bezNaslov(o.naslov ?? (o.strani?.[0] ?? o.prizori[0]).naslov),
    };
    const igDat = datotekeIz(igMapa(o)).split(" ").filter(Boolean);
    const igMediji = o.vrsta === "reel" ? igDat.filter((f) => f.endsWith(".mp4")) : igDat.filter((f) => f.endsWith(".jpg")).sort();
    metricool(mesec, {
      // Ista objava gre na Instagram in na Facebook stran (Meta).
      omrezje: ["Instagram", "Facebook"],
      skupina: "instagram-facebook",
      besedilo: opisIz(igMapa(o)),
      datum: o.datum,
      ura: igUra(o),
      mediji: igMediji,
      alt: o.alt,
      dodatno:
        o.vrsta === "reel"
          ? {
              "Instagram Post Type": "REEL",
              "Instagram Show Reel On Feed": "true",
              "Facebook Post Type": "REEL",
              "Video Thumbnail Url": javno(path.join(igMapa(o), "naslovnica.jpg")),
            }
          : { "Instagram Post Type": "POST", "Facebook Post Type": "POST" },
    });
    // Kratka različica za X, Threads in Bluesky: začetek opisa, kolikor ga gre v ~260 znakov (brez ključnikov), in povezava.
    {
      const url = povezava(o);
      const vrstice = prevediOpis(opisIz(igMapa(o)), "")
        .split("\n")
        .map((v) => v.trim())
        .filter((v) => v && !v.startsWith("#") && !/povezav|📷/i.test(v));
      let kratko = vrstice[0];
      for (const [i, v] of vrstice.slice(1).entries()) {
        const nov = kratko + (i === 0 ? "\n\n" : "\n") + v;
        if (nov.length + url.length + 2 > 260) break;
        kratko = nov;
      }
      if (kratko.length + url.length + 2 > 260) kratko = kratko.slice(0, 255 - url.length).replace(/\s+\S*$/, "") + " …";
      const slika = path.join(igMapa(o), o.vrsta === "reel" ? "naslovnica.jpg" : "01.jpg");
      for (const k of ["x", "threads", "bluesky"]) buffer(k, `${kratko}\n\n${url}`, slika, o.datum, igUra(o), o);
    }
    vrstica({
      ...osnova,
      ura: igUra(o),
      kanal: "Instagram",
      vrsta: o.vrsta,
      datoteke: datotekeIz(igMapa(o)),
      opis: opisIz(igMapa(o)),
    });
    if (fs.existsSync(path.join(koren, ttMapa(o)))) {
      const ttDat = datotekeIz(ttMapa(o)).split(" ").filter(Boolean);
      metricool(mesec, {
        omrezje: "TikTok",
        skupina: "tiktok",
        besedilo: opisIz(ttMapa(o)),
        datum: o.datum,
        ura: ttUra(o),
        mediji: o.vrsta === "reel" ? ttDat.filter((f) => f.endsWith(".mp4")) : ttDat.filter((f) => f.endsWith(".jpg")).sort(),
        dodatno:
          o.vrsta === "reel"
            ? { "Video Thumbnail Url": javno(path.join(ttMapa(o), "naslovnica.jpg")), "TikTok Post Privacy": "PUBLIC_TO_EVERYONE" }
            : {
                "TikTok Title": bezNaslov(o.naslov ?? o.strani[0].naslov).slice(0, 90),
                "TikTok Photo Cover Index": "0",
                // TikTok sam doda priporočeno glasbo foto objavi (video ima našo glasbo vgrajeno).
                "TikTok Auto Add Music": "true",
                "TikTok Post Privacy": "PUBLIC_TO_EVERYONE",
              },
      });
      vrstica({
        ...osnova,
        ura: ttUra(o),
        kanal: "TikTok",
        vrsta: o.vrsta === "reel" ? "video" : "foto",
        datoteke: datotekeIz(ttMapa(o)),
        opis: opisIz(ttMapa(o)),
      });
    }
  }
  for (const z of podatki.zgodbe ?? []) {
    const mapa = path.join("instagram", mesec, "po-dnevih", imeDneva(z.datum));
    const slike = fs.existsSync(path.join(koren, mapa))
      ? fs.readdirSync(path.join(koren, mapa)).filter((f) => f.startsWith("zgodba"))
      : [];
    vrstica({
      datum: z.datum,
      ura: "",
      kanal: "Instagram zgodba",
      vrsta: "zgodba",
      aplikacija: APP[z.aplikacija].oznaka,
      serija: "",
      naslov: z.naslov,
      datoteke: slike.map((f) => path.join(mapa, f)).join(" "),
      opis: `${z.besedilo} · nalepka: ${z.nalepka}`,
    });
  }

  // ---------- LinkedIn ----------
  const liKoren = path.join(MAR, "linkedin", mesec);
  fs.rmSync(liKoren, { recursive: true, force: true });
  const tedni = {};
  for (const o of objave) {
    if (!LI_APLIKACIJE.has(o.aplikacija) || o.linkedin === false) continue;
    const x = datumX(o.datum);
    const vikend = [0, 6].includes(x.getUTCDay());
    if (vikend && !o.fiksno) continue;
    const pon = new Date(x - ((x.getUTCDay() + 6) % 7) * 864e5).toISOString().slice(0, 10);
    (tedni[pon] ??= []).push(o);
  }
  const li = Object.values(tedni)
    .flatMap((t) =>
      t
        .sort((a, b) => (LI_PREDNOST[a.serija] ?? 9) - (LI_PREDNOST[b.serija] ?? 9))
        .slice(0, LI_NA_TEDEN),
    )
    .sort((a, b) => a.datum.localeCompare(b.datum));
  const liNaDan = {};
  for (const o of li) if (!o.mapa) (liNaDan[o.datum] ??= []).push(o);
  const liIme = (o) =>
    o.mapa ?? (liNaDan[o.datum].length > 1 ? `objava-${liNaDan[o.datum].indexOf(o) + 1}` : "objava");
  const liUra = (o) =>
    o.mapa ? "16:00" : liNaDan[o.datum].length > 1
      ? ["08:00", "12:00", "16:00"][liNaDan[o.datum].indexOf(o)]
      : "08:00";
  let liPlan = `# LinkedIn · stran podjetja OptiSejv · ${podatki.mesec}\n\nUstvarjeno z \`node scripts/kanali.mjs ${mesec}\` iz istih objav kot Instagram. Ne urejaj ročno.\n\n`;
  liPlan += `Na LinkedInu so objave za podjetja in samostojne (brez aplikacij za pare), največ ${LI_NA_TEDEN} na teden, ob delavnikih ob 8.00. Carousel je dokument PDF (LinkedIn ga pokaže kot listanje), video je pokončen in ima glasbo v ozadju (LinkedIn ga predvaja utišanega, dokler gledalec ne vklopi zvoka). Povezava gre v prvi komentar, ker LinkedIn objav s povezavo v besedilu ne pokaže tako široko.\n\n| Dan | Objava | Mapa |\n| --- | --- | --- |\n`;
  for (const o of li) {
    const d = path.join(liKoren, "po-dnevih", imeDneva(o.datum));
    const cilj = path.join(d, liIme(o));
    fs.mkdirSync(cilj, { recursive: true });
    const ig = path.join(koren, igMapa(o));
    let datoteka, koraki;
    if (o.vrsta === "carousel") {
      const slike = fs
        .readdirSync(ig)
        .filter((f) => f.endsWith(".jpg"))
        .sort()
        .map((f) => path.join(ig, f));
      datoteka = path.join(cilj, "dokument.pdf");
      execFileSync("python3", [
        "-c",
        "import sys;from PIL import Image;s=[Image.open(p).convert('RGB') for p in sys.argv[2:]];s[0].save(sys.argv[1],save_all=True,append_images=s[1:],resolution=150)",
        datoteka,
        ...slike,
      ]);
      koraki = `1. LinkedIn → stran OptiSejv → **Začni objavo** → **+** → **Dodaj dokument** → \`${liIme(o)}/dokument.pdf\`.\n2. **Naslov dokumenta:** ${bezNaslov(o.strani[0].naslov)}\n`;
    } else if (o.vrsta === "slika") {
      datoteka = path.join(cilj, "01.jpg");
      fs.copyFileSync(path.join(ig, "01.jpg"), datoteka);
      koraki = `1. LinkedIn → stran OptiSejv → **Začni objavo** → **Fotografija** → \`${liIme(o)}/01.jpg\`.\n2. **Nadomestno besedilo:** ${o.alt}\n`;
    } else {
      // Video: predstavitveni video v formatu 4 : 5 (z glasbo), sicer pokončni reel z Instagrama (ga ne kopiramo).
      const vir = o.video
        ? path.join("videi", o.video, `${o.video}-4x5.mp4`)
        : path.join(igMapa(o), "reel.mp4");
      datoteka = path.join(koren, vir);
      koraki = `1. LinkedIn → stran OptiSejv → **Začni objavo** → **Video** → \`${vir}\`.\n2. **Sličica:** ${o.video ? `\`videi/${o.video}/naslovnica-4x5.jpg\`` : `\`${path.join(igMapa(o), "naslovnica.jpg")}\``}\n`;
    }
    const url = povezava(o);
    const kljucniki = o.kljucniki.slice(0, 3).join(" ");
    const opis = `${prevediOpis(o.opis, "Povezava v prvem komentarju 👇")}\n\n${kljucniki}`;
    fs.writeFileSync(path.join(cilj, "opis.txt"), opis + "\n");
    fs.writeFileSync(path.join(cilj, "komentar.txt"), url + "\n");
    const nav = `# LinkedIn · ${dan(o.datum)} ob ${liUra(o)}\n\n**${bezNaslov(o.naslov ?? (o.strani?.[0] ?? o.prizori[0]).naslov)}** · ${APP[o.aplikacija].oznaka}${o.serija ? ` · ${o.serija}` : ""}\n\n${koraki}3. **Besedilo:** kopiraj iz \`${liIme(o)}/opis.txt\` (spodaj je isto).\n4. Objavi ob ${liUra(o)}.\n5. **Takoj prvi komentar** s povezavo iz \`${liIme(o)}/komentar.txt\`: ${url}\n6. Deli objavo še s svojega osebnega profila z enim stavkom, zakaj je uporabna. Osebni profil doseže več ljudi kot stran podjetja.\n\n**Besedilo:**\n\n\`\`\`text\n${opis}\n\`\`\`\n`;
    fs.appendFileSync(
      path.join(d, "NAVODILA.md"),
      (fs.existsSync(path.join(d, "NAVODILA.md")) ? "\n---\n\n" : "") + nav,
    );
    liPlan += `| ${dan(o.datum)} ${liUra(o)} | ${o.vrsta === "carousel" ? "dokument" : o.vrsta === "slika" ? "slika" : "video"} ${APP[o.aplikacija].oznaka}: ${bezNaslov(o.naslov ?? (o.strani?.[0] ?? o.prizori[0]).naslov)} | \`po-dnevih/${imeDneva(o.datum)}/\` |\n`;
    const relDat = path.relative(koren, datoteka);
    metricool(mesec, {
      omrezje: "LinkedIn",
      skupina: "linkedin",
      besedilo: opis,
      datum: o.datum,
      ura: liUra(o),
      mediji: [relDat],
      alt: o.alt,
      dodatno: {
        "LinkedIn Type": "POST",
        "First Comment Text": url,
        ...(o.vrsta === "carousel" ? { "Document title": bezNaslov(o.strani[0].naslov).slice(0, 58) } : {}),
      },
    });
    // Buffer nima prvega komentarja, zato gre povezava v besedilo; namesto dokumenta ali videa prva slika oz. naslovnica.
    buffer(
      "linkedin",
      `${prevediOpis(o.opis, "Povezava spodaj 👇")}\n\n${url}\n\n${kljucniki}`,
      o.vrsta === "slika" || o.vrsta === "carousel"
        ? path.join(igMapa(o), "01.jpg")
        : o.video
          ? path.join("videi", o.video, "naslovnica-4x5.jpg")
          : path.join(igMapa(o), "naslovnica.jpg"),
      o.datum,
      liUra(o),
      o,
    );
    vrstica({
      datum: o.datum,
      ura: liUra(o),
      kanal: "LinkedIn",
      vrsta: o.vrsta === "carousel" ? "dokument" : o.vrsta === "slika" ? "slika" : "video",
      aplikacija: APP[o.aplikacija].oznaka,
      serija: o.serija ?? "",
      naslov: bezNaslov(o.naslov ?? (o.strani?.[0] ?? o.prizori[0]).naslov),
      datoteke: path.relative(koren, datoteka),
      opis: `${opis}\n\nPrvi komentar: ${url}`,
    });
  }
  fs.writeFileSync(path.join(liKoren, "PLAN.md"), liPlan);

  // ---------- YouTube Shorts ----------
  const ytKoren = path.join(MAR, "youtube", mesec);
  fs.rmSync(ytKoren, { recursive: true, force: true });
  // Vsaka objava dobi Short: reel (reel.mp4) ali video različico carousela oziroma slike (short.mp4).
  const kratki = objave.filter((o) => fs.existsSync(path.join(ttMapa(o), o.vrsta === "reel" ? "reel.mp4" : "short.mp4")));
  const ytUra = (o) => {
    const isti = kratki.filter((x) => x.datum === o.datum);
    return ["17:00", "17:30", "18:00", "18:30"][isti.indexOf(o)] ?? "17:00";
  };
  let ytPlan = `# YouTube Shorts · ${podatki.mesec}\n\nUstvarjeno z \`node scripts/kanali.mjs ${mesec}\`. Shorts so isti pokončni videi kot na TikToku (datoteke ostanejo v mapi TikTok, tu so samo navodila, naslov in opis). Vsaka objava z Instagrama ima svoj Short: reel ali video različico carousela (\`short.mp4\`). Objavi isti dan ob 17.00.\n\n| Dan | Naslov | Video |\n| --- | --- | --- |\n`;
  for (const o of kratki) {
    const d = path.join(ytKoren, "po-dnevih", imeDneva(o.datum));
    fs.mkdirSync(d, { recursive: true });
    const video = path.join(ttMapa(o), o.vrsta === "reel" ? "reel.mp4" : "short.mp4");
    const naslov = bezNaslov(o.naslov ?? (o.prizori ?? o.strani)[0].naslov).slice(0, 90) + " #shorts";
    const url = povezava(o);
    const opis = `${prevediOpis(o.opis, `Več: ${url}`)}\n\n${o.kljucniki.slice(0, 3).join(" ")}`;
    const nav = `# YouTube Shorts · ${dan(o.datum)} ob ${ytUra(o)}\n\n1. YouTube Studio → **Ustvari** → **Naloži videoposnetke** → \`${video}\`. Pokončen video do 60 s YouTube sam objavi kot Short.\n2. **Naslov:** ${naslov}\n3. **Opis:** spodaj. Povezava v opisu Shorta ni klikljiva, zato v **Povezani videoposnetek** izberi daljši video ali podcast, ko ga imaš.\n4. **Občinstvo:** »Ne, ni za otroke«.\n5. Video že ima glasbo v ozadju (brez avtorskih pravic). Lahko jo zamenjaš z zvokom iz knjižnice YouTube.\n6. Objavi ob ${ytUra(o)}.\n\n**Opis:**\n\n\`\`\`text\n${opis}\n\`\`\`\n`;
    fs.appendFileSync(
      path.join(d, "NAVODILA.md"),
      (fs.existsSync(path.join(d, "NAVODILA.md")) ? "\n---\n\n" : "") + nav,
    );
    ytPlan += `| ${dan(o.datum)} | ${naslov} | \`${video}\` |\n`;
    metricool(mesec, {
      omrezje: "Youtube",
      skupina: "youtube",
      besedilo: opis,
      datum: o.datum,
      ura: ytUra(o),
      mediji: [video],
      dodatno: {
        "Youtube Video Title": naslov.slice(0, 100),
        "Youtube Type": "SHORT",
        "Youtube Video Privacy": "PUBLIC",
        "Youtube video for kids": "false",
        "Youtube Video Category": "EDUCATION",
        "Youtube notify subscribers": "true",
        "Video Thumbnail Url": javno(path.join(ttMapa(o), o.vrsta === "reel" ? "naslovnica.jpg" : "01.jpg")),
      },
    });
    vrstica({
      datum: o.datum,
      ura: ytUra(o),
      kanal: "YouTube Shorts",
      vrsta: "short",
      aplikacija: APP[o.aplikacija].oznaka,
      serija: o.serija ?? "",
      naslov,
      datoteke: video,
      opis,
    });
  }
  fs.writeFileSync(path.join(ytKoren, "PLAN.md"), ytPlan);
  console.log(`✓ ${mesec}: LinkedIn ${li.length}, YouTube Shorts ${kratki.length}`);
}

// Skupni razpored vseh izrisanih mesecev: prebere obstoječega in zamenja vrstice obdelanih mesecev.
const datRazpored = path.join(MAR, "razpored.csv");
const glava = "datum,ura,kanal,vrsta,aplikacija,serija,naslov,datoteke,opis";
const stare = fs.existsSync(datRazpored)
  ? fs
      .readFileSync(datRazpored, "utf8")
      .split(/\n(?=")/)
      .slice(1)
      .filter((r) => r.trim() && !meseci.some((m) => r.startsWith(`"${m}`)))
  : [];
const vse = [...stare.map((r) => r.replace(/\n$/, "")), ...csv].sort();
fs.writeFileSync(datRazpored, "﻿" + glava + "\n" + vse.join("\n") + "\n");
console.log(`✓ razpored.csv (${vse.length} vrstic)`);

// Pregled z javnimi povezavami: mapa objave na GitHubu in neposredne povezave do vsake datoteke.
function beriCsv(t) {
  const vrstice = [];
  let v = [], c = "", nar = false;
  for (let i = 0; i < t.length; i++) {
    const z = t[i];
    if (nar) {
      if (z === '"' && t[i + 1] === '"') (c += '"'), i++;
      else if (z === '"') nar = false;
      else c += z;
    } else if (z === '"') nar = true;
    else if (z === ",") v.push(c), (c = "");
    else if (z === "\n") v.push(c), vrstice.push(v), (v = []), (c = "");
    else if (z !== "\r") c += z;
  }
  if (c || v.length) v.push(c), vrstice.push(v);
  return vrstice;
}
const DNEVI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
const GH = "https://github.com/LCurk/optisejv-social/tree/main/";
const ghMapa = (p) => GH + p.split("/").map(encodeURIComponent).join("/");
const [, ...pregled] = beriCsv(fs.readFileSync(datRazpored, "utf8").replace(/^﻿/, ""));
const povGlava = ["datum", "dan", "ura", "kanal", "vrsta", "aplikacija", "serija", "naslov", "mapa", "datoteke", "opis"];
const povVrstice = pregled
  .filter((r) => r.length >= 9)
  .map(([datum, ura, kanal, vrsta, aplikacija, serija, naslov, datoteke, opis]) => {
    const dat = datoteke.split(" ").filter(Boolean);
    return [
      datum,
      DNEVI[new Date(datum + "T12:00:00").getDay()],
      ura,
      kanal,
      vrsta,
      aplikacija,
      serija,
      naslov,
      dat.length ? ghMapa(path.posix.dirname(dat[0])) : "",
      dat.map((d) => javno(d)).join("\n"),
      opis,
    ];
  });
// Reddit se objavlja ročno; v pregledu je povezava do datoteke z besedilom za kopiranje.
const redditJson = path.join(MAR, "reddit/objave.json");
if (fs.existsSync(redditJson)) {
  const { datotekaObjave } = await import("./reddit.mjs");
  for (const o of JSON.parse(fs.readFileSync(redditJson, "utf8")).objave) {
    const pot = datotekaObjave(o);
    povVrstice.push([
      o.datum,
      DNEVI[new Date(o.datum + "T12:00:00").getDay()],
      o.ura,
      `Reddit ${o.subreddit}`,
      "besedilo",
      APP[o.aplikacija]?.oznaka ?? o.aplikacija,
      "",
      o.naslov,
      GH.replace("/tree/", "/blob/") + pot.split("/").map(encodeURIComponent).join("/"),
      "",
      o.besedilo,
    ]);
  }
  povVrstice.sort((x, y) => (x[0] + x[2]).localeCompare(y[0] + y[2]));
}
fs.writeFileSync(
  path.join(MAR, "razpored/vse-objave.csv"),
  "﻿" + [povGlava, ...povVrstice].map((r) => r.map(celica).join(",")).join("\n") + "\n",
);
console.log(`✓ razpored/vse-objave.csv (${povVrstice.length} objav s povezavami)`);

// Uvoz v Metricool (največ 50 objav na datoteko, kot priporoča Metricool) in v Buffer.
const mcMapa = path.join(MAR, "razpored/metricool");
const bfMapa = path.join(MAR, "razpored/buffer");
// Metricool: mesecno/<mesec>-<skupina>.csv (uvoz po mesecih) in vse/<skupina>.csv (vse naenkrat).
// Skupine: instagram-facebook-tiktok (ena objava gre na Instagram in Facebook), linkedin, youtube.
// Objave, katerih čas je ob izrisu že minil, so izpuščene. Meseci, ki jih ta zagon ne izriše,
// se preberejo iz obstoječih mesečnih datotek.
{
  const SKUPINE = ["instagram-facebook-tiktok", "linkedin", "youtube"];
  const skupina = (g) => (g === "linkedin" || g === "youtube" ? g : "instagram-facebook-tiktok");
  const zdaj = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Ljubljana" }).slice(0, 16);
  const mesMapa = path.join(mcMapa, "mesecno");
  const vseMapa = path.join(mcMapa, "vse");
  fs.mkdirSync(mesMapa, { recursive: true });
  const po = Object.fromEntries(SKUPINE.map((g) => [g, []]));
  for (const f of fs.readdirSync(mesMapa)) {
    const m = f.slice(0, 7);
    const g = SKUPINE.find((x) => f.slice(8).startsWith(x));
    if (!g || meseci.includes(m)) continue;
    po[g].push(...beriCsv(fs.readFileSync(path.join(mesMapa, f), "utf8").replace(/^\uFEFF/, "")).slice(1));
  }
  for (const [kljuc, vrstice] of Object.entries(mc)) {
    const g = skupina(kljuc.split("/")[0]);
    po[g].push(...vrstice.flatMap((v) => beriCsv(v.vrstica + "\n")));
  }
  for (const g of SKUPINE) {
    po[g] = po[g].filter((r) => r.length === MC_STOLPCI.length && `${r[1]} ${r[2].slice(0, 5)}` > zdaj);
    po[g].sort((x, y) => (x[1] + x[2]).localeCompare(y[1] + y[2]));
  }
  const pisi = (dat, vrstice) =>
    fs.writeFileSync(dat, "\uFEFF" + MC_STOLPCI.join(",") + "\n" + vrstice.map((r) => r.map(mcCelica).join(",")).join("\n") + "\n");
  for (const d of [mesMapa, vseMapa]) fs.rmSync(d, { recursive: true, force: true }), fs.mkdirSync(d, { recursive: true });
  for (const g of SKUPINE) {
    pisi(path.join(vseMapa, `${g}.csv`), po[g]);
    const poMesecih = {};
    for (const r of po[g]) (poMesecih[r[1].slice(0, 7)] ??= []).push(r);
    for (const [m, vr] of Object.entries(poMesecih)) {
      const st = Math.ceil(vr.length / 50); // Metricool priporoča največ 50 objav na datoteko
      for (let i = 0; i < st; i++)
        pisi(path.join(mesMapa, `${m}-${g}${st > 1 ? `-${i + 1}` : ""}.csv`), vr.slice(i * 50, (i + 1) * 50));
    }
  }
  console.log(`✓ razpored/metricool od ${zdaj}: ${SKUPINE.map((g) => `${g} ${po[g].length}`).join(", ")}`);
}
// Buffer: mesecno/<mesec>-<kanal>.csv in vse/<kanal>.csv; objave s pretečenim časom so izpuščene.
{
  const KANALI = ["x", "threads", "bluesky", "linkedin"];
  const zdaj = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Ljubljana" }).slice(0, 16);
  const glava = ["Text", "Image URL", "Tags", "Posting Time"];
  const mesMapa = path.join(bfMapa, "mesecno");
  const vseMapa = path.join(bfMapa, "vse");
  fs.mkdirSync(mesMapa, { recursive: true });
  // Največ 10 objav na mesec in kanal: po točkah, z raznolikostjo aplikacij.
  for (const k of Object.keys(bf)) {
    // Najprej izloči objave s pretečenim časom, da izbor zapolni 10 mest s prihodnjimi.
    const zdajsnje = bf[k].map((x, i) => i).filter((i) => bf[k][i][3] > zdaj);
    bf[k] = zdajsnje.map((i) => bf[k][i]);
    bfMeta[k] = zdajsnje.map((i) => bfMeta[k][i]);
    const meta = bfMeta[k];
    const izbrane = new Set();
    const poMes = {};
    bf[k].forEach((x, i) => (poMes[x[3].slice(0, 7)] ??= []).push(i));
    for (const idx of Object.values(poMes)) {
      const ost = [...idx];
      const izb = [];
      while (ost.length && izb.length < 10) {
        const ocena = (i) => meta[i].tocke - izb.filter((j) => meta[j].aplikacija === meta[i].aplikacija).length;
        ost.sort((a, b) => ocena(b) - ocena(a) || meta[a].datum.localeCompare(meta[b].datum));
        izb.push(ost.shift());
      }
      izb.forEach((i) => izbrane.add(i));
    }
    bf[k] = bf[k].filter((_, i) => izbrane.has(i));
  }
  const po = Object.fromEntries(KANALI.map((k) => [k, [...(bf[k] ?? [])]]));
  for (const f of fs.readdirSync(mesMapa)) {
    const k = KANALI.find((x) => f === `${f.slice(0, 7)}-${x}.csv`);
    if (!k || meseci.includes(f.slice(0, 7))) continue;
    po[k].push(...beriCsv(fs.readFileSync(path.join(mesMapa, f), "utf8").replace(/^\uFEFF/, "")).slice(1));
  }
  for (const f of fs.readdirSync(bfMapa)) if (f.endsWith(".csv")) fs.rmSync(path.join(bfMapa, f)); // stara oblika
  for (const d of [mesMapa, vseMapa]) fs.rmSync(d, { recursive: true, force: true }), fs.mkdirSync(d, { recursive: true });
  // Kot v Bufferjevi predlogi: vrednosti v narekovajih, prazna polja brez.
  const bfCelica = (v) => (v === "" || v == null ? "" : celica(v));
  const pisi = (dat, vr) => fs.writeFileSync(dat, "\uFEFF" + [glava, ...vr].map((x) => x.map(bfCelica).join(",")).join("\n") + "\n");
  for (const k of KANALI) {
    po[k] = po[k].filter((x) => x.length === 4 && x[3] > zdaj).sort((x, y) => x[3].localeCompare(y[3]));
    pisi(path.join(vseMapa, `${k}.csv`), po[k]);
    const poMesecih = {};
    for (const x of po[k]) (poMesecih[x[3].slice(0, 7)] ??= []).push(x);
    for (const [m, vr] of Object.entries(poMesecih)) pisi(path.join(mesMapa, `${m}-${k}.csv`), vr);
  }
  console.log(`✓ razpored/buffer od ${zdaj}: ${KANALI.map((k) => `${k} ${po[k].length}`).join(", ")}`);
}
