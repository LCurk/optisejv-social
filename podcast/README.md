# Podcast OptiSejv: »Manj administracije«

Kratke epizode za YouTube (in Spotify), 8 do 12 minut, ena na teden ali na dva tedna. Vsebina pride iz člankov na portalu, zato je vsaka trditev preverjena in ima povezavo.

## Oblika vsake epizode

**Ena tema, trije koraki, eno orodje.**

| Del | Trajanje | Kaj |
| --- | --- | --- |
| Hook | 0:00–0:30 | Ena številka ali situacija, v kateri se poslušalec prepozna. Brez pozdravov in uvodne glasbe. |
| Kdo smo | 0:30–0:50 | En stavek o OptiSejvu in o čem je epizoda. |
| Trije koraki | 0:50–8:00 | Vsak korak: zakaj, primer s številkami, kaj narediš danes. |
| Orodje | 8:00–9:00 | Brezplačni kalkulator ali članek na portalu, ki naredi isto. |
| Povzetek in vprašanje | 9:00–10:00 | Trije koraki v treh stavkih, vprašanje za komentarje, naslednja epizoda. |

Scenarij je napisan za govor: kratki stavki, številke povedane tako, kot jih izgovoriš. Ni treba brati dobesedno, drži se zaporedja in številk.

## Epizode

| Št. | Naslov | Za koga | Vir |
| --- | --- | --- | --- |
| 1 | [Zakaj je tvoja urna postavka prenizka](01-urna-postavka.md) | freelancerji, s.p. | `freelancer/kako-izracunati-urno-postavko` |
| 2 | [Kako doseči, da stranka plača v roku](02-placilo-v-roku.md) | freelancerji, s.p. | `freelancer/predujem-in-placilni-roki` |
| 3 | [Sedem ukrepov proti neprihodom na vadbe](03-neprihodi.md) | lastniki studiev | `studio/manj-neprihodov-na-vadbe` |

## Umetni glas (brez snemanja)

Vse tri epizode so že zgenerirane s slovenskim umetnim glasom Artur (prost model Piper, podatki pod licenco CC BY 4.0, zato je avtorstvo v opisu za YouTube):

```bash
python3 scripts/podcast_glas.py 1 2 3
```

Skripta prebere scenarij (od »Hook« do odsekov), popravi izgovorjavo (OptiSejv, freelancer, naslov portala), doda kratko glasbo na začetku in koncu, izenači glasnost na -16 LUFS in zapiše `posnetki/<št>.m4a`, `posnetki/<št>.json` (časi poglavij in odstavkov) ter čase odsekov v `epizode.json` (po polju `fraza`). Epizode trajajo 5,5 do 7 minut.

Umetni glas je dober za začetek. Ko posnameš svoj glas, ga shrani pod istim imenom in ponovno zaženi samo `podcast.mjs`; čase odsekov takrat vpiši ročno.

## Snemanje (lastni glas)

- **Oprema:** telefon in mikrofon za ovratnik (okoli 20 €). Snemaj v majhnem prostoru z zavesami ali omaro, ne v kopalnici ali prazni sobi.
- **Video:** telefon na stojalu v višini oči, pokončno ali ležeče. Če ne želiš biti v kadru, posnemi samo zvok, video naredi skripta (spodaj).
- **Zvok:** posnetek naloži na GitHub v mapo `podcast/posnetki/` kot `<št>.m4a` (ali `.wav`, `.mp3`): v repozitoriju »Add file« → »Upload files«. Prve tri sekunde tišine pomagajo pri čiščenju šuma.
- Napake ne ustavijo snemanja: počakaj dve sekundi in ponovi stavek. Rezi so v urejanju.

## Iz posnetka do objav

```bash
node scripts/podcast.mjs 1
```

Skripta (ali Claude, ko ga prosiš »naredi video iz epizode 1«) iz `posnetki/1.m4a` naredi:

1. **YouTube video 16 : 9** (`izhod/1/epizoda.mp4`): ozadje v barvi znamke, naslov epizode, valovna oblika zvoka in napredek.
2. **Naslovnico** (`izhod/1/naslovnica.jpg`) in **`youtube.txt`** (naslov, opis in poglavja z dejanskimi časi).
3. **Tri kratke odseke 9 : 16** (`izhod/1/odsek-1.mp4` …) za Reels, TikTok in Shorts, iz časov, ki jih vpišeš v `epizode.json` (`odseki`). Najboljši odseki so hook, en primer s številkami in povzetek.

**Podnapisi:** samodejni podnapisi YouTube, Instagrama in TikToka za slovenščino niso zanesljivi (preveri, ali jih orodje sploh ponudi). Najhitreje: v YouTube Studiu → Podnapisi → Dodaj jezik slovenščina → »Samodejna sinhronizacija« in prilepi besedilo scenarija, kot si ga povedal. Če možnost ni na voljo, napise vtipkaj ročno ali jih izpusti; valovna oblika in naslov povesta dovolj, da gledalec ostane.

## Objava

- **YouTube:** naslov iz scenarija, opis s povezavami (povezave v opisu dolgega videa so klikljive), poglavja s časi iz tabele zgoraj. Shorts iz iste epizode poveži z »Povezani videoposnetek«.
- **Spotify for Creators:** isti zvok kot podcast, če želiš tudi poslušalce brez slike.
- **Instagram, TikTok, LinkedIn:** odseki iz epizode, en na dan v tednu po epizodi.

Mapa `izhod/` ni v repozitoriju (videi so veliki): Claude ti datoteke pošlje neposredno.
