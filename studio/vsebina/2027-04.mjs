import { H, T, S, Z, ST, PP, C, Zs, V } from "./_pomoc.mjs";
export default [
  V("2027-04-01", "19:00", "praznik", "Aprilska potegavščina", "studio-lofi", [
    H("1. april. *Resnica ali šala?*", "»Aplikacija za studio dela vse sama.«", "pilates"),
    T("ŠALA", "Vadbo vodi *aplikacija*", "Ne vodi. Vadbo vodiš ti.", "reformer"),
    T("RESNICA", "Administracijo *opravi aplikacija*", "Urnik, rezervacije, čakalna lista, paketi, izplačila.", "zvezek"),
    T("RESNICA", "Preizkusiš *brez kartice*", "30 dni brezplačno. Demo brez prijave.", "laptop"),
    Z("studio-zaslon", "Prvi april *ni sporen*", "Ta pregled je resničen.", Zs.pregledKartice, []),
    C("Ni potegavščina", "Preizkusi Studio."),
  ], "1. april: šala ali resnica? 🤡\n\nAplikacija ne vodi vadb, opravi pa administracijo. Preizkusi 30 dni brezplačno, brez kartice.\n\nstudio.optisejv.si", ["#1april", "#pilatesstudio", "#studiomanager", "#potegavscina", "#optisejv"], { praznik: "1. april" }),

  V("2027-04-03", "11:00", "demo", "Vloga administratorja", "studio-jutro", [
    H("Imaš *recepcionistko*? Naj vidi samo, kar mora.", "Vloga administratorja.", "recepcija"),
    T("1", "Administrator *vodi urnik in stranke*", "Dodaja termine, dodeljuje pakete, potrjuje rezervacije.", "recepcija"),
    T("2", "Ne vidi *zdravstvenih podatkov*", "Občutljivo ostane pri lastniku.", "zvezek"),
    T("3", "Pravice *so v bazi*", "Ne le v vmesniku. Aplikacija jih ne more zaobiti.", "laptop"),
    S("Dodatna pravica", ["dodeljevanje paketov", "izbrani člani", "posamično"], "kava"),
    C("Vsak vidi, kar potrebuje", "Preizkusi vloge."),
  ], "Recepcija ne rabi vedeti vsega 🔐\n\nVloga administratorja vodi urnik, stranke in pakete, ne vidi pa zdravstvenih podatkov. Pravice zagotavlja baza.\n\nstudio.optisejv.si", ["#pilatesstudio", "#administrator", "#studiomanager", "#varnost", "#optisejv"]),

  V("2027-04-05", "19:00", "lastnica", "Po veliki noči", "studio-energija", [
    H("Teden po veliki noči. *Studio je spet poln?*", "Ali samo upaš?", "dvorana"),
    PP("Preverjaš urnik po spominu", "Pregled *pokaže zasedenost* vsake vadbe"),
    Z("studio-zaslon", "Polno, skoraj polno, *prosto*", "Vsaka vadba ima merilo.", Zs.pregledVadbe, [[754, 645, 144, 40]]),
    T("1", "Polne vadbe? *Dodaj termin*", "Čakalna lista pove, koliko jih čaka.", "reformer"),
    T("2", "Prazne? *Spremeni uro*", "Ali ponudi uvodni paket.", "pilates"),
    C("Odločaj z jasnim pregledom", "Preizkusi v demu."),
  ], "Po veliki noči v studio prihajajo stranke 🌸 Kako veš, katere vadbe so polne?\n\nPregled pokaže zasedenost vsake vadbe. Polne dopolniš z novimi termini, prazne spremeniš.\n\nstudio.optisejv.si", ["#pilatesstudio", "#studiomanager", "#zasedenost", "#april", "#optisejv"]),

  V("2027-04-07", "19:00", "praznik", "Svetovni dan zdravja", "studio-mirno", [
    H("7. april: *svetovni dan zdravja*", "Kaj vadba pomeni za tvoje stranke?", "joga"),
    T("1", "Redno *gibanje*", "Pilates krepi središče telesa, in to je razlog, da ostanejo.", "pilates"),
    T("2", "Zdravje *je skrb*", "Stranka ima zdravstveno izjavo, ti veš, česa se izogibati.", "zvezek"),
    T("3", "Studio *skrbi za podatke*", "Zdravstveni podatki so ločeni od profila.", "rastline"),
    C("Hvala, da skrbite", "Za zdravje strank."),
  ], "7. april, svetovni dan zdravja 💚\n\nPilates studii skrbijo za zdravje tisočih ljudi. Studio skrbi, da so njihovi podatki varni.\n\nstudio.optisejv.si", ["#svetovnidanzdravja", "#pilates", "#zdravje", "#pilatesstudio", "#optisejv"], { praznik: "Svetovni dan zdravja" }),

  V("2027-04-09", "19:00", "demo", "Čas za stranko: Moje rezervacije", "studio-vecer", [
    H("Stranka vidi *vse svoje*", "V profilu in v rezervacijah.", "telefon"),
    Z("studio-rezervacije", "Prihodnje *rezervacije*", "Z datumom, uro in rokom za odpoved.", Zs.telRezSeznam, []),
    Z("studio-rezervacije", "*Čakalne liste*", "Vidi, kje čaka.", Zs.telCakalna, []),
    Z("studio-rezervacije", "*Moj paket*", "Koliko obiskov ima še.", [0, 780, 436, 150], []),
    T("✓", "Vse na *enem zaslonu*", "Brez spraševanja.", "kava"),
    C("Stranka ne kliče", "Preizkusi kot stranka."),
  ], "Stranka vidi vse svoje na enem zaslonu 📱\n\nPrihodnje rezervacije, čakalne liste in paket. Brez klica v studio.\n\nstudio.optisejv.si", ["#pilates", "#rezervacije", "#pilatesstudio", "#stranka", "#optisejv"]),

  V("2027-04-10", "11:00", "praznik", "100. dan v letu", "studio-prazniki", [
    H("*100. dan v letu.* Kje je tvoj studio?", "Četrtina leta je za nami.", "ura"),
    S("Preveri", ["so rezervacije pod nadzorom?", "imaš čakalno listo?", "so paketi pregledni?"], "zvezek"),
    Z("studio-pregled", "Vse to *je na enem pregledu*", "Termini, stranke, paketi.", Zs.p2Kartice, []),
    T("✓", "Še 265 dni *za izboljšave*", "Začni z eno stvarjo.", "jutro"),
    C("100 dni, ena odločitev", "Preizkusi Studio."),
  ], "100. dan v letu 💯\n\nTri vprašanja: so rezervacije pod nadzorom, imaš čakalno listo, so paketi pregledni? Če ne, je še 265 dni.\n\nstudio.optisejv.si", ["#100danvletu", "#pilatesstudio", "#studiomanager", "#cilji", "#optisejv"], { praznik: "100. dan v letu" }),

  V("2027-04-12", "19:00", "nasvet", "Kako odpreti poletne termine", "studio-jutro", [
    H("Poletje je pred vrati. *Kaj z urnikom?*", "Štiri odločitve.", "pomlad"),
    T("1", "Skrči *ali ohrani*", "Pogledaj zasedenost lanskega julija.", "zvezek"),
    T("2", "Dodaj *jutranje*", "Ob vročini stranke rade vadijo zgodaj.", "jutro"),
    T("3", "Dopusti *inštruktorjev*", "Vnesi odsotnosti vnaprej.", "pilates"),
    T("4", "Sporoči *vnaprej*", "Stranke načrtujejo dopust.", "telefon"),
    Z("studio-urnik", "Urnik *urediš v enem tednu*", "In stranke ga vidijo.", Zs.urnikMreza, []),
    C("Poletje brez stresa", "Preizkusi Studio."),
  ], "Poletni urnik začni načrtovati aprila ☀️\n\n1️⃣ Skrči ali ohrani\n2️⃣ Dodaj jutranje termine\n3️⃣ Vnesi dopuste\n4️⃣ Sporoči vnaprej\n\nstudio.optisejv.si", ["#poletje", "#pilatesstudio", "#urnik", "#studiomanager", "#optisejv"]),

  V("2027-04-14", "19:00", "instruktor", "Moje ure in plačilo", "studio-energija", [
    H("Koliko ur *sem vodila* ta mesec?", "Brez računanja.", "pilates"),
    T("1", "Ure *so zapisane*", "Vsak odvedeni termin šteje.", "reformer"),
    T("2", "Znesek *vidi lastnica*", "Ti vidiš ure, brez zneskov.", "kava"),
    T("3", "Izvoz *je en klik*", "Lastnica ga pošlje računovodji.", "laptop"),
    Z("studio-zaslon", "Ure in izplačila *so v meniju*", "Za izbrani mesec.", [0, 540, 240, 120], [[16, 580, 207, 46]]),
    C("Jasno za vse", "Preizkusi kot inštruktor."),
  ], "Koliko ur si vodila ta mesec? 🕒\n\nStudio ure zapiše sam. Ti vidiš ure, lastnica vidi tudi izplačila.\n\nstudio.optisejv.si", ["#pilatesinstruktor", "#ure", "#pilatesstudio", "#studiomanager", "#optisejv"]),

  V("2027-04-16", "19:00", "resnica", "Digitalno ni osebno", "studio-mirno", [
    H("»Z aplikacijo studio *izgubi toplino*«", "Mit ali resnica?", "joga"),
    T("MIT", "Aplikacija *nadomesti pogovor*", "Ne nadomesti. Nadomesti zvezek.", "zvezek"),
    T("RESNICA", "Več časa *za stranke*", "Manj klikanja pomeni več pozornosti.", "pilates"),
    T("TRIK", "Osebno *ostane ob vadbi*", "Pozdrav, popravek drže, nasmeh.", "kava"),
    C("Toplina ostane", "Administracija odide."),
  ], "Aplikacija ne nadomesti pogovora, nadomesti zvezek 💛\n\nManj klikanja pomeni več pozornosti za stranke.\n\nstudio.optisejv.si", ["#mitiliresnica", "#pilatesstudio", "#studiomanager", "#toplina", "#optisejv"]),

  V("2027-04-18", "11:00", "demo", "Povabilo zaposlenih", "studio-jutro", [
    H("Nov inštruktor. *Povabi ga v dveh korakih.*", "Brez ustvarjanja računa namesto njega.", "pilates"),
    T("1", "Vnesi *e-pošto*", "Studio ustvari povabilo z žetonom.", "laptop"),
    T("2", "Povabljeni *sprejme*", "Povezava velja 7 dni.", "telefon"),
    T("3", "Dodeli *vlogo*", "Inštruktor, administrator.", "recepcija"),
    Z("studio-zaslon", "Zaposleni *imajo svoj razdelek*", "V meniju pod Stranke.", Zs.pregledMeni, [[16, 540, 207, 36]]),
    C("Nova ekipa, nič težav", "Preizkusi v demu."),
  ], "Povabilo novega inštruktorja ✉️\n\nVneseš e-pošto, povabljeni dobi povezavo, ki velja 7 dni.\n\nstudio.optisejv.si", ["#pilatesinstruktor", "#pilatesstudio", "#studiomanager", "#ekipa", "#optisejv"]),

  V("2027-04-20", "19:00", "nasvet", "Kako zadržati stranke po poletju", "studio-vecer", [
    H("Stranke *izginejo* za poletje. Kako jih vrneš?", "Trije koraki.", "zima2"),
    T("1", "Ostani *v stiku*", "Kratko sporočilo vsake dva tedna.", "telefon"),
    T("2", "Ponudi *poletni paket*", "Šest vadb v dveh mesecih, brez obveznosti.", "kava"),
    T("3", "Septembra *ponudi uvodni*", "Vrnitev z darilom.", "pilates"),
    Z("studio-zaslon", "Neaktivne *stranke ne izgubiš*", "Ostanejo v evidenci.", Zs.pregledMeni, [[16, 395, 207, 36]]),
    C("Stranke se vrnejo", "Če jih ne izgubiš."),
  ], "Poletje je čas, ko stranke izginejo ☀️ A jih ne smeš izgubiti.\n\n1️⃣ Ostani v stiku\n2️⃣ Poletni paket\n3️⃣ Septembrska vrnitev\n\nstudio.optisejv.si", ["#poletje", "#pilatesstudio", "#studiomanager", "#stranke", "#optisejv"]),

  V("2027-04-22", "19:00", "praznik", "Dan Zemlje", "studio-mirno", [
    H("22. april: *dan Zemlje*", "Brez papirja je lažje.", "gozd"),
    T("1", "Manj *papirja*", "Brez zvezkov, izpisov in listkov.", "zvezek"),
    T("2", "Vadba *v naravi*", "Ob lepem vremenu odpelji vadbo na prosto.", "pomlad"),
    T("3", "Rezervacija *kot pri vseh*", "Tudi zunanja vadba ima kapaciteto.", "telefon"),
    C("Srečen dan Zemlje", "Zeleno, tudi v studiu."),
  ], "Dan Zemlje 🌍\n\nManj papirja, več gibanja na prostem. Tudi zunanja vadba ima v Studiu svoj termin in kapaciteto.\n\nstudio.optisejv.si", ["#danzemlje", "#pilatesstudio", "#trajnost", "#pilates", "#optisejv"], { praznik: "Dan Zemlje" }),

  V("2027-04-24", "11:00", "lastnica", "Ko ostaneš sama", "studio-lofi", [
    H("Ostala si *sama* v studiu", "Inštruktorica je bolna, recepcije ni.", "recepcija"),
    PP("Panika, klici, popravljanje urnika", "Aplikacija *ponudi zamenjavo* in obvesti stranke"),
    T("1", "Zamenjava *predlagana*", "Z ustrezno kompetenco.", "pilates"),
    T("2", "Obvestilo *gre*", "Stranke vedo, kaj se dogaja.", "telefon"),
    Z("studio-zaslon", "Zahteva pozornost *je na pregledu*", "Ne spregledaš.", Zs.pregledPozornost, []),
    C("Ni ti treba biti povsod", "Preizkusi v demu."),
  ], "Ko je vsega preveč, ti aplikacija pomaga 🧯\n\nZamenjava inštruktorice, obvestila, pregled težav.\n\nstudio.optisejv.si", ["#lastnicastudia", "#pilatesstudio", "#studiomanager", "#podjetnica", "#optisejv"]),

  V("2027-04-26", "19:00", "demo", "Jeziki studia", "studio-jutro", [
    H("Stranke iz *Hrvaške, Srbije, Bosne*?", "Aplikacija govori njihov jezik.", "mesto"),
    T("1", "Štirje jeziki", "Slovenščina, hrvaščina, srbščina in bosanščina.", "laptop"),
    T("2", "Stranka *izbere svoj jezik*", "Vmesnik se preklopi.", "telefon"),
    T("3", "Ti *ostaneš v svojem*", "Vsak uporabnik ima svoj jezik.", "kava"),
    C("Studio brez meja", "Preizkusi v demu."),
  ], "Studio govori štiri jezike 🌍\n\nSlovenščino, hrvaščino, srbščino in bosanščino. Vsak uporabnik izbere svojega.\n\nstudio.optisejv.si", ["#pilatesstudio", "#jeziki", "#studiomanager", "#hrvaska", "#optisejv"]),

  V("2027-04-27", "11:00", "praznik", "Dan upora proti okupatorju", "studio-energija", [
    H("27. april: *dan upora*", "Praznik, ko ima studio lahko odprta vrata.", "mesto"),
    T("1", "Dela prost *dan*", "Mnogi imajo čas za vadbo.", "pilates"),
    T("2", "Odpri *dodatni termin*", "Z enim klikom.", "reformer"),
    T("3", "Stranke *rezervirajo takoj*", "Ker so doma.", "telefon"),
    Z("studio-urnik", "Nov termin *v 30 sekundah*", "Z gumbom Nov termin.", [1020, 50, 145, 55], [[1025, 55, 135, 45]]),
    C("Praznik, poln vadb", "Preizkusi Studio."),
  ], "27. april je dela prost dan. Dobra priložnost za dodaten termin 🧘‍♀️\n\nOdpri ga v Studiu v pol minute.\n\nstudio.optisejv.si", ["#27april", "#pilatesstudio", "#praznik", "#studiomanager", "#optisejv"], { praznik: "Dan upora proti okupatorju" }),

  V("2027-04-29", "19:00", "nasvet", "Dan plesa, gibanje je ritem", "studio-prazniki", [
    H("29. april: *svetovni dan plesa*", "Pilates je ples brez glasbe.", "barre"),
    T("1", "Barre *združi ples in pilates*", "Za tiste, ki obožujejo gibanje.", "barre"),
    T("2", "Ponudi *tematsko vadbo*", "Ritmična, z glasbo.", "pilates"),
    T("3", "Označi *v urniku*", "Barva vrste vadbe jo loči.", "dvorana"),
    Z("studio-urnik", "Vsaka vrsta *ima svojo barvo*", "Barre je oranžna.", Zs.urnikMreza, [[688, 468, 90, 100]]),
    C("Gibanje je ritem", "Studio ga zapiše."),
  ], "Svetovni dan plesa 💃 in barre.\n\nVsaka vrsta vadbe ima v Studiu svojo barvo v koledarju.\n\nstudio.optisejv.si", ["#danplesa", "#barre", "#pilatesstudio", "#studiomanager", "#optisejv"], { praznik: "Svetovni dan plesa" }),

  V("2027-04-30", "19:00", "vprasanje", "Kako začeti", "studio-jutro", [
    H("»Kako *začnem*?«", "Pet korakov do studia v aplikaciji.", "laptop"),
    T("1", "Preizkusi *demo*", "Brez prijave.", "telefon"),
    T("2", "Ustvari *svoj studio*", "30 dni brezplačno, brez kartice.", "recepcija"),
    T("3", "Dodaj *vrste vadb in prostore*", "Pilates, reformer, barre.", "dvorana2"),
    T("4", "Uvozi *stranke*", "Iz Excela.", "zvezek"),
    T("5", "Odpri *urnik za stranke*", "Povezava ali vgradnja.", "pilates"),
    C("Začni danes", "Maj je pred vrati."),
  ], "Kako začneš s Studiom v petih korakih 🚀\n\n1️⃣ Demo\n2️⃣ Ustvari studio\n3️⃣ Vrste vadb in prostori\n4️⃣ Uvozi stranke\n5️⃣ Odpri urnik\n\nstudio.optisejv.si", ["#pilatesstudio", "#kakozaceti", "#studiomanager", "#brezplacno", "#optisejv"]),

  V("2027-04-06", "19:00", "praznik", "Dan športa in miru", "studio-energija", [
    H("6. april: *dan športa* za razvoj in mir", "Vadba povezuje ljudi.", "skupina"),
    T("1", "Studio je *skupnost*", "Ljudje se srečujejo vsak teden ob istem času.", "pilates"),
    T("2", "Skupnost *potrebuje red*", "Vsak ve, kdaj je vadba in kje je mesto.", "zvezek"),
    T("3", "Red *naredi aplikacija*", "Stranke rezervirajo, ti ustvarjaš skupnost.", "telefon"),
    Z("studio-urnik", "Skupnost *ima urnik*", "In vsak v njem najde svoje mesto.", Zs.urnikMreza, []),
    C("Skupaj je lažje", "Preizkusi Studio."),
  ], "6. april, mednarodni dan športa za razvoj in mir 🤝\n\nStudio je skupnost. Aplikacija skrbi za red, ti za ljudi.\n\nstudio.optisejv.si", ["#danspota", "#pilatesstudio", "#skupnost", "#studiomanager", "#optisejv"], { praznik: "Mednarodni dan športa" }),

  V("2027-04-11", "11:00", "demo", "Vrste paketov", "studio-jutro", [
    H("»Imam *neomejen* paket.« A ga imaš res?", "Kako zapišeš različne pakete.", "zvezek"),
    T("1", "Paket *z obiski*", "Pet obiskov, ostane 2.", "pilates"),
    T("2", "Paket *neomejeno za mesec*", "Veljavnost je mesec, obiskov ni treba šteti.", "kava"),
    T("3", "Paket *za izbrane vadbe*", "Na primer samo reformer.", "reformer"),
    Z("studio-prisotnost", "Paket je *viden ob prisotnosti*", "Inštruktorica vidi, kaj ima stranka.", [0, 270, 436, 360], [[40, 340, 220, 30], [40, 480, 220, 30]]),
    C("Vsak paket, vsa pravila", "Preizkusi v demu."),
  ], "Paketi z obiski, neomejeni za mesec, samo za izbrane vadbe 🎟️\n\nStudio vse zapiše, inštruktorica pa ob prisotnosti vidi, kaj ima stranka.\n\nstudio.optisejv.si", ["#paketivadb", "#pilatesstudio", "#studiomanager", "#pilates", "#optisejv"]),

  V("2027-04-28", "19:00", "nasvet", "Zdravje lastnice", "studio-mirno", [
    H("28. april: *varnost in zdravje pri delu*", "Tvoj hrbet tudi šteje.", "pilates"),
    T("1", "Ure *za računalnikom*", "Urnik in izplačila pol ure na večer? Preveč.", "laptop"),
    T("2", "Prepusti *administracijo*", "Tako ostane več časa za gibanje.", "kava"),
    T("3", "Svojo *vadbo* zapiši v urnik", "Tudi lastnica je stranka.", "joga"),
    Z("studio-zaslon", "Tvoj *pregled* je pripravljen", "Ob prijavi, brez iskanja.", Zs.pregledKartice, []),
    C("Skrbi tudi zase", "Preizkusi Studio."),
  ], "28. april, svetovni dan varnosti in zdravja pri delu 🧑‍💼\n\nTudi lastnica je stranka. Prepusti administracijo aplikaciji.\n\nstudio.optisejv.si", ["#zdravjepridelu", "#lastnicastudia", "#pilatesstudio", "#podjetnica", "#optisejv"], { praznik: "Dan varnosti in zdravja pri delu" }),
];
