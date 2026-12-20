import { H, T, S, Z, ST, PP, C, Zs, V } from "./_pomoc.mjs";
export default [
  V("2027-03-01", "19:00", "praznik", "Meteorološka pomlad", "studio-jutro", [
    H("1. marec: *pomlad se začne* (po meteorološko)", "Stranke spet dvignejo glavo.", "pomlad"),
    T("1", "Pomlad je *drugi januar*", "Mnogi se po zimi spet odločijo za gibanje.", "pilates"),
    T("2", "Odpri *spomladanske termine*", "Stranke so vesele jutranjih vadb, ko je zunaj že svetlo.", "jutro"),
    T("3", "Pripravi *pomladni paket*", "Osem vadb v šestih tednih, za tiste, ki se vračajo.", "kava"),
    Z("studio-urnik", "Nov termin *v sekundah*", "In aplikacija sama preveri konflikte.", Zs.urnikMreza, []),
    C("Pomlad v studiu", "Pripravljeno."),
  ], "1. marec, začetek meteorološke pomladi 🌱\n\nStranke se vračajo. Odpri jutranje termine, pripravi pomladni paket in preveri urnik.\n\nstudio.optisejv.si", ["#pomlad", "#marec", "#pilatesstudio", "#studiomanager", "#optisejv"], { praznik: "Meteorološka pomlad" }),

  V("2027-03-03", "19:00", "demo", "Odpoved vadbe", "studio-energija", [
    H("Inštruktorica je zbolela. *Vadba odpade.*", "Kaj se zgodi s 8 rezerviranimi strankami?", "reformer"),
    T("1", "Odpoveš *termin*", "Ali pa ta termin in vse naslednje.", "zvezek"),
    T("2", "Obiski *se vrnejo*", "V pakete strank, samodejno.", "pilates"),
    T("3", "Stranke *dobijo obvestilo*", "V aplikaciji in po e-pošti.", "telefon"),
    Z("studio-urnik", "Odpoved je *vidna v koledarju*", "Termin je pobarvan in označen.", [688, 468, 90, 100], [[688, 468, 90, 100]]),
    C("Brez klicev 8 strankam", "Preizkusi v demu."),
  ], "Odpoved vadbe pomeni 8 klicev, če nimaš aplikacije 📞\n\nV Studiu termin odpoveš, obiski se vrnejo v pakete, stranke dobijo obvestilo.\n\nstudio.optisejv.si", ["#pilatesstudio", "#odpoved", "#studiomanager", "#pilates", "#optisejv"]),

  V("2027-03-05", "19:00", "lastnica", "Gotovina v predalu", "studio-lofi", [
    H("Gotovina v predalu, *račun v zvezku*", "Koliko je vplačano za marec?", "denar"),
    S("Težave plačila na mestu", ["nihče ne ve, kdo je plačal", "gotovina brez zapisa", "računi na koncu meseca"], "zvezek", { minus: true }),
    PP("Plačilo pri vhodu, zapis nekje drugje", "Inštruktorica označi *plačilo na mestu* pri stranki"),
    Z("studio-prisotnost", "Plačilo *je viden status*", "Plačano ali neplačano, gotovina ali kartica.", Zs.telPrisSeznam, [[40, 610, 250, 36]]),
    C("Denar je viden", "Tudi ob pol enajstih zvečer."),
  ], "Plačilo na mestu je lahko pregledno 💶\n\nInštruktorica označi plačilo pri stranki, lastnica pa vidi, kdo je plačal in kdo ne.\n\nstudio.optisejv.si", ["#placilo", "#pilatesstudio", "#studiomanager", "#podjetnica", "#optisejv"]),

  V("2027-03-07", "11:00", "stranka", "Zakaj moja rezervacija čaka", "studio-vecer", [
    H("Rezervirala sem, a piše *čaka*", "Kaj to pomeni?", "telefon"),
    T("1", "Studio *potrjuje ročno*", "Nekateri studii vsako rezervacijo potrdijo sami.", "kava"),
    T("2", "Dobiš *obvestilo*", "Ko lastnica potrdi, se stanje spremeni v potrjena.", "pilates"),
    T("3", "Odpoved *je možna*", "Tudi, ko rezervacija še čaka.", "zvezek"),
    Z("studio-rezervacije", "Stanje je *vedno vidno*", "Potrjena, čaka, na čakalni listi.", Zs.telRezSeznam, [[290, 210, 78, 30]]),
    C("Jasno, kaj se dogaja", "Preizkusi kot stranka."),
  ], "Rezervacija, ki čaka na potrditev, ni izgubljena ⏳\n\nNekateri studii vse rezervacije potrjujejo ročno. Ko lastnica potrdi, dobiš obvestilo.\n\nstudio.optisejv.si", ["#pilates", "#rezervacija", "#pilatesstudio", "#stranka", "#optisejv"]),

  V("2027-03-08", "11:00", "praznik", "Dan žena", "studio-prazniki", [
    H("8. marec: *hvala, lastnice studiev*", "Pilates je poln žensk, ki delajo.", "roze"),
    T("1", "Vodite *studie*", "Ob poučevanju, računovodstvu in komunikaciji s strankami.", "pilates"),
    T("2", "Skrbite *za zdravje*", "Za druge, za sebe pa pogosto zadnje.", "joga"),
    T("3", "Zaslužite *več časa*", "Pustite administracijo aplikaciji.", "kava"),
    C("Vse najboljše za vaš dan", "Preizkusi Studio."),
  ], "8. marec je tudi vaš dan, ženske, ki vodite studie 🌷\n\nHvala za zdravje, ki ga širite. Naj aplikacija opravi administracijo, vi pa ostanite pri tem, kar najraje počnete.\n\nstudio.optisejv.si", ["#8marec", "#danzena", "#pilatesstudio", "#podjetnica", "#optisejv"], { praznik: "Mednarodni dan žensk" }),

  V("2027-03-10", "19:00", "nasvet", "Presledek med vadbami", "studio-mirno", [
    H("Vadba ob 18.00, naslednja ob 18.55. *Prepozno?*", "Premalo časa med termini.", "ura"),
    T("1", "Dodaj *presledek*", "Pet do deset minut za čiščenje in prihod novih strank.", "dvorana2"),
    T("2", "Pomisli *na inštruktorja*", "Tudi on rabi vodo in vrata, da se zamenja.", "voda"),
    T("3", "Aplikacija *pove*", "Ko inštruktor nima časa, opozori na konflikt.", "reformer"),
    Z("studio-urnik", "Konflikt *vidiš pred objavo*", "Opozorilo o preseženi kapaciteti in zasedenem inštruktorju.", Zs.urnikMreza, []),
    C("Urnik, ki diha", "Studio pazi na konflikte."),
  ], "Presledek med vadbami je pomemben ⏱️\n\n1️⃣ Pet do deset minut\n2️⃣ Misli na inštruktorja\n3️⃣ Aplikacija opozori na konflikte\n\nstudio.optisejv.si", ["#pilatesstudio", "#urnik", "#studiomanager", "#nasvet", "#optisejv"]),

  V("2027-03-12", "19:00", "demo", "Kartica stranke brez računa", "studio-jutro", [
    H("Stranka ne mara aplikacij? *Vpiši jo ti.*", "In pozneje se poveže.", "recepcija"),
    T("1", "Dodaj *kartico*", "Ime, e-pošta, telefon.", "zvezek"),
    T("2", "Dodeli *paket*", "Takoj lahko začne hoditi na vadbe.", "pilates"),
    T("3", "Stranka se *kasneje registrira*", "Z istim e-naslovom se kartica poveže z računom.", "telefon"),
    Z("studio-zaslon", "Vse stranke *so na enem seznamu*", "Z računom in brez.", Zs.pregledMeni, [[16, 395, 207, 36]]),
    C("Tudi tisti brez telefona", "So lahko stranke."),
  ], "Stranka, ki noče aplikacije, ne bo izgubljena 📇\n\nVpišeš jo ročno, dodeliš paket, ob registraciji z istim e-naslovom se kartica poveže z računom.\n\nstudio.optisejv.si", ["#pilatesstudio", "#stranke", "#studiomanager", "#evidenca", "#optisejv"]),

  V("2027-03-14", "11:00", "praznik", "Pi dan, matematika studia", "studio-lofi", [
    H("14. 3. je *Pi dan*. Pa računajmo.", "Koliko te stane ena vadba?", "zvezek"),
    T("1", "Plača *inštruktorja*", "Na primer 20 € na uro za 60-minutno vadbo.", "pilates"),
    T("2", "Prostor in *oprema*", "Najemnina, elektrika, čiščenje, razdeljeno na vadbe.", "reformer"),
    T("3", "Deliš s *številom strank*", "Pri 6 strankah mora vadba pokriti vse stroške.", "denar"),
    C("Izračunaj z orodjem", "Kalkulator na portalu optisejv.si"),
  ], "Pi dan: računamo, koliko te stane ena vadba 🧮\n\nPlača inštruktorja + prostor + oprema, deljeno s številom strank. Šele potem določiš ceno.\n\nKalkulator najdeš na portalu OptiSejv.", ["#piday", "#pilatesstudio", "#cenavadbe", "#studiomanager", "#optisejv"], { praznik: "Pi dan" }),

  V("2027-03-15", "19:00", "instruktor", "Zamenjava termina", "studio-energija", [
    H("Prosijo te, da *vskočiš*. Ali lahko?", "Preveri v telefonu.", "pilates"),
    T("1", "Dobiš *predlog*", "Studio predlaga inštruktorje s pravo kompetenco.", "telefon"),
    T("2", "Sprejmeš *ali zavrneš*", "En dotik.", "kava"),
    T("3", "Termin je *tvoj*", "Pojavi se v tvojem urniku in koledarju.", "reformer"),
    Z("studio-urnik", "Inštruktor *je viden pri terminu*", "Lastnica ga lahko zamenja v sekundi.", Zs.urnikPanel, [[1000, 305, 140, 30]]),
    C("Za inštruktorje, ki znajo vskočiti", "Preizkusi v demu."),
  ], "Zamenjava inštruktorja ni več serija klicev 📲\n\nStudio predlaga inštruktorje z ustrezno kompetenco, ti sprejmeš ali zavrneš.\n\nstudio.optisejv.si", ["#pilatesinstruktor", "#zamenjava", "#pilatesstudio", "#studiomanager", "#optisejv"]),

  V("2027-03-17", "19:00", "resnica", "Čakalna lista je slab znak", "studio-vecer", [
    H("»Čakalna lista pomeni, *da ne zmorem*«", "Mit ali resnica?", "dvorana"),
    T("MIT", "Čakalna lista je *neuspeh*", "Pomeni, da nekdo želi priti, pa ni prostora.", "reformer"),
    T("RESNICA", "Čakalna lista je *signal*", "Dodaj termin ali ga podaljšaj. Povpraševanje je že tam.", "zvezek"),
    T("TRIK", "Ponudi *drugi termin*", "Stranka na čakalni listi je pripravljena vzeti drug termin.", "pilates"),
    C("Čakalna lista je zlato", "Studio ti jo vodi."),
  ], "Čakalna lista ni težava, ampak signal 🚦\n\nTam so stranke, ki že želijo priti. Dodaj termin ali pa jim ponudi drugega.\n\nstudio.optisejv.si", ["#mitiliresnica", "#cakalnalista", "#pilatesstudio", "#studiomanager", "#optisejv"]),

  V("2027-03-19", "19:00", "lastnica", "Nepovabljeni gostje", "studio-energija", [
    H("Nekdo se je *vpisal v studio*. Kdo je to?", "Tvoj studio ni javna telovadnica.", "recepcija"),
    T("1", "Vklopi *odobritev*", "Nova stranka čaka na tvoj klik.", "pilates"),
    T("2", "Vidiš *kdo čaka*", "Na pregledu je števec, na seznamu stranke filter.", "laptop"),
    T("3", "Odobriš *z enim klikom*", "Ali pa zavrneš.", "kava"),
    Z("studio-zaslon", "Stranke *čakajo na odobritev*", "Pri kartici Stranke piše, koliko jih čaka.", Zs.pregledKartice, [[848, 200, 252, 126]]),
    C("Ti odločaš, kdo vstopi", "Nastavitev študija."),
  ], "Odobritev novih strank je izbira, ne obveznost 🔐\n\nČe jo vklopiš, nova stranka čaka na tvoj klik. Na pregledu vidiš, koliko jih čaka.\n\nstudio.optisejv.si", ["#pilatesstudio", "#stranke", "#studiomanager", "#odobritev", "#optisejv"]),

  V("2027-03-20", "11:00", "praznik", "Pomlad in dan sreče", "studio-prazniki", [
    H("20. marec: *pomlad in dan sreče*", "Dve dobri novici za vadbo.", "pomlad"),
    T("1", "Dan *je daljši*", "Stranke imajo več energije po službi.", "jutro"),
    T("2", "Sreča *je rutina*", "Stalni termin v tednu je boljši od naključnih obiskov.", "pilates"),
    T("3", "Rezervacija *je zaveza*", "Kdor si vnaprej rezervira, večinoma tudi pride.", "telefon"),
    Z("studio-rezervacije", "Rezervacije *so pregledne*", "Zadnja in prihodnja vadba.", Zs.telRezSeznam, []),
    C("Srečno pomlad", "Rezerviraj sončno vadbo."),
  ], "Pomlad in dan sreče 🌞\n\nRutina je močnejša od dobrih namenov. Rezerviraj vadbo že danes.\n\nstudio.optisejv.si", ["#pomlad", "#danhsrece", "#pilates", "#pilatesstudio", "#optisejv"], { praznik: "Pomlad, dan sreče" }),

  V("2027-03-22", "19:00", "nasvet", "Kaj prinesti na prvo vadbo", "studio-mirno", [
    H("Prva vadba pilatesa? *Kaj prinesti*", "Tri stvari in nič več.", "voda"),
    T("1", "*Voda* in brisača", "Tudi če je vadba mirna, boš zadihana.", "voda"),
    T("2", "*Udobna* oblačila", "Brez zadrg in gumbov. Nogavice za reformer.", "stopala"),
    T("3", "*Rezervacija* v telefonu", "Odpri aplikacijo in pokaži potrditev.", "telefon"),
    Z("studio-rezervacije", "Potrditev *je v aplikaciji*", "Datum, ura, vadba in prostor.", Zs.telRezSeznam, []),
    C("Se vidimo na blazini", "Preizkusi kot stranka."),
  ], "Na prvo vadbo pilatesa prineseš malo 🧘‍♀️\n\n1️⃣ Voda in brisača\n2️⃣ Udobna oblačila, nogavice\n3️⃣ Rezervacija v telefonu\n\nstudio.optisejv.si", ["#pilates", "#prvavadba", "#svetovnidanvode", "#pilatesstudio", "#optisejv"], { praznik: "Svetovni dan voda" }),

  V("2027-03-24", "19:00", "demo", "Iskanje strank in filtri", "studio-jutro", [
    H("Poišči *Katjo Vidmar* v sekundi", "Med 300 strankami.", "laptop"),
    T("1", "Iskanje *po imenu ali e-pošti*", "Brez ozira na velike in male črke.", "kava"),
    T("2", "Filter *Aktivne, Čakajo, Brez računa*", "In bivše stranke so ločene.", "zvezek"),
    T("3", "Slovenska *abeceda*", "Č je za C in pred D, Š za S, Ž za Z.", "pilates"),
    Z("studio-zaslon", "Stranke *so v meniju*", "En klik do seznama.", Zs.pregledMeni, [[16, 395, 207, 36]]),
    C("Najdi stranko, preden zazvoni", "Preizkusi v demu."),
  ], "Iskanje strank brez Ctrl+F v Excelu 🔍\n\nIme, e-pošta, filtri po stanju. Razvrščanje po slovenski abecedi, tudi s šumniki.\n\nstudio.optisejv.si", ["#pilatesstudio", "#stranke", "#studiomanager", "#iskanje", "#optisejv"]),

  V("2027-03-25", "11:00", "praznik", "Materinski dan, predporodni pilates", "studio-prazniki", [
    H("Materinski dan. *Predporodni pilates.*", "Posebna vadba za posebne stranke.", "roze"),
    T("1", "Posebna *vrsta vadbe*", "Predporodni pilates ima svojo vrsto, kapaciteto in inštruktorico.", "pilates"),
    T("2", "Majhne *skupine*", "Kapaciteta je lahko 6, ne 10.", "dvorana"),
    T("3", "Prava *inštruktorica*", "Kompetenca za predporodno vadbo je zapisana.", "kava"),
    Z("studio-urnik", "Termin ima *svojo vrsto*", "Predporodni pilates v tvojem urniku.", [485, 470, 95, 100], [[485, 470, 95, 100]]),
    C("Hvala, mame", "Preizkusi urnik v demu."),
  ], "Materinski dan 💐 in predporodni pilates.\n\nPosebna vrsta vadbe z lastno kapaciteto in inštruktorico, ki ima za to kompetenco.\n\nstudio.optisejv.si", ["#materinskidan", "#predporodnipilates", "#pilatesstudio", "#mame", "#optisejv"], { praznik: "Materinski dan" }),

  V("2027-03-26", "19:00", "nasvet", "Velikonočni teden", "studio-vecer", [
    H("Veliki petek. *Kdaj imaš vadbe?*", "Velika noč je kot božič: ljudje ne vedo.", "pirhi"),
    T("1", "Sporoči *praznični urnik*", "Stranke vedo, kdaj imajo vadbo.", "zvezek"),
    T("2", "Odpovej *termine skupaj*", "Izbereš termin in vse naslednje.", "telefon"),
    T("3", "Odpri *dodatne*", "Pred prazniki je povpraševanje večje.", "pilates"),
    Z("studio-urnik", "Odpoved več terminov *je en klik*", "Ta termin ali vsi naslednji.", Zs.urnikPanel, []),
    C("Prijetne velikonočne praznike", "Urnik naj bo jasen."),
  ], "Velika noč in urnik studia 🐣\n\nSporoči praznični urnik, odpovej termine skupaj in odpri dodatne.\n\nstudio.optisejv.si", ["#velikanoc", "#pilatesstudio", "#studiomanager", "#urnik", "#optisejv"], { praznik: "Veliki petek" }),

  V("2027-03-28", "11:00", "praznik", "Velika noč in poletni čas", "studio-prazniki", [
    H("Velika noč. In *ura gre naprej*.", "Zgodnja vadba ob 7.00 je zdaj ob 6.00.", "ura"),
    T("1", "Poletni čas *spremeni vse*", "Jutranje vadbe so za telo za uro prej.", "jutro"),
    T("2", "Termini *so po času studia*", "Studio vodi čas studia, zato se urnik ne zamakne.", "reformer"),
    T("3", "Stranke *ne zamudijo*", "V telefonu piše pravi čas.", "telefon"),
    C("Srečna velika noč", "Ura je v redu."),
  ], "Velika noč in prehod na poletni čas ⏰\n\nStudio vodi čas po urniku studia, zato termini ostanejo na pravih urah.\n\nstudio.optisejv.si", ["#velikanoc", "#poletnicas", "#pilatesstudio", "#studiomanager", "#optisejv"], { praznik: "Velika noč, poletni čas" }),

  V("2027-03-29", "19:00", "utrinek", "Velikonočni ponedeljek", "studio-lofi", [
    H("Velikonočni ponedeljek. *Po pirhih je čas za blazino.*", "Pogledaj, kdo je že rezerviral.", "pirhi"),
    S("Po prazniku v studiu", ["stranke so spočite", "mnoge želijo nazaj", "čakalna lista polna"], "joga"),
    Z("studio-zaslon", "Pregled *dneva*", "Vadbe, zasedenost in kar zahteva pozornost.", Zs.pregledVadbe, []),
    T("✓", "Pripravi *teden po prazniku*", "Začni z jasnim urnikom.", "pilates"),
    C("Z novim tednom", "Z jasnim urnikom."),
  ], "Velikonočni ponedeljek 🥚 in po prazniku znova na blazino.\n\nstudio.optisejv.si", ["#velikanoc", "#pilatesstudio", "#studiomanager", "#pilates", "#optisejv"], { praznik: "Velikonočni ponedeljek" }),

  V("2027-03-30", "19:00", "demo", "Izvoz podatkov", "studio-jutro", [
    H("Podatke imaš v *aplikaciji*. Kaj če jih želiš v Excelu?", "En klik.", "laptop"),
    T("1", "*Izvoz rezervacij*", "CSV za Excel, ločilo podpičje, šumniki delujejo.", "zvezek"),
    T("2", "*Izvoz izplačil*", "Vrstica na inštruktorja in vrsto vadbe.", "denar"),
    T("3", "*Izvoz strank*", "Seznam z iskanjem in filtri.", "kava"),
    Z("studio-zaslon", "Podatki *so tvoji*", "Brez zaklepanja.", Zs.pregledMeni, []),
    C("Tvoji podatki, tvoj Excel", "Studio ne zadržuje."),
  ], "Izvoz podatkov za računovodjo ali za Excel 📤\n\nRezervacije, izplačila, stranke. CSV, pripravljen za slovenski Excel.\n\nstudio.optisejv.si", ["#izvoz", "#excel", "#pilatesstudio", "#studiomanager", "#optisejv"]),

  V("2027-03-31", "19:00", "nasvet", "Konec četrtletja", "studio-mirno", [
    H("31. marec. *Prvo četrtletje je za nami.*", "Kaj pokažejo številke?", "ura"),
    S("Preveri", ["koliko novih strank", "katere vadbe so polne", "kateri termini so prazni", "kaj stane inštruktor"], "zvezek"),
    Z("studio-pregled", "Pregled *da odgovor*", "Termini, stranke, paketi.", Zs.p2Kartice, [Zs.p2Kartice]),
    T("✓", "Prihodnje četrtletje *načrtuj s številkami*", "Ne z občutkom.", "laptop"),
    C("Naredi načrt za april", "Preizkusi Studio."),
  ], "Konec četrtletja je čas za pregled 📊\n\nNove stranke, polne vadbe, prazni termini in stroški inštruktorjev.\n\nstudio.optisejv.si", ["#q1", "#pilatesstudio", "#studiomanager", "#podjetnistvo", "#optisejv"]),
];
