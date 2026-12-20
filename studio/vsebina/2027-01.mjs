import { H, T, S, Z, ST, PP, C, Zs, V } from "./_pomoc.mjs";
export default [
  V("2027-01-01", "19:00", "praznik", "Prvi dan leta", "studio-prazniki", [
    H("1. januar: ljudje *se odločajo*", "Ali bo jutri na tvojem urniku prostor zanje?", "jutro"),
    T("1", "Nove stranke *iščejo studio*", "Pogledajo urnik, preberejo pravila in rezervirajo. Če tega ne najdejo, gredo k drugemu.", "telefon"),
    T("2", "Odločitev *traja minuto*", "Zato mora biti urnik jasen in rezervacija hitra.", "kava"),
    Z("studio-rezervacije", "V Studiu je to *tri dotike*", "Dan, vadba, potrditev. Ob tem vidi še rok za odpoved.", Zs.telRezSeznam, [[44, 278, 330, 36]]),
    T("3", "Ti pa *spiš*", "Rezervacija ne potrebuje tebe. Stranka se vpiše, ko se odloči.", "joga"),
    C("Srečno 2027", "Bodi pripravljen, ko se odločijo."),
  ], "1. januar, dan, ko se mnogi odločijo za vadbo 🎆\n\nStranka, ki zjutraj najde jasen urnik in rezervira v treh dotikih, pride. Ostali odidejo drugam.\n\nstudio.optisejv.si", ["#novoleto", "#pilatesstudio", "#studiomanager", "#2027", "#optisejv"], { praznik: "Novo leto, 1. dan v letu" }),

  V("2027-01-02", "11:00", "stranka", "Moja prva vadba", "studio-lofi", [
    H("Prva vadba v pilatesu? *Tako začneš*", "Brez zadrege in brez klica.", "pilates"),
    T("1", "Odpri *javni urnik studia*", "Vidiš vadbe, inštruktorje in prosta mesta, še preden se registriraš.", "telefon"),
    T("2", "Registriraj se *in potrdi pogoje*", "Če studio zahteva zdravstveno izjavo, jo izpolniš v aplikaciji.", "zvezek"),
    T("3", "Rezerviraj *uvodno vadbo*", "Nekateri studii najprej želijo, da prideš na uvodno vadbo.", "reformer"),
    Z("studio-rezervacije", "Rezervacija *je v telefonu*", "Vidiš datum, uro, vadbo in prostor.", Zs.telRezSeznam, [[44, 200, 330, 90]]),
    C("Najdi studio, ki uporablja Studio", "Povej svoji trenerki."),
  ], "Prva vadba pilatesa brez zadrege 💪\n\n1️⃣ Odpreš javni urnik\n2️⃣ Se registriraš\n3️⃣ Rezerviraš uvodno vadbo\n\nVse v telefonu. Vprašaj svoj studio, ali že uporablja Studio.", ["#pilates", "#prvavadba", "#novoleto", "#zdravje", "#optisejv"]),

  V("2027-01-04", "19:00", "demo", "Urnik na spletni strani studia", "studio-jutro", [
    H("Imaš spletno stran, ki *ni povezana z urnikom*?", "Vgradi urnik v petih minutah.", "laptop"),
    T("1", "Javni urnik *je že pripravljen*", "Vidi ga vsakdo, brez prijave in brez imen strank.", "telefon"),
    T("2", "Vgradiš ga *na svojo stran*", "Dovoliš svojo domeno, studio pa pripravi kodo za vgradnjo.", "laptop"),
    T("3", "Rezervacija *ostane v aplikaciji*", "Stranka klikne na vadbo in se prijavi ali registrira.", "recepcija"),
    S("Na javnem urniku vidiš", ["čas in vrsto vadbe", "inštruktorja in prostor", "prosta mesta in oznako polno"], "rastline"),
    C("Urnik, ki je vedno posodobljen", "Stran ne zahteva ročnega popravljanja."),
  ], "Spletna stran studia s starim urnikom je izgubljena stranka 🌐\n\nV Studiu vgradiš javni urnik na svojo stran. Vedno je posodobljen, osebnih podatkov strank pa nikoli ne vidi nihče.\n\nstudio.optisejv.si", ["#pilatesstudio", "#spletnastran", "#urnik", "#studiomanager", "#optisejv"]),

  V("2027-01-06", "19:00", "praznik", "Trije kralji, tri vloge", "studio-prazniki", [
    H("*Trije kralji*, trije obiskovalci", "Vsak v Studiu vidi svoj prostor.", "zima2"),
    T("1", "*Lastnica* vidi vse", "Urnik, stranke, pakete, izplačila in nastavitve.", "recepcija"),
    T("2", "*Inštruktor* vidi svoje", "Svoje termine, prisotnost in ure, brez zneskov.", "pilates"),
    T("3", "*Stranka* vidi samo sebe", "Urnik, rezervacije, pakete in profil.", "telefon"),
    Z("studio-zaslon", "V demu preklopiš *med vlogami*", "Poglej kot: lastnica, inštruktorica, stranka.", [1085, 40, 320, 40], [[1085, 45, 315, 32]]),
    C("Tri vloge, en studio", "Preizkusi vse tri."),
  ], "Na Svete tri kralje: trije obiskovalci, trije pogledi 👑\n\nLastnica, inštruktor, stranka. Vsak v Studiu vidi samo svoje.\n\nV demu preklopiš med vlogami z enim klikom: studio.optisejv.si", ["#trijekralji", "#pilatesstudio", "#studiomanager", "#demo", "#optisejv"], { praznik: "Sveti trije kralji" }),

  V("2027-01-08", "19:00", "nasvet", "Kako obdržati nove stranke", "studio-vecer", [
    H("Večina novih strank *odneha v enem tednu*", "Tako jih obdržiš.", "raztezanje"),
    T("1", "*Dan po prvi vadbi* jim piši", "Kratko sporočilo: Kako je bilo? Kaj bi radi izboljšali?", "telefon"),
    T("2", "Pomagaj jim *izbrati urnik*", "Stranka, ki ima fiksen termin v tednu, pride dlje.", "zvezek"),
    T("3", "Naslednja vadba *naj bo rezervirana*", "Rezervacija vnaprej je zaveza, ki jo stranka težko prezre.", "kava"),
    Z("studio-zaslon", "V Studiu vidiš, *kdo je nov*", "Stranke, ki čakajo, in tiste, ki so prvič rezervirale.", Zs.pregledKartice, [[848, 200, 252, 126]]),
    C("Nove stranke ne smejo izginiti", "Pripravljeno za januar."),
  ], "8. januar je po neuradnem izročilu dan, ko mnogi odnehajo novoletne zaobljube 🙈\n\nTvoja naloga: da jim ne dovoliš.\n\n1️⃣ Dan po prvi vadbi jim piši\n2️⃣ Pomagaj izbrati stalni termin\n3️⃣ Rezerviraj naslednjo vadbo že danes\n\nstudio.optisejv.si", ["#novoletnezaobljube", "#pilatesstudio", "#studiomanager", "#stranke", "#optisejv"], { praznik: "Dan odnehanja zaobljub" }),

  V("2027-01-10", "11:00", "lastnica", "Nedeljski večer lastnice", "studio-lofi", [
    H("Nedeljski večer. *Urnik za prihodnji teden.*", "Se ti stiska v prsih?", "zvezek"),
    S("Kaj vse še moraš", ["preveriti inštruktorje", "odgovoriti strankam", "popraviti urnik v zvezku"], "kava", { minus: true }),
    PP("Dve uri pred računalnikom, da urnik sploh nastane", "Termine *ponoviš v nekaj klikih*, konflikte pokaže aplikacija"),
    Z("studio-urnik", "Ponovitve *namesto prepisovanja*", "Vsak termin lahko ponavljaš do datuma ali do števila ponovitev.", Zs.urnikMreza, []),
    T("✓", "Nedelja *je spet tvoja*", "Urnik je gotov, preden vstaneš s kavča.", "joga"),
    C("Konec nedeljskega stresa", "Preizkusi urnik v demu."),
  ], "Nedeljski večer in urnik, ki ga je treba narediti za cel teden 😩\n\nV Studiu termine ponoviš, aplikacija pa opozori na konflikte. Nedelja je spet tvoja.\n\nstudio.optisejv.si", ["#pilatesstudio", "#podjetnica", "#nedelja", "#studiomanager", "#optisejv"]),

  V("2027-01-12", "19:00", "demo", "Zdravstvena izjava", "studio-jutro", [
    H("Stranka ima *težave s hrbtenico*. Veš to?", "Preden pride na prvo vadbo?", "stopala"),
    T("1", "Izjava *ob prvi pridružitvi*", "Če vrsta vadbe zahteva izjavo, jo stranka izpolni sama.", "zvezek"),
    T("2", "Podatki so *ločeni od profila*", "Zdravstveni podatki imajo strožja pravila dostopa.", "laptop"),
    T("3", "Inštruktor ve, *kaj mora vedeti*", "Lastnik odloči, kdo vidi kaj. Administrator ne vidi vsega.", "pilates"),
    S("Vsaka privolitev je", ["časovno zabeležena", "vezana na različico besedila", "stranka jo lahko umakne"], "rastline"),
    C("Skrbno z občutljivimi podatki", "Studio ima vgrajeno varstvo."),
  ], "Zdravstvena izjava stranke pilatesa ni formalnost 🩺\n\nStudio jo lahko zahteva ob pridružitvi. Podatki so ločeni od profila, privolitve pa zabeležene s časom in različico.\n\nstudio.optisejv.si", ["#pilatesstudio", "#zdravstvenaizjava", "#gdpr", "#studiomanager", "#optisejv"]),

  V("2027-01-13", "19:00", "nasvet", "Kako določiti ceno paketa", "studio-mirno", [
    H("Koliko naj stane *10 obiskov*?", "Tri napake pri ceni paketa.", "denar"),
    T("1", "Cena *brez izračuna*", "Najprej izračunaj, koliko te stane ena vadba: inštruktor, prostor, oprema.", "zvezek"),
    T("2", "Paket *je cenejši od posamezne*", "Ampak ne za več kot 25 do 30 odstotkov, sicer učiš stranke čakati.", "pilates"),
    T("3", "Brez *veljavnosti*", "Paket brez roka je za studio nepredvidljiv. Določi veljavnost.", "kava"),
    S("V Studiu za paket nastaviš", ["naziv in ceno", "število obiskov", "veljavnost in dovoljene vadbe"], "laptop"),
    C("Cena, ki se izide", "Izračunaj tudi z orodjem na portalu."),
  ], "Cena paketa ni občutek 🧮\n\n1️⃣ Najprej izračunaj stroške ene vadbe\n2️⃣ Paket naj bo cenejši, ne preveč\n3️⃣ Vedno nastavi veljavnost\n\nV Studiu paket določiš z ceno, številom obiskov in veljavnostjo.", ["#pilatesstudio", "#cenapaketa", "#studiomanager", "#podjetnistvo", "#optisejv"]),

  V("2027-01-15", "19:00", "instruktor", "Moj urnik v koledarju", "studio-energija", [
    H("Urnik inštruktorice je *v telefonu*", "V isti aplikaciji, v kateri že imaš koledar.", "telefon"),
    T("1", "*Naročnina* na koledar", "V profilu dobiš povezavo, ki jo dodaš v Google ali Apple koledar.", "laptop"),
    T("2", "Termini *se posodabljajo sami*", "Spremeni se ura ali prostor? V koledarju se spremeni tudi tebi.", "kava"),
    T("3", "Brez *dvojnih vnosov*", "Nič prepisovanja, nič spraševanja v pogovoru.", "pilates"),
    Z("studio-zaslon", "Tvoje ure *so tudi pri roki*", "Vidiš, koliko vadb si vodila in koliko ur je zapisanih.", [0, 540, 240, 120], [[16, 580, 207, 46]]),
    C("Za inštruktorje brez zmede", "Preizkusi kot inštruktor v demu."),
  ], "Inštruktorica, ki ne ve, kdaj vodi vadbo, je neprijetna za vse 🗓️\n\nV Studiu se naročiš na svoj urnik v koledarju telefona. Če se čas spremeni, se spremeni tudi v koledarju.\n\nstudio.optisejv.si", ["#pilatesinstruktor", "#koledar", "#pilates", "#studiomanager", "#optisejv"]),

  V("2027-01-17", "19:00", "demo", "Uvoz strank iz Excela", "studio-jutro", [
    H("Imaš *300 strank* v Excelu?", "Prenesi jih v Studio v nekaj minutah.", "zvezek"),
    T("1", "Naloži *datoteko*", "CSV ali Excel: ime, priimek, e-pošta, telefon.", "laptop"),
    T("2", "Dodaj *pakete in obiske*", "Vsaka stranka ohrani preostale obiske in veljavnost.", "recepcija"),
    T("3", "Stranka se *poveže ob registraciji*", "Z istim e-naslovom se kartica poveže z njenim računom.", "telefon"),
    Z("studio-zaslon", "Vsak uvoz *ima zapis*", "Vidiš, kdo je uvoz izvedel in kdaj.", Zs.pregledPozornost, [[964, 420, 420, 80]]),
    C("Prehod brez izgub", "Podatki so tvoji."),
  ], "Selitev iz Excela v Studio ne pomeni, da začneš znova 📥\n\nUvoziš stranke, njihove pakete in preostale obiske. Ko se stranka registrira z istim e-naslovom, se kartica poveže z njenim računom.\n\nstudio.optisejv.si", ["#pilatesstudio", "#excel", "#uvoz", "#studiomanager", "#optisejv"]),

  V("2027-01-18", "19:00", "praznik", "Modri ponedeljek", "studio-lofi", [
    H("*Modri ponedeljek*: najbolj žalosten dan?", "Pravijo, da je tretji ponedeljek v januarju tak.", "zima"),
    T("1", "Dan, ko *se stranke težko zberejo*", "Mrzlo, temno, januar. Vadba je zadnje, kar jim pride na misel.", "zima2"),
    T("2", "Ti jim daš *razlog*", "Ponudi jutranjo vadbo ob kavi ali večerno ob sveči.", "kava"),
    T("3", "Odpri *dodatne termine*", "Če so večerni polni, dodaj ob 20.00 in čakalna lista bo hvaležna.", "pilates"),
    Z("studio-urnik", "Nov termin *je dodan v sekundah*", "Z gumbom Nov termin.", [1020, 50, 145, 55], [[1025, 55, 135, 45]]),
    C("Pripravi vadbo za modri ponedeljek", "Preizkusi v demu."),
  ], "Danes naj bi bil najbolj modri dan v letu 💙 (pravijo)\n\nIn zato je prav, da imaš na urniku vadbo, ob kateri se bodo stranke počutile bolje.\n\nstudio.optisejv.si", ["#modriponedeljek", "#pilates", "#pilatesstudio", "#studiomanager", "#optisejv"], { praznik: "Modri ponedeljek" }),

  V("2027-01-19", "19:00", "lastnica", "Neprihodi", "studio-energija", [
    H("Stranka se *ni pojavila*. Spet.", "Prosto mesto, ki bi ga lahko imela druga.", "reformer"),
    S("Neprihod stane", ["mesto, ki ga je pustila prazno", "obisk iz paketa", "živce lastnice"], "dvorana", { minus: true }),
    T("1", "Jasno *pravilo*", "Če se stranka ne odjavi do roka, se obisk porabi.", "zvezek"),
    T("2", "*Opomnik* pred vadbo", "Stranka dobi opomnik po e-pošti dan prej.", "telefon"),
    Z("studio-prisotnost", "Neprihod *označi inštruktorica*", "En dotik, obisk se porabi po pravilih.", Zs.telPrisGumbi, [[216, 650, 160, 50]]),
    C("Manj praznih mest", "Pravila nastaviš ti."),
  ], "Neprihodi so skrita izguba vsakega studia 💸\n\nJasno pravilo, opomnik po e-pošti in označevanje neprihoda v telefonu. Obisk se porabi po pravilih, ki jih nastaviš ti.\n\nstudio.optisejv.si", ["#neprihod", "#pilatesstudio", "#studiomanager", "#podjetnica", "#optisejv"]),

  V("2027-01-21", "19:00", "demo", "Pravila odpovedi", "studio-jutro", [
    H("Stranka odpove *eno uro prej*. Kaj zdaj?", "Pravilo naj odloči namesto tebe.", "voda"),
    T("1", "Rok *za brezplačno odpoved*", "Na primer 12 ur pred vadbo. Prikazan je pri vsaki rezervaciji.", "zvezek"),
    T("2", "Pozna odpoved *ima posledico*", "Obisk se porabi, obdrži ali stranka dobi opozorilo.", "pilates"),
    T("3", "Neprihod *je drugačen*", "Zanj nastaviš svoje pravilo.", "reformer"),
    S("Nastaviš za studio", ["rok odpovedi", "pozna odpoved", "neprihod"], "rastline"),
    C("Nič več prepirov", "Pravilo velja za vse enako."),
  ], "Kdo je kriv, če stranka odpove eno uro pred vadbo? Pravilo 📏\n\nV nastavitvah studia določiš rok odpovedi, kaj se zgodi ob pozni odpovedi in kaj ob neprihodu. Studio vsem pove isto.\n\nstudio.optisejv.si", ["#pravilaodpovedi", "#pilatesstudio", "#studiomanager", "#pilates", "#optisejv"]),

  V("2027-01-22", "19:00", "stranka", "Moj paket", "studio-vecer", [
    H("Koliko obiskov *imam še*?", "Ne sprašuj. Poglej v telefonu.", "telefon"),
    T("1", "Profil *pokaže pakete*", "Preostali obiski in veljavnost.", "kava"),
    Z("studio-rezervacije", "Paket je *na dnu seznama rezervacij*", "Vidiš, koliko vadb še imaš.", [0, 780, 436, 150], []),
    T("2", "Opozorilo *pred iztekom*", "Paket, ki se izteka, ne bo presenečenje.", "zvezek"),
    T("3", "Zamrzni, *če si bolna*", "Če studio omogoča, paket zamrzneš in ne izgubiš obiskov.", "joga"),
    C("Kontrola je tvoja", "Preizkusi kot stranka."),
  ], "Koliko obiskov imaš še v paketu? 🧾\n\nV Studiu vidiš preostale obiske in veljavnost v profilu. Brez spraševanja trenerke.\n\nstudio.optisejv.si", ["#pilates", "#paketvadb", "#pilatesstudio", "#stranka", "#optisejv"]),

  V("2027-01-24", "11:00", "praznik", "Dan izobraževanja", "studio-mirno", [
    H("24. januar: *dan izobraževanja*", "Tudi inštruktorji se učijo.", "knjiga"),
    T("1", "Vsak inštruktor *ima kompetence*", "Reformer, pilates na blazini, barre. Vsak zna to, kar zna.", "pilates"),
    T("2", "Studio *opozori*, če jih ni", "Nov termin s pravo vrsto vadbe, a brez kompetence? Dobiš opozorilo.", "reformer"),
    T("3", "Zamenjava *pomeni pravi izbor*", "Predlogi zamenjave upoštevajo kompetence in proste termine.", "kava"),
    C("Pravi inštruktor za pravo vadbo", "Studio pazi namesto tebe."),
  ], "24. januar je mednarodni dan izobraževanja 📚\n\nV Studiu ima vsak inštruktor kompetence, aplikacija pa te opozori, če mu daš vadbo, ki je še ne vodi.\n\nstudio.optisejv.si", ["#danizobrazevanja", "#pilatesinstruktor", "#pilates", "#studiomanager", "#optisejv"], { praznik: "Mednarodni dan izobraževanja" }),

  V("2027-01-26", "19:00", "nasvet", "Kdaj je studio prazen", "studio-lofi", [
    H("Kdaj je tvoj studio *najbolj prazen*?", "Če veš, ga lahko napolniš.", "dvorana2"),
    T("1", "Poglej *zasedenost*", "Pri vsakem terminu vidiš, koliko mest je zasedenih.", "reformer"),
    T("2", "Najšibkejši *termini*", "Zjutraj med tednom? Popoldan v petek? Poišči vzorec.", "zvezek"),
    T("3", "Spremeni *eno stvar*", "Zamenjaj ime vadbe, uro ali inštruktorja in spremljaj dva tedna.", "kava"),
    Z("studio-pregled", "Zasedenost *je na pregledu*", "Vsaka vadba ima merilo prijavljenih.", Zs.p2Vadbe, [[620, 395, 140, 20]]),
    C("Odločaj po številkah", "Ne po občutku."),
  ], "Prazne termine opaziš, če jih primerjaš 📊\n\n1️⃣ Poglej zasedenost\n2️⃣ Poišči najšibkejše termine\n3️⃣ Spremeni eno stvar naenkrat\n\nStudio ti pokaže zasedenost vsake vadbe.", ["#pilatesstudio", "#zasedenost", "#studiomanager", "#podjetnica", "#optisejv"]),

  V("2027-01-27", "19:00", "vprasanje", "Koliko stane in ali rabim kartico", "studio-jutro", [
    H("»Koliko stane? *Rabim kartico?*«", "Najpogostejši vprašanji lastnic studiev.", "recepcija"),
    ST("30", "dni brezplačno, brez kartice", "Studio ustvariš sam, nič ne plačaš, dokler ne veš, da ti paše.", "Brez tveganja", "joga"),
    T("1", "Demo *brez prijave*", "Preklopiš med vlogami in vse preizkusiš.", "laptop"),
    T("2", "Podatke *uvoziš*", "Stranke in pakete iz Excela.", "zvezek"),
    T("3", "Če ne *ustreza*, odideš", "Podatke izvoziš in greš.", "kava"),
    C("Preizkusi brez tveganja", "Odpri demo."),
  ], "Koliko stane in ali rabim kartico? 🤔\n\n30 dni brezplačno, brez kartice. Poleg tega je na voljo demo brez prijave.\n\nstudio.optisejv.si", ["#pilatesstudio", "#studiomanager", "#brezplacno", "#demo", "#optisejv"]),

  V("2027-01-29", "19:00", "demo", "Vrste vadb", "studio-energija", [
    H("Pilates na blazini, reformer, barre. *Kako jih urediš?*", "Vsaka ima svoja pravila.", "barre"),
    T("1", "Vsaka vadba *ima svojo vrsto*", "Trajanje, kapaciteta, cena in barva v koledarju.", "reformer"),
    T("2", "Pravila *po vrsti*", "Ali zahteva zdravstveno izjavo, ali je uvodna, ali je individualna.", "zvezek"),
    T("3", "Arhiviranje *namesto brisanja*", "Nehaš ponujati vadbo? Stare termine ohraniš.", "kava"),
    Z("studio-zaslon", "Vrste vadb *imaš v meniju*", "Pregled vsega, kar ponujaš.", [0, 470, 240, 120], [[16, 490, 207, 36]]),
    C("Vsaka vadba, vsa pravila", "Preizkusi v demu."),
  ], "Pilates na blazini, reformer, barre, individualna vadba ✨\n\nVsaka vrsta ima v Studiu trajanje, kapaciteto, ceno in barvo. Vrste, ki jih ne ponujaš več, arhiviraš namesto brišeš.\n\nstudio.optisejv.si", ["#pilates", "#reformer", "#barre", "#studiomanager", "#optisejv"]),

  V("2027-01-30", "11:00", "resnica", "Aplikacija je za velike studie", "studio-mirno", [
    H("»Aplikacija je za *velike studie*«", "Mit ali resnica?", "dvorana"),
    T("MIT", "Majhen studio *ne rabi sistema*", "Pri štirih vadbah na teden gre še v zvezek.", "zvezek"),
    T("RESNICA", "Majhen studio *rabi sistem bolj*", "Lastnica je tudi inštruktorica, blagajničarka in recepcija.", "kava"),
    T("PREDNOST", "*Ni treba*, da si velik", "Studio se prilagodi: en inštruktor ali deset.", "joga"),
    C("Začni majhen, rasti mirno", "Studio raste s tabo."),
  ], "Majhen studio rabi sistem bolj kot velik 🌱\n\nTi si hkrati inštruktorica, recepcija in blagajna. Tvoj čas je najdražja stvar.\n\nstudio.optisejv.si", ["#pilatesstudio", "#malistudio", "#mitiliresnica", "#podjetnica", "#optisejv"]),

  V("2027-01-31", "19:00", "praznik", "31. dan, mesečni pregled", "studio-vecer", [
    H("31. januar. *Kaj je pokazal mesec?*", "Pet stvari, ki jih preveriš ob koncu meseca.", "zvezek"),
    S("Mesečni pregled", ["koliko novih strank", "kateri termini so bili polni", "kateri paketi se iztečejo", "izplačila inštruktorjev"], "laptop"),
    Z("studio-pregled", "Vse to *je na pregledu*", "Termini, stranke in paketi, ki se iztečejo.", Zs.p2Kartice, [Zs.p2Kartice]),
    T("✓", "Februar *začneš s podatki*", "Ne z občutkom.", "jutro"),
    C("Mesec zaključi mirno", "Aplikacija zbere vse."),
  ], "31. januar, čas za mesečni pregled 📅\n\nNove stranke, polni termini, paketi, ki se iztečejo, in izplačila inštruktorjev. Vse na enem mestu.\n\nstudio.optisejv.si", ["#mesecnipregled", "#pilatesstudio", "#studiomanager", "#januar", "#optisejv"], { praznik: "31. dan v letu" }),
];
