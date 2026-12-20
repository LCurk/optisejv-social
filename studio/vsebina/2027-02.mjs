import { H, T, S, Z, ST, PP, C, Zs, V } from "./_pomoc.mjs";
export default [
  V("2027-02-01", "19:00", "demo", "Pregled dneva", "studio-jutro", [
    H("Dober dan, lastnica. *Takole izgleda tvoje jutro.*", "Brez zvezka in brez klicev.", "kava"),
    Z("studio-zaslon", "Danes: *7 vadb, 40 prijavljenih*", "Pregled vidiš takoj ob prijavi.", Zs.pregledKartice, [[280, 200, 267, 126]]),
    Z("studio-zaslon", "Vsaka vadba *ima merilo zasedenosti*", "Polno, skoraj polno, še prosto.", Zs.pregledVadbe, [[754, 645, 144, 40]]),
    Z("studio-zaslon", "Kar *zahteva pozornost*, je na desni", "Konflikti, odsotnosti, paketi, ki se iztečejo.", Zs.pregledPozornost, [Zs.pregledPozornost]),
    T("✓", "Ena stran, *vse bistveno*", "Ostalo je pod menijem.", "jutro"),
    C("Začni dan z jasnim pregledom", "Preizkusi demo."),
  ], "Tako izgleda jutro lastnice studia, ki ima pregled 📊\n\nDanes: vadbe, prijavljeni, zasedenost in tisto, kar zahteva pozornost: konflikti, odsotnosti, paketi, ki se iztečejo.\n\nstudio.optisejv.si", ["#pilatesstudio", "#pregled", "#studiomanager", "#podjetnica", "#optisejv"]),

  V("2027-02-02", "19:00", "utrinek", "Svečnica in senca", "studio-lofi", [
    H("Če medved *zagleda senco*", "Pa vendar je v studiu zima. Kaj narediš?", "zima"),
    T("1", "Stranke se *zimsko* držijo doma", "Februar je najtežji za redno vadbo.", "zima2"),
    T("2", "Pomagaj jim *z rutino*", "Fiksen termin v tednu je boljši od dobrih namenov.", "pilates"),
    T("3", "Ponudi *pakete za stalne*", "Zimski paket za 8 vadb v 6 tednih.", "kava"),
    Z("studio-zaslon", "Paketi *so pri roki*", "Zraven vsake stranke vidiš, kaj ima in kdaj poteče.", Zs.pregledPozornost, []),
    C("Zima ni izgovor", "Studio pomaga pri rutini."),
  ], "2. februar, svečnica. Medved je znan po svojem čutu za zimo 🐻\n\nStranke so bolj doma, a rutina je močnejša od dobrih namenov. Ponudi paket za stalne.\n\nstudio.optisejv.si", ["#svecnica", "#pilatesstudio", "#zima", "#studiomanager", "#optisejv"], { praznik: "Svečnica" }),

  V("2027-02-04", "19:00", "lastnica", "Ob 21.40 pride sporočilo", "studio-vecer", [
    H("21.40. *Sporočilo od stranke.*", "»A je jutri še kakšno mesto?«", "telefon"),
    S("Odgovoriš", ["ob 21.40 ali ob 6.00", "z gesli: Poglej urnik", "ali ji odpreš aplikacijo"], "zvezek", { minus: true }),
    PP("Stranka čaka na odgovor, ti pa iščeš seznam", "Stranka *vidi prosta mesta sama*"),
    Z("studio-rezervacije", "Urnik *je vedno odprt*", "Tudi ob 21.40, ko ti že spiš.", Zs.telRezSeznam, []),
    C("Stranke rezervirajo, ko jim ustreza", "Ne, ko imaš ti čas."),
  ], "Sporočilo ob 21.40: »A je jutri še kakšno mesto?« 😅\n\nV Studiu stranka vidi prosta mesta sama, vsak čas dneva.\n\nstudio.optisejv.si", ["#pilatesstudio", "#studiolife", "#rezervacije", "#podjetnica", "#optisejv"]),

  V("2027-02-06", "11:00", "nasvet", "Kako pripraviti urnik za pomlad", "studio-mirno", [
    H("Urnik za pomlad? *Začni zdaj.*", "Štiri korake do urnika, ki ga stranke imajo rade.", "zvezek"),
    T("1", "Pogledaj, *kaj je bilo polno*", "Teh vadb ne krči. Doda jih še en termin.", "reformer"),
    T("2", "Zamenjaj *šibke termine*", "Poskusi drug dan ali drugega inštruktorja.", "pilates"),
    T("3", "Pomisli *na prostor*", "Reformer ali velika dvorana, kaj je prosto?", "dvorana"),
    T("4", "Objavi *dovolj vnaprej*", "Stranke rade načrtujejo.", "kava"),
    Z("studio-urnik", "Nov termin *z enim klikom*", "Aplikacija preveri konflikte.", Zs.urnikMreza, []),
    C("Pomladni urnik, brez zvezka", "Preizkusi Studio."),
  ], "Urnik za pomlad načrtuješ danes, ne aprila 🌷\n\n1️⃣ Poglej polne termine\n2️⃣ Zamenjaj šibke\n3️⃣ Preveri prostor\n4️⃣ Objavi vnaprej\n\nstudio.optisejv.si", ["#pomlad", "#pilatesstudio", "#urnik", "#studiomanager", "#optisejv"]),

  V("2027-02-07", "19:00", "demo", "Prostori in oprema", "studio-energija", [
    H("Reformer *ima samo pet mest*", "Kaj, če tega ne upoštevaš v urniku?", "reformer"),
    T("1", "Vsak prostor *ima svojo kapaciteto*", "Reformer dvorana: 5, velika dvorana: 10.", "dvorana2"),
    T("2", "Oprema *je v aplikaciji*", "Reformerji, žoge, valji. Veš, kaj imaš.", "stopala"),
    T("3", "Urnik *upošteva omejitve*", "Dve vadbi v isti dvorani ob istem času? Aplikacija opozori.", "zvezek"),
    Z("studio-urnik", "Prostor *je viden pri vsakem terminu*", "Dvorana in kapaciteta.", Zs.urnikPanel, [[822, 337, 317, 45]]),
    C("Prostori, ki se ne prekrivajo", "Preizkusi v demu."),
  ], "Dve vadbi v isti dvorani ob istem času? V Studiu te aplikacija opozori 🏛️\n\nProstori in oprema imajo kapacitete, urnik pa jih upošteva.\n\nstudio.optisejv.si", ["#reformer", "#pilatesstudio", "#studiomanager", "#oprema", "#optisejv"]),

  V("2027-02-08", "11:00", "praznik", "Prešernov dan", "studio-prazniki", [
    H("8. februar: *Prešernov dan*", "Zdravljica pravi: Žive naj vsi narodi.", "preseren"),
    T("1", "Kulturni praznik, *studio zaprt?*", "Sporoči, kdaj imaš vadbe: praznik ni delovni dan.", "mesto"),
    T("2", "Stranke *vidijo praznični urnik*", "Termine zapreš ali odpoveš z enim klikom.", "zvezek"),
    T("3", "Obvestilo *gre samo*", "Stranke z rezervacijo dobijo obvestilo, obiski se vrnejo.", "telefon"),
    C("Srečen kulturni praznik", "Studio skrbi za podrobnosti."),
  ], "8. februar je slovenski kulturni praznik 🇸🇮\n\nČe vadbo odpoveš, aplikacija obvesti prijavljene stranke, obiski pa se samodejno vrnejo v pakete.\n\nstudio.optisejv.si", ["#presernovdan", "#slovenija", "#pilatesstudio", "#kulturniprazniki", "#optisejv"], { praznik: "Prešernov dan" }),

  V("2027-02-09", "19:00", "praznik", "Pustni torek", "studio-prazniki", [
    H("*Pustni torek.* Si vedela, da je Kurent velik skakalec?", "Tvoje stranke pa se dobro raztegnejo.", "kurent"),
    T("1", "Pust je *čas za rekvizite*", "Ponudi tematsko vadbo: pilates v maski, barre s konfeti.", "pilates"),
    T("2", "Povabi *prijateljice*", "Vsaka stranka lahko pripelje obiskovalko.", "skupina"),
    T("3", "Več oseb *v eni rezervaciji*", "Če studio dovoli, stranka rezervira za več oseb.", "telefon"),
    Z("studio-zaslon", "Pravila *nastaviš v nastavitvah*", "Večosebna rezervacija je izbira studia.", Zs.pregledMeni, [[16, 735, 207, 36]]),
    C("Veseli pust", "Preizkusi Studio."),
  ], "Pustni torek v studiu 🎭\n\nTematska vadba, povabilo prijateljicam in rezervacija za več oseb naenkrat (če studio to dovoli).\n\nstudio.optisejv.si", ["#pust", "#kurent", "#pilatesstudio", "#tematskavadba", "#optisejv"], { praznik: "Pustni torek" }),

  V("2027-02-11", "19:00", "stranka", "Povabilo prijatelju", "studio-jutro", [
    H("Povabi prijateljico *na vadbo*", "In oba pridobita.", "skupina"),
    T("1", "Studio ima *priporočila*", "V meniju je razdelek Priporoči.", "telefon"),
    T("2", "Prijateljica dobi *povezavo*", "Ko se pridruži, se prijavi v studio.", "kava"),
    T("3", "Studio *nagradi vaju*", "Kaj to pomeni, določi lastnica: brezplačna vadba ali popust.", "pilates"),
    Z("studio-zaslon", "Priporoči *je v meniju*", "Najdeš ga pod nastavitvami.", [0, 640, 240, 70], [[16, 678, 207, 36]]),
    C("Dobra priporočila", "Najboljše stranke pripeljejo druge."),
  ], "Najboljše stranke pripeljejo nove 👯‍♀️\n\nV Studiu je razdelek Priporoči. Povabila pošiljaš prijateljem, studio pa lahko nagradi oba.\n\nstudio.optisejv.si", ["#priporocilo", "#pilates", "#prijateljice", "#pilatesstudio", "#optisejv"]),

  V("2027-02-13", "11:00", "lastnica", "Osebni trener ali studio", "studio-lofi", [
    H("Si inštruktorica *ali lastnica*?", "Če ne veš, si oboje.", "pilates"),
    S("Tvoj dan", ["vodiš vadbe", "odgovarjaš na sporočila", "računaš izplačila", "popravljaš urnik"], "kava", { minus: true }),
    PP("Vse v glavi in v štirih zvezkih", "Aplikacija *opravi administracijo*, ti vodiš vadbo"),
    Z("studio-zaslon", "Jutranji *pregled* je pripravljen", "Dober dan, Petra.", Zs.pregledKartice, []),
    C("Več časa za vadbo", "Manj za administracijo."),
  ], "Lastnica studia je vsaj štiri poklice hkrati 🙋‍♀️\n\nPrepusti administracijo aplikaciji.\n\nstudio.optisejv.si", ["#lastnicastudia", "#pilatesstudio", "#podjetnica", "#administracija", "#optisejv"]),

  V("2027-02-14", "11:00", "praznik", "Valentinovo, vadba za dva", "studio-prazniki", [
    H("Valentinovo? *Vadba za dva.*", "Podari ji termin, ki ga bosta delila.", "srce"),
    T("1", "Vadba *za dva*", "Če studio dovoli rezervacijo za več oseb, rezervira dve mesti.", "pilates"),
    T("2", "Podari *paket*", "Paket obiskov je darilo, ki ga uporabita skupaj.", "roze"),
    T("3", "Studio *ostane brez stresa*", "Dve mesti, en dotik.", "telefon"),
    Z("studio-rezervacije", "Rezervacija *za več oseb*", "Odvisno od pravil studia.", Zs.telRezSeznam, []),
    C("Srečno Valentinovo", "Vadba je tudi ljubezen."),
  ], "Valentinovo, ki ga ne pozabiš ❤️\n\nVadba za dva ali paket obiskov kot darilo. Rezervacija za več oseb, če studio to dovoli.\n\nstudio.optisejv.si", ["#valentinovo", "#pilates", "#vadbazadva", "#pilatesstudio", "#optisejv"], { praznik: "Valentinovo" }),

  V("2027-02-15", "19:00", "demo", "Obvestila in zvonček", "studio-jutro", [
    H("Brez *obvestil* nič ne gre", "A kdo naj jih pošilja?", "telefon"),
    T("1", "Zvonček *pokaže vse novo*", "Nova stranka, odsotnost, odpoved.", "kava"),
    T("2", "Stranka dobi *opomnik*", "E-pošta pred vadbo, če ga ne izklopi.", "zvezek"),
    T("3", "Čakalna lista *ponudi mesto*", "V aplikaciji in po e-pošti.", "pilates"),
    Z("studio-zaslon", "Zvonček ima *številko*", "Pet novih stvari čaka nate.", [0, 85, 240, 100], [[24, 95, 50, 50]]),
    C("Nič ne spregledaš", "Preizkusi v demu."),
  ], "Obvestila v Studiu 🔔\n\nZvonček za lastnico, opomnik po e-pošti za stranko, ponudba mesta za čakalno listo.\n\nstudio.optisejv.si", ["#obvestila", "#pilatesstudio", "#studiomanager", "#opomnik", "#optisejv"]),

  V("2027-02-17", "19:00", "instruktor", "Odsotnost brez klicanja", "studio-energija", [
    H("Dopust? *Tri koraki.*", "Brez klicev lastnici.", "stopala"),
    T("1", "V aplikaciji *vpišeš odsotnost*", "Od-do, z razlogom.", "telefon"),
    T("2", "Lastnica *vidi na pregledu*", "Odsotnost pride med zadeve, ki zahtevajo pozornost.", "kava"),
    T("3", "Aplikacija *predlaga zamenjavo*", "Prosti inštruktorji s pravo kompetenco.", "reformer"),
    Z("studio-zaslon", "Prošnja za odsotnost *čaka na odgovor*", "Pregled ali odobritev z enim klikom.", Zs.pregledPozornost, [[964, 780, 420, 70]]),
    C("Za inštruktorje, ki si privoščijo dopust", "Preizkusi v demu."),
  ], "Dopust inštruktorice brez klicev in sporočil 🏖️\n\nOdsotnost vpišeš v aplikaciji, lastnica jo vidi na pregledu, zamenjava je predlagana.\n\nstudio.optisejv.si", ["#pilatesinstruktor", "#dopust", "#pilatesstudio", "#studiomanager", "#optisejv"]),

  V("2027-02-19", "19:00", "praznik", "50. dan v letu", "studio-mirno", [
    H("*50. dan v letu.* Kje so tvoji cilji?", "Še 315 dni. Dovolj za vse.", "ura"),
    T("1", "Preveri *cilj št. 1*", "Koliko strank, koliko vadb, koliko izplačil.", "zvezek"),
    T("2", "Odpravi *eno oviro*", "Katera je največja? Urnik? Čakalna lista? Plačilo inštruktorjev?", "laptop"),
    T("3", "Naredi *en korak*", "Ni treba vse naenkrat.", "kava"),
    Z("studio-zaslon", "Prvi korak: *pregled*", "Brez prijave v demu.", Zs.pregledKartice, []),
    C("Začni danes", "Dan 50, ne 1."),
  ], "50. dan v letu 🗓️\n\nKaj si že dosegla? Ni pozno, da popraviš tisto, kar ni steklo. En korak za studio.\n\nstudio.optisejv.si", ["#50danvletu", "#cilji", "#pilatesstudio", "#studiomanager", "#optisejv"], { praznik: "50. dan v letu" }),

  V("2027-02-21", "11:00", "resnica", "Stranke ne marajo aplikacij", "studio-lofi", [
    H("»Moje stranke *ne marajo aplikacij*«", "Mit ali resnica?", "pilates"),
    T("MIT", "*Starejše stranke* ne znajo", "Telefon znajo tudi starejše. Rezervacija je v treh dotikih.", "kava"),
    T("RESNICA", "Stranke ne marajo *zapletenega*", "Preprosto pa uporabljajo.", "telefon"),
    T("TRIK", "Pokaži jim *prvič*", "Naslednjič že rezervirajo sama.", "recepcija"),
    C("Preprosto, zato uporabno", "Demo stranke v Studiu."),
  ], "Stranke ne marajo zapletenih aplikacij. Preproste pa 😉\n\nPokaži jim prvič, naslednjič rezervirajo same.\n\nstudio.optisejv.si", ["#mitiliresnica", "#pilates", "#pilatesstudio", "#studiomanager", "#optisejv"]),

  V("2027-02-23", "19:00", "demo", "Podaljšanje in zamrznitev", "studio-jutro", [
    H("Stranka je bila *tri tedne bolna*", "Njen paket pa teče.", "joga"),
    T("1", "Zamrzni *paket*", "Veljavnost se ustavi, obiski ostanejo.", "kava"),
    T("2", "Odmrzni *ob vrnitvi*", "Veljavnost se nadaljuje.", "pilates"),
    T("3", "Podaljšaj *z razlogom*", "Vsaka sprememba je zapisana: razlog, čas, uporabnik.", "zvezek"),
    Z("studio-pregled", "Paket, ki se izteka, *opozori sam*", "Pravočasno se pogovoriš s stranko.", [798, 700, 357, 100], []),
    C("Pošteno za stranke", "In za studio."),
  ], "Bolezen ni razlog, da stranka izgubi paket 🤒\n\nZamrzneš, odmrzneš ali podaljšaš z razlogom. Vsaka sprememba je zapisana.\n\nstudio.optisejv.si", ["#paketivadb", "#pilatesstudio", "#studiomanager", "#zamrznitev", "#optisejv"]),

  V("2027-02-24", "19:00", "nasvet", "Kako vprašati za mnenje", "studio-vecer", [
    H("Kako izveš, *kaj stranke mislijo*?", "Brez obrazcev in anket.", "kava"),
    T("1", "Vprašaj *po tretji vadbi*", "Takrat si stranka že ustvari mnenje.", "pilates"),
    T("2", "Vprašaj *eno stvar*", "Kaj bi popravila?", "zvezek"),
    T("3", "Odgovori *v 24 urah*", "Če se stranka sliši, ostane.", "telefon"),
    Z("studio-zaslon", "Pri strankah vidiš, *kdo je nov*", "Pregled strank po stanju.", Zs.pregledKartice, [[848, 200, 252, 126]]),
    C("Poslušaj stranke", "In jih zadrži."),
  ], "Mnenja strank ne dobiš z anketo, ampak s pogovorom 💬\n\n1️⃣ Po tretji vadbi\n2️⃣ Eno vprašanje\n3️⃣ Odgovori v 24 urah\n\nstudio.optisejv.si", ["#stranke", "#pilatesstudio", "#studiomanager", "#komunikacija", "#optisejv"]),

  V("2027-02-26", "19:00", "vprasanje", "Ali so podatki varni", "studio-mirno", [
    H("»Ali so *podatki mojih strank varni*?«", "Pravo vprašanje.", "rastline"),
    T("1", "*Ločeni* studii", "Vsak studio vidi samo svoje podatke, tudi če jih je v bazi več.", "zvezek"),
    T("2", "*Pravice* po vlogi", "Lastnik, inštruktor in stranka vidijo različne stvari.", "laptop"),
    T("3", "Zdravje *je posebej*", "Strožja pravila za občutljive podatke.", "pilates"),
    T("4", "*Izvoz in izbris*", "Stranka lahko zahteva izvoz in izbris svojih podatkov.", "kava"),
    C("Varno, kot mora biti", "Podrobnosti so v pogojih."),
  ], "Podatki tvojih strank so tvoja odgovornost 🔐\n\nStudio ločuje studie, pravice določa po vlogi, občutljive podatke hrani posebej, stranka pa lahko podatke izvozi ali izbriše.\n\nstudio.optisejv.si", ["#gdpr", "#varnost", "#pilatesstudio", "#studiomanager", "#optisejv"]),

  V("2027-02-27", "11:00", "demo", "Vloga lastnica, inštruktor, stranka", "studio-energija", [
    H("En studio, *tri pogledi*", "Preklopi z enim klikom.", "pilates"),
    Z("studio-zaslon", "Poglej kot *lastnica*", "Vse, od urnika do izplačil.", [1085, 40, 320, 40], [[1170, 45, 55, 30]]),
    Z("studio-zaslon", "Poglej kot *inštruktor*", "Svoji termini in prisotnost.", [1085, 40, 320, 40], [[1235, 45, 90, 30]]),
    Z("studio-zaslon", "Poglej kot *stranka*", "Urnik, rezervacije, paketi.", [1085, 40, 320, 40], [[1335, 45, 65, 30]]),
    C("Preizkusi vse tri", "Demo, brez prijave."),
  ], "Studio v demu je mogoče preizkusiti kot lastnica, inštruktor in stranka 🎭\n\nVsaka vloga vidi svoj pogled. Brez prijave.\n\nstudio.optisejv.si", ["#demo", "#pilatesstudio", "#studiomanager", "#aplikacija", "#optisejv"]),

  V("2027-02-10", "19:00", "nasvet", "Pepelnica, nov začetek", "studio-lofi", [
    H("Pepelnična sreda. *Nov začetek za vadbo.*", "Štiridesetdnevno obdobje za nove navade.", "zima2"),
    T("1", "Navada *traja dlje kot teden*", "Redni obiski so večji cilj kot en odličen teden.", "pilates"),
    T("2", "Ponudi *izziv*", "Na primer 12 vadb v 6 tednih.", "kava"),
    T("3", "Spremljaj *obiske*", "Studio zapiše vsak obisk.", "zvezek"),
    Z("studio-prisotnost", "Obiski *se zapisujejo sami*", "Pri vsaki stranki.", Zs.telPrisSeznam, []),
    C("Nova navada, nov začetek", "Studio spremlja obiske."),
  ], "Pepelnica, čas za nov začetek 🌿\n\nPonudi izziv za redno vadbo in spremljaj obiske. Studio zapiše vsak obisk.\n\nstudio.optisejv.si", ["#pepelnica", "#pilatesstudio", "#navade", "#studiomanager", "#optisejv"], { praznik: "Pepelnična sreda" }),

  V("2027-02-28", "11:00", "nasvet", "Februar je kratek", "studio-mirno", [
    H("Februar je *najkrajši mesec*", "Zato je čas za pregled.", "ura"),
    T("1", "Preveri *koliko vadb*", "Koliko jih je bilo odvedenih.", "pilates"),
    T("2", "Preveri *koliko strank*", "Koliko novih in koliko neaktivnih.", "zvezek"),
    T("3", "Pripravi *marec*", "Pomlad je pred vrati.", "pomlad"),
    Z("studio-pregled", "Pregled *je pripravljen*", "Vidiš, kako gre.", Zs.p2Kartice, []),
    C("Marec naj bo boljši", "Preizkusi Studio."),
  ], "Februar je kratek, a poln 🗓️\n\nPreveri vadbe, stranke in pripravi marec.\n\nstudio.optisejv.si", ["#februar", "#pilatesstudio", "#studiomanager", "#pregled", "#optisejv"]),
];
