import { H, T, S, Z, ST, PP, C, Zs, V } from "./_pomoc.mjs";
const T_ = "#studio";
export default [
  // 20. 12. nedelja
  V("2026-12-20", "11:30", "demo", "Urnik v 30 sekundah", "studio-jutro", [
    H("Tvoj urnik je še vedno v *zvezku*?", "Poglej, kako ga ima pilates studio v aplikaciji.", "zvezek"),
    Z("studio-urnik", "Cel teden *na enem zaslonu*", "Inštruktor, prostor in zasedenost vsakega termina.", Zs.urnikMreza, []),
    Z("studio-urnik", "Klik na termin, *vse je tam*", "Kdo je prijavljen, koliko mest je prostih, prisotnost.", Zs.urnikPanel, [Zs.urnikPrisotnost]),
    T("1", "Konflikt? *Opozori te takoj*", "Inštruktor je že zaseden ali dvorana polna? Vidiš, še preden termin shraniš.", "reformer"),
    T("2", "Ponavljanje *v dveh klikih*", "Vsak torek ob 18.30 do konca semestra, brez prepisovanja.", "pilates"),
    C("Preizkusi urnik v demu", "Odpreš ga brez prijave."),
  ], "Urnik pilates studia ne spada v zvezek 📒\n\nV Studiu vidiš cel teden, inštruktorja, prostor in zasedenost. Konflikte ujame aplikacija, ne ti ob 7.00 zjutraj.\n\nPreizkusi demo brez prijave: studio.optisejv.si", ["#pilatesstudio", "#studiomanager", "#urnik", "#pilates", "#optisejv"]),

  V("2026-12-20", "19:00", "nasvet", "Zadnji teden pred prazniki", "studio-vecer", [
    H("Stranke pred prazniki *izginejo*. Ali res?", "3 stvari, ki jih lahko narediš ta teden.", "kava"),
    T("1", "Sporoči *urnik praznikov*", "Največ zmede nastane, ker stranka ne ve, ali je vadba 24. ali 31. decembra.", "zvezek"),
    T("2", "Odpri *januarske termine*", "Kdor že ima rezervirano, redkeje odpade. Rezervacije naj bodo vidne vnaprej.", "pilates"),
    T("3", "Ponudi *uvodni paket*", "Januar pripelje nove obraze. Pripravi paket za začetnike, preden pridejo.", "reformer"),
    Z("studio-zaslon", "Vse to je *v enem pregledu*", "Termini, stranke, čakajoče odobritve.", Zs.pregledKartice, [Zs.pregledKartice]),
    C("Pripravi studio na januar", "Aplikacija za pilates, jogo in barre."),
  ], "Pred prazniki ni nič narobe, če je v studiu mirneje. Narobe je, če stranke ne vedo, kdaj so vadbe 🎄\n\n1️⃣ Sporoči praznični urnik\n2️⃣ Odpri januarske termine vnaprej\n3️⃣ Pripravi uvodni paket za nove stranke\n\nKaj pripraviš ti? 👇", ["#pilatesstudio", "#studiomanager", "#januar", "#pilates", "#optisejv"]),

  // 21. 12. ponedeljek: zimski solsticij
  V("2026-12-21", "11:30", "praznik", "Najkrajši dan, najdaljša čakalna lista", "studio-mirno", [
    H("Danes je *najkrajši dan* v letu", "Zato imajo vadbe zvečer zasedena vsa mesta.", "zima"),
    ST("0", "mest je ostalo ob 18.30", "Na tvoji čakalni listi pa jih čaka pet.", "Poznaš ta občutek?", "pilates", { nad: "Poznaš ta občutek?" }),
    T("1", "Stranka se *vpiše sama*", "Ko je termin poln, se vpiše na čakalno listo. Ti ne počneš nič.", "telefon"),
    Z("studio-rezervacije", "Čakalna lista *v telefonu*", "Stranka vidi termin in gumb za vpis na čakalno listo.", Zs.telCakalna, [[146, 738, 224, 48]]),
    T("2", "Mesto se sprosti? *Dobi ponudbo*", "Obvestilo v aplikaciji in po e-pošti, z rokom za sprejem.", "kava"),
    C("Čakalna lista, ki dela sama", "Preizkusi v demu."),
  ], "Danes je najkrajši dan v letu ☀️ in večerne vadbe so polne.\n\nKo je termin poln, se stranka vpiše na čakalno listo. Ko se mesto sprosti, dobi ponudbo v aplikaciji in po e-pošti. Ti ne klicaš nikogar.\n\nstudio.optisejv.si", ["#zimskisolsticij", "#pilatesstudio", "#cakalnalista", "#pilates", "#optisejv"], { praznik: "Zimski solsticij" }),

  V("2026-12-21", "19:00", "stranka", "Rezervacija v treh dotikih", "studio-jutro", [
    H("Rezervacija vadbe v *treh dotikih*", "Brez klica, brez sporočila, brez čakanja.", "telefon"),
    T("1", "Izbereš *dan*", "V telefonu vidiš cel teden urnika.", "kava"),
    T("2", "Izbereš *vadbo*", "Vidiš inštruktorja, prostor in prosta mesta.", "pilates"),
    Z("studio-rezervacije", "3. Potrdiš *rezervacijo*", "Vidiš tudi rok za brezplačno odpoved.", Zs.telRezSeznam, [[44, 278, 330, 36]]),
    ST("3", "dotiki do mesta v dvorani", "Potrditev dobiš takoj, tudi po e-pošti.", "Res je tako preprosto", "joga"),
    C("Tvoje stranke bodo hvaležne", "Preizkusi kot stranka v demu."),
  ], "Rezervacija vadbe v treh dotikih 📲\n\nDan, vadba, potrditev. Stranka takoj vidi, do kdaj lahko brezplačno odpove.\n\nV demu lahko preizkusiš tudi stran stranke: studio.optisejv.si", ["#pilates", "#rezervacije", "#pilatesstudio", "#studiomanager", "#optisejv"]),

  // 22. 12. torek
  V("2026-12-22", "11:30", "lastnica", "WhatsApp kaos", "studio-lofi", [
    H("*47 sporočil* za eno vadbo", "Tako izgleda rezervacija prek WhatsAppa.", "telefon"),
    S("Znano?", ["»Imate še kakšno mesto?«", "»Lahko prestavim na četrtek?«", "»Sem že plačala paket?«"], "telefon", { minus: true }),
    PP("Odgovarjaš ponoči, ker se ti zdi nevljudno ne odgovoriti", "Stranka rezervira *sama*, ti pa ob osmih zvečer ne gledaš telefona"),
    Z("studio-pregled", "Ti vidiš le *to, kar zahteva pozornost*", "Konflikti, odsotnosti in paketi, ki se iztečejo.", Zs.p2Pozornost, [Zs.p2Pozornost]),
    T("✓", "Manj sporočil, *več vadb*", "Prosta mesta, odpovedi in čakalna lista so v aplikaciji.", "recepcija"),
    C("Vrni si večere", "Studio v demu, brez prijave."),
  ], "Če rezervacije še vedno potekajo prek WhatsAppa, veš, kako je 💬\n\nV Studiu stranka rezervira sama, odpove sama, ti pa vidiš samo tisto, kar zares zahteva pozornost.\n\nstudio.optisejv.si", ["#pilatesstudio", "#studiomanager", "#whatsapp", "#podjetnica", "#optisejv"]),

  V("2026-12-22", "19:00", "instruktor", "Prisotnost na telefonu", "studio-energija", [
    H("Inštruktorica ima *seznam v roki*", "Brez papirja in brez klica v pisarno.", "reformer"),
    Z("studio-prisotnost", "Odpreš termin, *vidiš prijavljene*", "Prisotnih: 1 od 6. Eden dotik za vsako stranko.", Zs.telPrisSeznam, [[22, 240, 122, 26]]),
    Z("studio-prisotnost", "*Prisotnost* ali *neprihod*", "Gumba sta pri vsaki stranki, tudi plačilo na mestu.", Zs.telPrisGumbi, [[40, 650, 333, 50]]),
    T("1", "Paket se *porabi sam*", "Obisk se odšteje glede na pravila studia.", "pilates"),
    T("2", "Lastnica *vidi takoj*", "Brez zvezka, brez prepisovanja ob koncu dneva.", "kava"),
    C("Za inštruktorje, ki imajo dovolj papirja", "Preizkusi kot inštruktor v demu."),
  ], "Prisotnost med vadbo je ena minuta, ne pol ure po koncu 🧘‍♀️\n\nInštruktorica odpre termin v telefonu, z dotikom označi prisotnost ali neprihod, obisk iz paketa se porabi po pravilih studia.\n\nstudio.optisejv.si", ["#pilatesinstruktor", "#pilates", "#prisotnost", "#studiomanager", "#optisejv"]),

  // 23. 12. sreda
  V("2026-12-23", "11:30", "demo", "Evidenca strank", "studio-jutro", [
    H("Kje imaš *telefonske številke* strank?", "V telefonu, v Excelu in na listku?", "zvezek"),
    PP("Excel, zvezek, WhatsApp in spomin", "*Ena kartica* za vsako stranko: podatki, paketi, rezervacije"),
    T("1", "Iskanje po *imenu ali e-pošti*", "Stranko najdeš v sekundi, tudi s šumniki: Č je pred D.", "laptop"),
    T("2", "Nova stranka *čaka na odobritev*", "Če želiš, jo odobriš z enim klikom.", "recepcija"),
    T("3", "Stranke iz Excela *uvoziš naenkrat*", "Ime, e-pošta, paket in preostali obiski.", "zvezek"),
    S("V kartici vidiš", ["osebne podatke", "pakete in obiske", "vse rezervacije"], "rastline"),
    C("Evidenca, ki ni v glavi", "Preizkusi v demu."),
  ], "Kje so podatki tvojih strank? 🗂️\n\nV Studiu ima vsaka stranka svojo kartico: podatki, paketi in rezervacije. Obstoječe stranke uvoziš iz Excela, nove odobriš z enim klikom.\n\nstudio.optisejv.si", ["#pilatesstudio", "#studiomanager", "#evidencastrank", "#excel", "#optisejv"]),

  V("2026-12-23", "19:00", "nasvet", "Paket kot darilo", "studio-prazniki", [
    H("Še nimaš darila za *prijateljico*?", "Podari ji vadbo. In pomagaj lastnici studia.", "roze"),
    T("1", "Za studio: *paket je darilo*", "Stranka kupi paket obiskov za nekoga drugega, ti ga dodeliš novi stranki.", "bozic"),
    T("2", "Za stranko: *izkušnja*, ne predmet", "Pilates ne leži v omari. Poleg tega je začetek januarja.", "pilates"),
    Z("studio-zaslon", "Paketi so *vidni na kartici stranke*", "Preostali obiski in veljavnost sta vedno pri roki.", Zs.pregledPozornost, []),
    T("3", "Veljavnost *dopišeš sam*", "Daj darilu dovolj časa, na primer 3 mesece.", "kava"),
    C("Prijetne praznike", "Paketi in stranke v enem pregledu."),
  ], "Darilo, ki ni v omari 🎁\n\nČe imaš studio: pripravi paket, ki ga lahko stranke podarijo. V Studiu ga dodeliš novi stranki in določiš veljavnost.\n\nČe si stranka: podari vadbo.\n\nstudio.optisejv.si", ["#pilatesstudio", "#darilo", "#bozic", "#pilates", "#optisejv"], { praznik: "Pred božičem" }),

  // 24. 12. četrtek
  V("2026-12-24", "15:00", "praznik", "Sveti večer, hvala", "studio-prazniki", [
    H("Hvala, da *dihamo skupaj*", "Veseli smo, da pilates studii delajo ljudi bolj zdrave.", "bozic"),
    ST("365", "dni v letu, ko se nekdo odloči za vadbo", "Zadnji dan leta bo tvoj studio spet poln.", "Pred Svetim večerom", "rastline"),
    T("✓", "Vadbe so *polne*, ker so ljudje *dobri*", "Hvala vsem inštruktorjem, ki držite studie pokonci.", "pilates"),
    C("Mirne praznike", "Vaš Studio"),
  ], "Hvala vsem, ki vodite studie, poučujete vadbe in vsak dan vstajate pred vsemi drugimi 🎄\n\nMirne praznike in nekaj dni brez urnika.\n\nstudio.optisejv.si", ["#sveti vecer".replace(" ", ""), "#pilatesstudio", "#bozic", "#hvala", "#optisejv"], { praznik: "Sveti večer" }),

  // 25. 12. petek
  V("2026-12-25", "19:00", "utrinek", "Dan po božiču", "studio-lofi", [
    H("Po božičnih dneh telo *prosi* za vadbo", "Znano? Potem tvoja stranka ve, kaj boš naredila jutri.", "potica"),
    S("Ob tvojem studiu 27. decembra", ["telefon zvoni", "e-pošta se polni", "čakalna lista raste"], "zvezek", { minus: true }),
    PP("Vsak odgovor ročno", "Stranke *rezervirajo same*, čakalna lista dela namesto tebe"),
    Z("studio-urnik", "Urnik je *odprt tudi ob prazniku*", "Stranka rezervira, ko ima čas, ne ko ti odpreš telefon.", Zs.urnikMreza, []),
    C("Jutri bo prvi delovni dan po prazniku", "Pripravi studio, preden zazvoni."),
  ], "Dan po božiču je za pilates studie kot ponedeljek, samo da gre za vse stranke hkrati 😅\n\nPrepusti rezervacije aplikaciji.\n\nstudio.optisejv.si", ["#pilates", "#pilatesstudio", "#bozic", "#studiolife", "#optisejv"], { praznik: "Božič" }),

  // 26. 12. sobota
  V("2026-12-26", "19:00", "praznik", "Dan samostojnosti in enotnosti", "studio-energija", [
    H("Dan *samostojnosti*", "Tvoj studio je tvoj posel. Tudi tvoji podatki.", "gozd"),
    T("1", "Podatki *so tvoji*", "Stranke, paketi in izvoz v CSV. Odneseš jih, kamor želiš.", "laptop"),
    T("2", "Pravila *določiš ti*", "Rok odpovedi, pozna odpoved, neprihod, čakalna lista.", "zvezek"),
    T("3", "Slovenska aplikacija *za slovenske studie*", "Slovenska abeceda, slovenski prazniki, slovenski jezik.", "pilates"),
    Z("studio-zaslon", "Nastavitve *po tvoje*", "Pravila rezervacij si prilagodiš sam.", Zs.pregledMeni, [[16, 735, 207, 36]]),
    C("Samostojno, tudi v studiu", "Preizkusi demo."),
  ], "26. december, dan samostojnosti in enotnosti 🇸🇮\n\nTudi studio naj bo samostojen: pravila odpovedi nastaviš ti, podatke izvoziš, kadar želiš.\n\nstudio.optisejv.si", ["#danssamostojnosti", "#slovenija", "#pilatesstudio", "#podjetnica", "#optisejv"], { praznik: "Dan samostojnosti in enotnosti" }),

  // 27. 12. nedelja
  V("2026-12-27", "11:30", "demo", "Paketi vadb", "studio-jutro", [
    H("10 obiskov, *veljavnost 3 mesece*", "Kako to spremljaš brez zvezka?", "zvezek"),
    T("1", "Paket *dodeliš z enim klikom*", "Izbereš stranko, paket in datum začetka.", "recepcija"),
    T("2", "Obiski se *porabljajo sami*", "Vsaka vadba, ki jo stranka obišče, odšteje en obisk.", "pilates"),
    T("3", "Zamrznitev *in podaljšanje*", "Bolezen ali dopust? Paket zamrzneš ali podaljšaš z razlogom.", "kava"),
    Z("studio-pregled", "Paket, ki se izteka, *se ti pokaže sam*", "Opozorilo: Paket se izteka, 10 obiskov, velja do 7. 11.", [798, 700, 357, 100], []),
    S("Vsaka sprememba ima", ["razlog", "datum", "uporabnika"], "voda"),
    C("Paketi brez prepirov", "Vsak obisk je zapisan."),
  ], "Paketi vadb brez zvezka 🎟️\n\nStudio vodi obiske, veljavnost, zamrznitve in podaljšanja. Vsaka sprememba ima razlog, čas in uporabnika, zato ni nobenih sporov.\n\nstudio.optisejv.si", ["#pilatesstudio", "#paketivadb", "#studiomanager", "#pilates", "#optisejv"]),

  V("2026-12-27", "19:00", "resnica", "Več vadb pomeni več dela", "studio-mirno", [
    H("Več vadb = *več dela*?", "Mit ali resnica?", "joga"),
    T("MIT", "Večji studio je *vedno bolj kaotičen*", "Težava ni v številu vadb, ampak v tem, kje je urnik.", "dvorana"),
    T("RESNICA", "Kaos nastane, ko ima vsak *svoj seznam*", "Inštruktor ima papir, ti zvezek, stranka pa sporočilo.", "zvezek"),
    Z("studio-urnik", "Zato je *ena resnica*", "Isti urnik vidijo lastnica, inštruktorji in stranke.", Zs.urnikMreza, []),
    C("Raste lahko studio, ne kaos", "Preizkusi Studio v demu."),
  ], "Več vadb ne pomeni več dela. Več različnih seznamov pomeni več dela 📋\n\nV Studiu isti urnik vidijo lastnica, inštruktorji in stranke.\n\nstudio.optisejv.si", ["#pilatesstudio", "#studiomanager", "#mitiliresnica", "#urnik", "#optisejv"]),

  // 28. 12. ponedeljek
  V("2026-12-28", "11:30", "demo", "Čakalna lista", "studio-energija", [
    H("Termin je *poln*. In zdaj?", "Večina studiev tu izgubi stranko.", "reformer"),
    T("1", "Stranka se *vpiše na čakalno listo*", "En dotik v telefonu.", "telefon"),
    T("2", "Mesto se sprosti, *ponudba gre naprej*", "V aplikaciji in po e-pošti, z rokom za sprejem.", "kava"),
    Z("studio-rezervacije", "Mesto *prevzame prva v vrsti*", "Ti ne klicaš nikogar.", Zs.telCakalna, [[146, 738, 224, 48]]),
    S("Pravila nastaviš sam", ["koliko minut velja ponudba", "kdaj se lista zapre pred začetkom"], "pilates"),
    C("Čakalna lista, ki dela sama", "Preizkusi v demu."),
  ], "Poln termin ni izgubljena stranka, če imaš čakalno listo ⏳\n\nKo se mesto sprosti, prva v vrsti dobi ponudbo v aplikaciji in po e-pošti.\n\nstudio.optisejv.si", ["#cakalnalista", "#pilatesstudio", "#reformer", "#studiomanager", "#optisejv"]),

  V("2026-12-28", "19:00", "nasvet", "Uvodni paket za januar", "studio-jutro", [
    H("Januar ti pripelje *nove stranke*", "Imaš zanje pripravljen paket?", "jutro"),
    T("1", "Paket *za začetnike*", "Na primer 3 vadbe v 3 tednih po nižji ceni. Nove stranke tvegajo manj.", "pilates"),
    T("2", "Pravilo: *prva vadba je uvodna*", "Studio lahko zahteva uvodno vadbo, preden stranka rezervira naprej.", "reformer"),
    T("3", "Po tretji vadbi *vprašaj*", "Kako je bilo? Katera vadba ji je bila všeč? Predlagaj naslednji paket.", "kava"),
    Z("studio-zaslon", "Nove stranke *vidiš na pregledu*", "Koliko jih čaka na odobritev in kdo je že rezerviral.", [280, 200, 1120, 130], [[848, 200, 252, 126]]),
    C("Pripravi se, preden zazvoni", "Studio za pilates."),
  ], "Januar je tvoj največji mesec za nove stranke 🗓️\n\n1️⃣ Uvodni paket (npr. 3 vadbe v 3 tednih)\n2️⃣ Pravilo uvodne vadbe\n3️⃣ Po tretji vadbi pogovor\n\nKaj ponudiš ti? 👇", ["#pilatesstudio", "#januar", "#novestranke", "#studiomanager", "#optisejv"]),

  // 29. 12. torek
  V("2026-12-29", "11:30", "lastnica", "Excel in zvezek", "studio-lofi", [
    H("Excel, zvezek *in en listek*", "Tako vodiš studio. Mogoče še 2027?", "zvezek"),
    PP("Rezervacije v enem zvezku, paketi v Excelu, odsotnosti na listku", "*Vse na enem mestu*: urnik, stranke, paketi, izplačila"),
    T("1", "Podatki *so povezani*", "Rezervacija porabi obisk, obisk je v paketu, paket je pri stranki.", "laptop"),
    T("2", "Konec meseca *brez računanja*", "Ure inštruktorjev in izplačila so že izračunani.", "denar"),
    Z("studio-zaslon", "Vsak dan *ena stran*", "Današnje vadbe in prijavljeni na prvi pogled.", Zs.pregledKartice, [[280, 200, 267, 126]]),
    C("2027 brez zvezka", "Preizkusi Studio."),
  ], "Če se je tvoj studio rodil v zvezku in Excelu, je to normalno ✏️ A ni potrebno, da tako ostane.\n\nUrnik, stranke, paketi in izplačila na enem mestu.\n\nstudio.optisejv.si", ["#pilatesstudio", "#excel", "#studiomanager", "#novoleto", "#optisejv"]),

  V("2026-12-29", "19:00", "stranka", "Odpoved v telefonu", "studio-vecer", [
    H("Bolna si? *Odpoved brez klica*", "In brez slabe vesti.", "telefon"),
    Z("studio-rezervacije", "Gumb *Odpovej* je pri vsaki rezervaciji", "Zraven vidiš rok za brezplačno odpoved.", Zs.telRezSeznam, [[44, 115, 114, 46]]),
    T("1", "Brezplačno do *roka*", "Če odpoveš pravočasno, se obisk vrne v paket.", "pilates"),
    T("2", "Pozno? *Pravila so jasna*", "Studio ima nastavljeno, ali se pozna odpoved računa.", "kava"),
    T("3", "Mesto *dobi druga*", "Čakalna lista se takoj premakne.", "joga"),
    C("Pošteno za stranko in studio", "Preizkusi kot stranka v demu."),
  ], "Odpoved vadbe v telefonu brez klica in pojasnjevanja 📲\n\nRok je viden pri vsaki rezervaciji. Če odpoveš pravočasno, se obisk vrne v paket, mesto pa dobi nekdo z čakalne liste.\n\nstudio.optisejv.si", ["#pilates", "#odpoved", "#rezervacije", "#pilatesstudio", "#optisejv"]),

  // 30. 12. sreda
  V("2026-12-30", "11:30", "demo", "Ure in izplačila", "studio-energija", [
    H("Konec meseca? *Izplačila inštruktorjev* v minuti", "Brez kalkulatorja.", "denar"),
    T("1", "Ure se *zapišejo same*", "Šteje vsak odvedeni termin inštruktorja.", "pilates"),
    T("2", "Postavka *na uro ali na vadbo*", "Za vsako vrsto vadbe lahko drugačna.", "reformer"),
    T("3", "Izvoz *za Excel*", "Datoteka CSV z vrstico za vsakega inštruktorja.", "laptop"),
    Z("studio-zaslon", "Moduli *Ure in izplačila*", "Stran je v meniju, vidita jo lastnik in administrator.", [0, 540, 240, 120], [[16, 580, 207, 46]]),
    C("Izplačila brez prepirov", "Preizkusi v demu."),
  ], "Obračun inštruktorjev je pri mnogih studiih nočna mora 😬\n\nV Studiu se ure štejejo same, postavka je na uro ali na vadbo, izvoz za Excel je en klik. Inštruktor vidi samo svoje ure, brez zneskov.\n\nstudio.optisejv.si", ["#pilatesstudio", "#izplacila", "#studiomanager", "#podjetnica", "#optisejv"]),

  V("2026-12-30", "19:00", "instruktor", "Bolezen in zamenjava", "studio-jutro", [
    H("Inštruktorica je *bolna*. Ob 6.30.", "Kdo bo vodil vadbo ob 7.00?", "reformer"),
    PP("Klici po vrsti, nekdo ne dvigne, stranke že čakajo", "Aplikacija *predlaga zamenjavo*, ti potrdiš"),
    T("1", "Inštruktorica *sporoči odsotnost*", "V aplikaciji, brez klica lastnici.", "telefon"),
    T("2", "Studio *predlaga zamenjavo*", "Prosti inštruktorji s pravo kompetenco za vadbo.", "pilates"),
    Z("studio-zaslon", "Težave *so na pregledu*", "Vadba brez inštruktorja in odsotnosti čakajo na tvojo odločitev.", Zs.pregledPozornost, [[964, 420, 420, 80]]),
    C("Brez panike ob 6.30", "Preizkusi v demu."),
  ], "Bolna inštruktorica ob 6.30 je nočna mora vsake lastnice 😰\n\nV Studiu inštruktorica odsotnost sporoči v aplikaciji, studio pa predlaga zamenjavo. Vadba brez inštruktorja se pokaže na pregledu.\n\nstudio.optisejv.si", ["#pilatesinstruktor", "#pilatesstudio", "#studiomanager", "#zamenjava", "#optisejv"]),

  // 31. 12. četrtek
  V("2026-12-31", "17:00", "praznik", "Silvestrovo, 365. dan", "studio-prazniki", [
    H("365. dan v letu. *Tvoj studio 2027.*", "Trije cilji za novo leto.", "ognjemet"),
    T("1", "*Ena resnica* za urnik", "Ne več: zvezek, Excel, sporočila.", "zvezek"),
    T("2", "*Stranke rezervirajo same*", "Ti vodiš studio, ne telefon.", "telefon"),
    T("3", "*Konec meseca brez stresa*", "Paketi in izplačila izračunani.", "denar"),
    C("Srečno 2027", "Studio ti pomaga. Demo je brez prijave."),
  ], "Srečno 2027! 🎆\n\nTri želje za tvoj studio: ena resnica za urnik, stranke rezervirajo same, konec meseca brez stresa.\n\nstudio.optisejv.si", ["#silvestrovo", "#novoleto2027", "#pilatesstudio", "#studiomanager", "#optisejv"], { praznik: "Silvestrovo, 365. dan v letu" }),
];
