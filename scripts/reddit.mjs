// Objave za Reddit: iz reddit/objave.json napiše eno datoteko na objavo in pregled.
//   node scripts/reddit.mjs
// Izhod:
//   reddit/<mesec>/<datum>-<dan>-<id>.md   naslov, besedilo, prvi komentar in odgovori za kopiranje
//   reddit/PLAN.md                         vse objave po datumih
// Reddit nima množičnega uvoza v Metricool ali Buffer, zato se objavlja ročno.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const koren = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const mapa = path.join(koren, "reddit");
const { objave } = JSON.parse(fs.readFileSync(path.join(mapa, "objave.json"), "utf8"));
const DNEVI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];

export const dan = (datum) => DNEVI[new Date(datum + "T12:00:00").getDay()];
export const datotekaObjave = (o) => `reddit/${o.datum.slice(0, 7)}/${o.datum}-${dan(o.datum)}-${o.id}.md`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const d of fs.readdirSync(mapa)) {
    if (/^\d{4}-\d{2}$/.test(d)) fs.rmSync(path.join(mapa, d), { recursive: true });
  }
  const urejene = [...objave].sort((a, b) => (a.datum + a.ura).localeCompare(b.datum + b.ura));
  let plan = "# Reddit: razpored objav\n\nObjavljaš ročno (Reddit nima uvoza v Metricool ali Buffer). Pred prvo objavo v subredditu preberi njegova pravila. Postopek je v `README.md`.\n\n| Datum | Ura | Subreddit | Naslov | Datoteka |\n| --- | --- | --- | --- | --- |\n";
  for (const o of urejene) {
    const pot = datotekaObjave(o);
    fs.mkdirSync(path.dirname(path.join(koren, pot)), { recursive: true });
    let t = `# ${o.datum} (${dan(o.datum)}) ob ${o.ura}: ${o.subreddit}\n\n`;
    t += `1. Odpri https://www.reddit.com/${o.subreddit}/submit in izberi objavo z besedilom (Text).\n`;
    t += "2. Prilepi naslov in besedilo spodaj. Izberi ustrezno oznako (flair), če jo subreddit zahteva.\n";
    t += "3. Takoj po objavi dodaj prvi komentar z razkritjem, če pravila subreddita dovolijo povezave. Sicer povezavo pošlji samo tistemu, ki jo vpraša.\n";
    t += "4. Prvi dve uri odgovarjaj na komentarje. Na kritiko odgovori stvarno, brez prodaje.\n\n";
    t += `## Naslov\n\n${o.naslov}\n\n## Besedilo\n\n${o.besedilo}\n\n`;
    if (o.prvi_komentar) t += `## Prvi komentar\n\n${o.prvi_komentar}\n\n`;
    if (o.odgovori?.length) {
      t += "## Pripravljeni odgovori\n\n";
      for (const [v, a] of o.odgovori) t += `**${v}**\n\n${a}\n\n`;
    }
    fs.writeFileSync(path.join(koren, pot), t.trimEnd() + "\n");
    plan += `| ${o.datum} (${dan(o.datum)}) | ${o.ura} | ${o.subreddit} | ${o.naslov.replace(/\|/g, "/")} | [odpri](${pot.replace(/^reddit\//, "")}) |\n`;
  }
  fs.writeFileSync(path.join(mapa, "PLAN.md"), plan);
  // Vse objave v eni datoteki: za branje (Markdown) in za preglednico (CSV).
  const celica = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  let vse = "# Reddit: vse objave\n\nObjavljaš ročno, po vrsti. Pred prvo objavo v subredditu preberi njegova pravila.\n";
  const vrstice = [["datum", "dan", "ura", "subreddit", "naslov", "besedilo", "prvi_komentar", "odgovori"]];
  for (const o of urejene) {
    const odg = (o.odgovori ?? []).map(([v, a]) => `${v} → ${a}`).join("\n");
    vse += `\n---\n\n## ${o.datum} (${dan(o.datum)}) ob ${o.ura} · ${o.subreddit}\n\n**Naslov:** ${o.naslov}\n\n**Besedilo:**\n\n${o.besedilo}\n\n`;
    if (o.prvi_komentar) vse += `**Prvi komentar:** ${o.prvi_komentar}\n\n`;
    if (odg) vse += `**Pripravljeni odgovori:**\n\n${(o.odgovori ?? []).map(([v, a]) => `- *${v}* ${a}`).join("\n")}\n`;
    vrstice.push([o.datum, dan(o.datum), o.ura, o.subreddit, o.naslov, o.besedilo, o.prvi_komentar ?? "", odg]);
  }
  fs.writeFileSync(path.join(mapa, "vse-objave.md"), vse.trimEnd() + "\n");
  fs.writeFileSync(path.join(mapa, "vse-objave.csv"), "\uFEFF" + vrstice.map((r) => r.map(celica).join(",")).join("\n") + "\n");
  console.log(`✓ reddit: ${urejene.length} objav`);
}
