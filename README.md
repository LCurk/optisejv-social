# OptiSejv · družbena omrežja

Objave, videi, podcast in razpored za profile OptiSejv (Instagram, TikTok, LinkedIn, YouTube). Repozitorij je javen, da imajo slike in videi javne povezave, ki jih Metricool in Buffer potrebujeta pri množičnem uvozu.

Vsebina je samo marketinško gradivo: nič zasebnega, nobenih podatkov strank.

## Kaj je kje

| Mapa | Kaj |
| --- | --- |
| `instagram/<mesec>/` | `objave.json` (vir resnice), `PLAN.md` in `po-dnevih/<datum>-<dan>/` z `NAVODILA.md`, slikami, reeli in opisi |
| `tiktok/<mesec>/` | iste objave za TikTok (1080 × 1920) |
| `linkedin/<mesec>/` | do 3 objave na teden, carouseli kot PDF, povezava za prvi komentar |
| `tiktok-studio/<mesec>/` | serija **Studio** (aplikacija za pilates, jogo in barre studie): 20 TikTok videov na mesec od 20. 12. 2026 do 30. 4. 2027, `PLAN.md`, `po-dnevih/<datum>-<dan>/NAVODILA.md` in ena mapa na video (`video.mp4`, `naslovnica.jpg`, `opis.txt`). Vir: `studio/vsebina/<mesec>.mjs` |
| `tiktok-studio/youtube-shorts/` | kratki navpični videi (približno 33 s) za vsak vodnik, članek in orodje razdelka Studio na portalu, za YouTube Shorts in TikTok |
| `youtube-studio/` | dolgi YouTube videi (16 : 9, 2 do 3 min) za vsak vodnik, članek in orodje razdelka Studio: `<št>-<tema>/{youtube.mp4,naslovnica.jpg,opis.txt}`, `PLAN.md`, `razpored.csv` |
| `studio/` | vsebina serije Studio: `vsebina/*.mjs` (vir besedil), `fotografije/` (fotografije iz resničnega življenja z avtorjem in licenco v `fotografije.json`), `<mesec>/objave.json` |
| `razpored/studio/` | uvoz v Metricool za serijo Studio (`metricool-<mesec>.csv`, `metricool-youtube-shorts.csv`, `metricool-youtube-dolgi.csv`) in pregled `vse-objave.csv` |
| `youtube/<mesec>/` | navodila za YouTube Shorts (video je v mapi TikTok) |
| `videi/` | predstavitveni videi aplikacij z glasbo (9 : 16 in 4 : 5) |
| `podcast/` | scenariji, posnetki (`posnetki/`) in videi epizod in odsekov (`izhod/`) |
| `glasba/` | lastne glasbene podlage brez avtorskih pravic tretjih |
| `zasloni/` | posnetki zaslonov aplikacij |
| `razpored.csv` | vse objave vseh kanalov v eni tabeli (pregled) |
| `razpored/vse-objave.csv` | vse objave vseh kanalov s povezavami: mapa objave na GitHubu in neposredna povezava do vsake slike, videa ali PDF-ja (pregled, Google Sheets) |
| `reddit/` | objave za Reddit: vse v eni datoteki (`vse-objave.md` za kopiranje, `vse-objave.csv` za preglednico), `PLAN.md`, ena datoteka na objavo z naslovom, besedilom, prvim komentarjem in odgovori (vir `reddit/objave.json`) |
| `razpored/metricool/mesecno/` | uvoz v Metricool po mesecih: `<mesec>-instagram-facebook-tiktok.csv` (nad 50 objav razdeljeno na `-1`, `-2`), `<mesec>-linkedin.csv`, `<mesec>-youtube.csv` |
| `razpored/metricool/dodatne/` | samo objave, ki jih v Metricoolu še ni (`python3 scripts/dodatne.py <commit_uvoza> <od> <do>`): primerja z že uvoženo različico, da se nič ne podvoji |
| `razpored/metricool/vse/` | isto za vse mesece naenkrat: `instagram-facebook-tiktok.csv`, `linkedin.csv`, `youtube.csv` |
| `razpored/buffer/mesecno/`, `razpored/buffer/vse/` | uvoz v Buffer za X, Threads, Bluesky in LinkedIn, po mesecih ali vse naenkrat |
| `scripts/` | skripte, ki vse to izrišejo |

## Uvoz v Metricool

1. Metricool → **Planner** → meni s tremi pikami nad koledarjem → **Import CSV**.
2. Naloži datoteko iz `razpored/metricool/mesecno/` (po mesecih, pod 50 objav) ali iz `razpored/metricool/vse/` (vsi meseci naenkrat). Datoteke `linkedin` in `youtube` uvozi samo, če sta ti omrežji povezani, sicer uvoz javi napako. Objave, katerih čas je ob izrisu že minil, so izpuščene. Če Metricool velike datoteke ne sprejme, uvozi mesečne.
3. V predogledu izberi obliko datuma **YYYY-MM-DD** in časa **HH:mm:ss**.
4. Preglej opozorila in uvozi.

V datotekah `instagram-facebook-tiktok` gre ista objava hkrati na Instagram in Facebook stran (reel kot reel, carousel kot objava z več slikami). Ostala omrežja imajo svoje vrstice, ker se opis, ura in format razlikujejo. Slike, videi in PDF imajo javne povezave na `cdn.jsdelivr.net/gh/LCurk/optisejv-social@main/…` (jsDelivr, CDN za javne repozitorije na GitHubu, ki vrne pravilno vrsto datoteke; nove datoteke so tam vidne v nekaj minutah do 12 urah). Datoteke morajo biti na veji `main`.

Glava in zapis vrednosti (`true`/`false` brez narekovajev) sta enaka Metricoolovi predlogi (Import CSV → Download template), preverjeno decembra 2026. Če Metricool predlogo spremeni, posodobi `MC_STOLPCI` v `scripts/kanali.mjs`.

**Česa Metricool ne naredi namesto tebe:**
- **Glasba:** vsi reeli imajo vgrajeno našo glasbo v ozadju (`glasba/`, brez avtorskih pravic; `scripts/zvok.mjs` izbere skladbo po polju `zvok` v objavi). TikTok foto objave imajo `TikTok Auto Add Music`, zato jim TikTok sam doda glasbo. Priljubljenih zvokov iz knjižnice Instagrama ali TikToka prek uvoza ni mogoče dodati; za to objavo objaviš ročno. Instagram carouseli so brez glasbe.
- **Zgodbe** z anketami in kvizi niso v uvozu, ker nalepk ni mogoče dodati prek CSV. Objavi jih ročno po `NAVODILA.md`.

## Uvoz v Buffer

Buffer pri množičnem uvozu sprejme samo besedilo in eno sliko (brez videov in carouselov), stolpci `Text`, `Image URL`, `Tags`, `Posting Time` (`YYYY-MM-DD HH:mm`). Datoteke so po kanalih:

- `x`, `threads`, `bluesky`: vsaka objava z Instagrama v kratki obliki (začetek opisa do ~260 znakov in povezava), s prvo sliko ali naslovnico reela.
- `linkedin`: besedilo LinkedIn objave s povezavo v besedilu (Buffer ne zna prvega komentarja), namesto dokumenta ali videa prva slika oziroma naslovnica.

`razpored/buffer/mesecno/<mesec>-<kanal>.csv` za uvoz po mesecih, `razpored/buffer/vse/<kanal>.csv` za vse naenkrat. Objave, katerih čas je ob izrisu že minil, so izpuščene. V Bufferju: kanal → **Bulk upload** (ali Publish → … → Bulk upload) → naloži datoteko za ta kanal. Brezplačni paket ima v vrsti največ 10 objav na kanal, zato ima vsak kanal **največ 10 objav na mesec**: izbor po točkah (nasveti in dokumenti najprej, kratke predstavitve »v 10 sekundah« in čestitke zadnje, aplikacije se izmenjujejo; polje `linkedin_prednost` v `objave.json` doda točke). Mesečno datoteko uvoziš, ko je prejšnji mesec objavljen.

LinkedIn uvozi samo v eno orodje (Metricool ali Buffer), sicer se objave podvojijo.

Za vse ostalo (reeli, carouseli, TikTok, Shorts) je Metricool boljša izbira.

## Reddit

Reddit ni v Metricoolu ali Bufferju, zato objavljaš ročno: odpri datoteko za tisti dan v `reddit/<mesec>/`, kopiraj naslov in besedilo, po objavi dodaj prvi komentar.

- **Subredditi:** večinoma `r/Slovenia`, za stanovanje in cimre `r/ljubljana`. Pred prvo objavo preberi pravila (stranska vrstica, zavihek About): nekateri prepovedujejo samopromocijo ali zahtevajo oznako (flair). Pravila iz tega okolja niso bila preverjena.
- **Ton:** objava je vprašanje skupnosti z uporabnim povzetkom, ne oglas. Povezava ni v besedilu, samo v prvem komentarju z razkritjem »delam pri OptiSejv«, in samo, če pravila to dovolijo.
- **Pogostost:** dve objavi na mesec. Reddit kaznuje račune, ki večinoma objavljajo svoje povezave, zato med objavami komentiraj tudi druge teme (vodilo: devet od desetih prispevkov brez povezave).
- **Račun:** nov račun brez zgodovine pogosto obtiči v filtru proti neželeni vsebini. Pred prvo objavo nekaj tednov komentiraj.
- Povezave imajo `utm_source=reddit`, da v analitiki portala vidiš obiske z Reddita.
- Po urejanju `reddit/objave.json` zaženi `node scripts/reddit.mjs`, nato `node scripts/kanali.mjs` za skupni pregled.

## Excel in Google Sheets

Datotek CSV ne shranjuj iz slovenskega Excela: zapiše podpičja namesto vejic in pokvari šumnike, nato jih Metricool ne prebere. Za pregled odpri `razpored/vse-objave.csv` v Google Sheets (Datoteka → Uvozi). Če urejaš v Excelu, shrani kot »CSV UTF-8 (z vejicami ločene vrednosti)«. Metricool ne zna prebrati povezave do mape, zato imajo datoteke za uvoz povezavo do vsake datoteke posebej (`Picture Url 1` … `10`).

## Ponovni izris

Potrebuješ Node 22, Playwright s Chromiumom, ffmpeg, Python 3 z numpy in Pillow, za podcast še `pip install piper-tts` in glas `sl_SI-artur-medium` (Hugging Face, `rhasspy/piper-voices`).

```bash
node scripts/izdelaj.mjs 2027-01
```

```bash
node scripts/izdelaj.mjs 2027-01 --tiktok
```

```bash
node scripts/kanali.mjs
```

`kanali.mjs` napiše LinkedIn, YouTube Shorts, `razpored.csv`, `razpored/vse-objave.csv` in datoteke za Metricool in Buffer. Predstavitveni videi: `node scripts/predstavitve.mjs`, glasba: `python3 scripts/glasba.py`, podcast: `python3 scripts/podcast_glas.py 1` in `node scripts/podcast.mjs 1`. Podrobnosti so v `podcast/README.md`.

### Serija Studio

Videi za aplikacijo Studio (studio.optisejv.si) in vodnike ter orodja na portalu. Zasloni so posnetki prave aplikacije (`zasloni/studio-*.webp`) in prava orodja na portalu (`zasloni/portal-*.webp`), fotografije so CC0, javna last ali CC BY (`studio/fotografije/`), glasba je lastna (`glasba/studio-*.m4a`, `python3 scripts/glasba-studio.py`).

```bash
node scripts/studio.mjs vsebina
```

```bash
node scripts/studio.mjs 2027-01
```

```bash
node scripts/studio-yt.mjs vsebina && node scripts/studio.mjs youtube-shorts
```

```bash
node scripts/studio-yt.mjs dolgi
```

```bash
node scripts/studio-razpored.mjs
```

Prvi ukaz iz `studio/vsebina/*.mjs` napiše `objave.json`, drugi izriše vse videe meseca (z drugim argumentom samo video z istim začetkom id-ja), tretji kratke videe za vodnik in orodja, četrti dolge YouTube videe, peti razpored za Metricool.

Opis postopka in pravila vsebine so v bazi znanja portala (repozitorij `saas-portal`, stran `docs/knowledge/common/instagram.md`).

## Avtorstvo

- Fotografije narave: Wikimedia Commons (CC0, CC BY); avtor in licenca sta v `instagram/fotografije/fotografije.json` in na koncu opisa objave.
- Glas podcasta: Artur (Piper TTS, model ppisljar, podatki Artur CC BY 4.0).
- Glasba: sintetizirana s `scripts/glasba.py` in `scripts/glasba-studio.py`.
- Fotografije serije Studio: Wikimedia Commons (CC0, javna last, CC BY); avtor in licenca sta v `studio/fotografije/fotografije.json` in na koncu opisa videa. Na fotografijah so lahko prepoznavni ljudje: pred objavo preveri pogoje posamezne datoteke ali uporabi lastne posnetke.
