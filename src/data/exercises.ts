export interface Exercise {
  id: string;
  name: string;
  focus: string;
  startPosition: string;
  movement: string;
  caution: string;
  duration: string;
  detailedDescription?: string;
}

export interface Variant {
  id: 'varianta1' | 'varianta2';
  name: string;
  exercises: Exercise[];
}

export interface Routine {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: 'office' | '5min' | '15min';
  duration: string;
  variants: Variant[];
}

// KANCELÁŘSKÁ SESTAVA
const officeVariant1: Exercise[] = [
  {
    id: 'k1',
    name: 'Bruggerův sed (Reliéfní pozice)',
    focus: 'Okamžitá korekce držení těla, zrušení "shrbení", aktivace mezilopatkových svalů.',
    startPosition: 'Sed na kraji židle, nohy rozkročené více než na šířku pánve, chodidla na zemi.',
    movement: 'Překlopte pánev vpřed (obnovte bederní prohnutí), zvedněte hrudní kost šikmo vzhůru a vytočte dlaně ven (palce dozadu).',
    caution: 'Nezvedejte ramena k uším, dýchejte hluboce do břicha.',
    duration: '3–5 hlubokých nádechů a výdechů',
    detailedDescription: `Tento manévr je považován za jeden z nejefektivnějších nástrojů pro okamžitou korekci držení těla. Ruší flekční nastavení celého řetězce.

Výchozí poloha: Posaďte se na kraj židle (tzv. aktivní sed). Nohy rozkročte mírně více než na šířku pánve, chodidla se opírají celou plochou o zem.

Provedení:
• Překlopte pánev mírně vpřed (jako byste chtěli vystrčit hýždě dozadu), čímž se obnoví přirozená bederní lordóza.
• Hrudní kost zvedněte směrem šikmo vzhůru (jako by vás někdo táhl za nitku na hrudi).
• Ruce nechte volně viset podél těla, ale dlaně vytočte maximálně ven (supinace) tak, aby palce směřovaly dozadu. Tím se otevřou ramena.
• Bradu mírně zasuňte dozadu.

Dýchání: V této pozici proveďte 3–5 hlubokých nádechů do břicha. S výdechem stahujte žebra dolů, ale udržujte napřímení páteře.

Cíl: Aktivace mezilopatkových svalů, protažení prsních svalů, centrace krční páteře.`
  },
  {
    id: 'k2',
    name: 'Zásuvka (Chin Tuck)',
    focus: 'Posílení hlubokých flexorů krku, boj proti předsunuté hlavě.',
    startPosition: 'Vzpřímený sed, pohled směřuje na horizont.',
    movement: 'Zasuňte bradu horizontálně dozadu směrem ke krku (jako byste zavírali šuplík bradou).',
    caution: 'Nezaklánějte hlavu do stropu ani ji nepředklánějte dolů.',
    duration: '10 opakování s výdrží 2–3 sekundy',
    detailedDescription: `Zásadní cvik pro boj s předsunutým držením hlavy a bolestmi krční páteře.

Provedení: V sedu se narovnejte. Představte si, že máte pod bradou šuplík, který chcete zavřít bradou směrem dozadu ke krku. Pohyb je horizontální posun (translace) hlavy vzad.

Důležité: Nezaklánějte hlavu (pohled do stropu) ani ji nepředklánějte (brada na prsa). Oči stále hledí na horizont. Měli byste cítit tah na zadní straně krku pod lebkou (subokcipitální svaly).

Varianta: Pro kontrolu si položte prst na bradu a cukněte hlavou od prstu dozadu. V krajní pozici vydržte 2–3 sekundy.

Mechanismus: Cvik posiluje hluboké flexory krku (longus colli), které jsou klíčové pro stabilizaci krční páteře, a protahuje zkrácené extenzory šíje.`
  },
  {
    id: 'k3',
    name: 'Čtyřka v sedě (Seated Figure-4)',
    focus: 'Uvolnění hýždí a piriformis (prevence ischiasu).',
    startPosition: 'Sed na židli, kotník jedné nohy položte na koleno druhé (tvar číslice 4).',
    movement: 'S rovnými zády se mírně předkloňte v kyčlích vpřed, koleno horní nohy klesá k zemi.',
    caution: 'Nehrbte se v zádech. Pokud bolí koleno, přitáhněte špičku horní nohy („fajfka").',
    duration: '30 sekund na každou stranu',
    detailedDescription: `Prevence bolestí v kříži a útlaku sedacího nervu.

Provedení: V sedu na židli položte pravý kotník na levé koleno (vytvoříte tvar číslice 4). Pravé koleno nechte vlastní vahou klesnout k zemi. S rovnými zády (neprohýbat se, nehrbit se) se mírně předkloňte v kyčlích vpřed.

Pocit: Měli byste cítit příjemný tah hluboko v pravé hýždi.

Opakování: Výdrž 30 sekund na každou stranu. Pokud cítíte bolest v koleni, přitáhněte špičku horní nohy k holeni („fajfka") pro stabilizaci kolenního kloubu.

Cíl: Uvolnění zevních rotátorů kyčle, které bývají při sezení zkrácené a utlačují ischiadický nerv.`
  },
  {
    id: 'k4',
    name: 'Hrudní rotace',
    focus: 'Rozhýbání tuhé hrudní páteře.',
    startPosition: 'Sed na židli, nohy pevně na zemi.',
    movement: 'Chyťte se rukou za opěradlo nebo vnější stranu protilehlého kolene a s výdechem se otočte trupem.',
    caution: 'Rotace musí vycházet z hrudníku, pánev a bedra zůstávají "přilepené" na židli.',
    duration: '5x na každou stranu pomalu',
    detailedDescription: `Uvolnění tuhé hrudní páteře pro zlepšení rozsahu pohybu.

Provedení: Posaďte se, nohy pevně na zemi. Pravou rukou se chyťte za opěradlo židle nebo za vnější stranu levého kolene. S výdechem se otočte trupem doprava.

Důraz: Rotace musí vycházet z hrudního koše, nikoliv z beder. Bedra a pánev zůstávají fixované na židli a nehýbou se.

Opakování: 5x na každou stranu pomalu s výdechem do rotace.`
  }
];

const officeVariant2: Exercise[] = [
  {
    id: 'k2-1',
    name: 'Dvojitá brada (krk zpátky do osy)',
    focus: 'Korekce předsunuté hlavy, aktivace hlubokých flexorů krku.',
    startPosition: 'Sed rovně, ramena dole, pohled vpřed.',
    movement: 'Bradu zasuňte dozadu (jako kdybys chtěl udělat „dvojitou bradu") → pak povolte.',
    caution: 'Nevystrkujte bradu dopředu, nezaklánějte hlavu. Pohyb je malý, ale cítíte ho hluboko v krku.',
    duration: '8–10×, každé podržte 1–2 s',
    detailedDescription: `Zasunutí brady vsedě: Posaďte se rovně, ramena nechte dole a dívejte se před sebe. Pomalu zasuňte bradu dozadu, jako byste chtěli udělat „dvojitou bradu". Hlavu nezaklánějte ani nepředklánějte – posouvá se vodorovně dozadu. Vydržte 1–2 sekundy a povolte. Opakujte 8–10×. Pohyb je malý, ale ucítíte ho hluboko v krku.`
  },
  {
    id: 'k2-2',
    name: 'Ramena do kapes (odlehčení trapézů)',
    focus: 'Uvolnění napjatých horních trapézů.',
    startPosition: 'Sed rovně, ruce volně.',
    movement: 'Stáhněte lopatky dolů a lehce dozadu („ramena do kapes") → povolte.',
    caution: 'Žádné křečovité tlačení, neprohýbejte bedra.',
    duration: '6–8× (2 s stáhnout + 2 s povolit)',
    detailedDescription: `Posaďte se rovně a ruce nechte volně. Stáhněte lopatky dolů a lehce dozadu, jako byste chtěli ramena zasunout do zadních kapes. Vydržte 2 sekundy a na 2 sekundy povolte. Netlačte křečovitě a neprohýbejte bedra. Opakujte 6–8×. Uleví to napjatým horním trapézům.`
  },
  {
    id: 'k2-3',
    name: 'Kočka na židli (páteř rozhýbat)',
    focus: 'Mobilizace páteře.',
    startPosition: 'Sed na kraji židle, chodidla na zemi.',
    movement: 'Nádech: hrudník dopředu, lopatky lehce k sobě. Výdech: zakulaťte záda, bradu lehce k hrudníku.',
    caution: 'Pohyb jde z páteře, ne z ramen. Netlačte do extrému.',
    duration: '6–8 pomalých cyklů',
    detailedDescription: `Posaďte se na kraj židle, nohy na zemi. Položte ruce na stehna. S nádechem stáhněte ramena dozadu, prohněte hrudník vpřed a mírně vzhůru. S výdechem naopak zakulaťte záda, bradu přitáhněte k hrudi a ruce sklouzněte po stehnech ke kolenům. Opakujte 6–8× plynule za sebou.`
  },
  {
    id: 'k2-4',
    name: 'Otočka vsedě (rotace hrudníku)',
    focus: 'Uvolnění napětí v oblasti beder a mezi lopatkami.',
    startPosition: 'Sed rovně, pánev stabilní.',
    movement: 'Otočte hrudník doprava, pak doleva (hlava jde s trupem).',
    caution: 'Netahejte se rukama do rotace, žádné škubnutí.',
    duration: '2× na každou stranu, výdrž 5–10 s',
    detailedDescription: `Sedněte si rovně, chodidla opřená o zem, pánev se nehýbe. Levou ruku položte na pravé stehno a otočte trup i hlavu doprava, pravou rukou se jen lehce opřete o opěradlo židle za sebou. Vydržte 5–10 sekund a vnímejte protažení páteře. Vraťte se a stejně se otočte doleva. Na každou stranu 2×.`
  }
];

// 5 MINUTOVÁ SESTAVA
const fiveMinVariant1: Exercise[] = [
  {
    id: 'a1',
    name: 'Kočka – Velbloud (Cat-Camel)',
    focus: 'Mobilizace páteře obratel po obratli.',
    startPosition: 'Vzpor klečmo (na čtyřech), dlaně pod rameny, kolena pod kyčlemi.',
    movement: 'S výdechem vyhrbte záda ke stropu (brada na hrudník), s nádechem přejděte do prohnutí (hlava zvednutá).',
    caution: 'Pohyb má být plynulý, jako vlnění řetězu, ne trhavý.',
    duration: '1 minuta (cca 10 cyklů)',
    detailedDescription: `Pozice: Vzpor klečmo (na všech čtyřech). Dlaně jsou přímo pod rameny, kolena pod kyčlemi.

Pohyb:
• Výdech: Vyhrbte záda co nejvíce ke stropu (jako naježená kočka). Bradu tlačte na hrudník, podsaďte pánev.
• Nádech: Plynule přejděte do prohnutí. Hlava se zvedá (pohled vpřed, ne do stropu - šetřete krk), břicho klesá k podlaze, ramena stahujte od uší.

Technický detail: Soustřeďte se na to, aby pohyb probíhal „obratel po obratli", jako když se vlní řetěz. Nejde o maximální rozsah, ale o plynulost.`
  },
  {
    id: 'a2',
    name: 'Rytířský výpad (Hip Flexor Stretch)',
    focus: 'Protažení zkrácených flexorů kyčle ze sezení.',
    startPosition: 'Klek na jednom koleni (nákrok vpřed), trup kolmo k zemi.',
    movement: 'Zatněte hýždi zadní nohy, podsaďte pánev a jemně přeneste váhu vpřed.',
    caution: 'Neprohýbejte se v bedrech! Tah musí být v třísle, ne v zádech.',
    duration: '30 sekund na každou nohu',
    detailedDescription: `Tento cvik je antidotem proti sezení.

Pozice: Udělejte nákrok jednou nohou vpřed (jako když rytíř kleká). Zadní koleno je na zemi (podložte si ho ručníkem). Obě kolena svírají cca 90 stupňů.

Pohyb:
• Klíčový moment: Zatněte hýždi zadní nohy a podsaďte pánev (stáhněte „ocásek" pod sebe). Trup držte striktně kolmo k zemi.
• Jemně přeneste váhu vpřed, ale nesmíte se prohnout v bedrech!
• Měli byste cítit tah v třísle a na přední straně stehna zadní nohy.

Chyba: Záklon trupu ve snaze dostat se dál. To přenáší tlak do bederní páteře.`
  },
  {
    id: 'a3',
    name: 'Bird-Dog (Vzpor s extenzí)',
    focus: 'Aktivace středu těla (core) a stabilizace páteře.',
    startPosition: 'Vzpor klečmo, záda rovná jako stůl.',
    movement: 'S výdechem natáhněte protilehlou ruku a nohu do dálky.',
    caution: 'Nevytáčejte pánev, představte si, že na zádech nesete tác s vodou.',
    duration: 'Střídavě 1 minuta (cca 10 opakování)',
    detailedDescription: `Pozice: Zpět na všech čtyřech. Záda jsou rovná jako stůl (neutrální páteř).

Pohyb: S výdechem natáhněte pravou ruku dopředu a levou nohu dozadu. Vraťte se a vystřídejte strany. Pokračujte střídavě 1 minutu (cca 10 opakování).

Cíl: Vytáhnout se do dálky, ne do výšky. Představte si, že máte na zádech položený tác s vodou a nesmíte ho vylít. Pánev se nesmí naklánět.

Význam: Aktivace křížových svalových řetězců (zádové svaly vs. břišní svaly).`
  },
  {
    id: 'a4',
    name: 'Zásuvka v leže (Chin Tuck Lying)',
    focus: 'Reset krční páteře s pomocí gravitace.',
    startPosition: 'Leh na zádech bez polštáře, nohy pokrčené.',
    movement: 'Zatlačte temeno do podložky a zasuňte bradu ke krku (jako byste chtěli krkem "rozplácnout" podložku).',
    caution: 'Nezapojujte povrchové svaly krku, pohyb je jemný.',
    duration: '1 minuta (10–12 opakování s výdrží 3–5 s)',
    detailedDescription: `Pozice: Lehněte si na záda na podložku, bez polštáře. Nohy pokrčené.

Pohyb: Pohledem směřujte kolmo ke stropu. Zatlačte temeno hlavy do podložky a zasuňte bradu směrem ke krku (jako byste chtěli krkem „rozplácnout" podložku).

Výdrž: Držte tlak 3–5 sekund, poté uvolněte.

Význam: Gravitace zde pomáhá provést pohyb čistě, bez zapojení pomocných svalů.`
  }
];

const fiveMinVariant2: Exercise[] = [
  {
    id: 'a2-1',
    name: 'Krk do stran + brada dolů (3 směry)',
    focus: 'Protažení krčních svalů.',
    startPosition: 'Sed nebo stoj rovně, ramena dolů.',
    movement: '1. Ucho k pravému rameni. 2. Ucho k levému rameni. 3. Brada k hrudníku.',
    caution: 'Žádné kroužení hlavou dokola. Tah ano, bolest ne. Ramena nesmí lézt k uším.',
    duration: '3× 10–15 s',
    detailedDescription: `V sedě nebo ve stoje s rovnými zády pomalu ukloňte hlavu k pravému rameni (ucho směrem k rameni) a vydržte 10–15 sekund. Totéž k levému rameni. Poté skloňte hlavu vpřed – bradu směrem k hrudníku – a na 10–15 sekund protáhněte zadní stranu krku. Celé kolo zopakujte 3×.`
  },
  {
    id: 'a2-2',
    name: 'Trapézy pryč (ramena nahoru → dolů)',
    focus: 'Uvolnění napětí v trapézech.',
    startPosition: 'Sed nebo stoj.',
    movement: 'Zvedněte ramena k uším → nechte je spadnout dolů (uvolnit).',
    caution: 'Neotáčejte hlavou. Ať je to „uvolnění", ne posilování.',
    duration: '10×',
    detailedDescription: `Posaďte se rovně nebo se postavte. Zvedněte ramena směrem k uším a nechte je volně spadnout dolů. Hlavou neotáčejte, jde o uvolnění, ne o posilování. Opakujte 10×. Uvolní se tím napětí v oblasti trapézů a krku.`
  },
  {
    id: 'a2-3',
    name: 'Kočka–kráva (páteř jako harmonika)',
    focus: 'Mobilizace celé páteře.',
    startPosition: 'Na čtyřech (ruce pod ramena, kolena pod boky).',
    movement: 'Nádech: prohněte záda. Výdech: zakulaťte záda (bradu lehce k hrudníku).',
    caution: 'Žádné propadnutí v bedrech. Plynulý pohyb, ne rychlost.',
    duration: '6–10 cyklů',
    detailedDescription: `Klekněte si na všechny čtyři (ruce pod rameny, kolena pod boky). S nádechem pomalu prohněte záda dolů, zvedněte hlavu. S výdechem naopak zakulaťte záda vzhůru, přitáhněte bradu k hrudi. Střídejte plynule 6–10×.`
  },
  {
    id: 'a2-4',
    name: 'Dítě (bedra vypnout)',
    focus: 'Uvolnění bederní páteře.',
    startPosition: 'Klek → sed na paty.',
    movement: 'Ruce dopředu, čelo k zemi, volně dýchejte.',
    caution: 'Když táhne kolena, dejte mezi stehna a lýtka polštář. Dýchejte do břicha/boků.',
    duration: '30–45 s',
    detailedDescription: `Z kleku na čtyřech přejděte do sedu na patách s koleny mírně od sebe. Natáhněte ruce daleko před sebe a položte čelo k zemi. Uvolněte se v této poloze 30–45 sekund a volně dýchejte. Cvik pomáhá uvolnit bedra.`
  },
  {
    id: 'a2-5',
    name: 'Kolena k hrudníku (kříž si oddechne)',
    focus: 'Protažení bederní oblasti.',
    startPosition: 'Leh na zádech.',
    movement: 'Přitáhněte obě kolena k hrudníku, jemně se pohoupejte.',
    caution: 'Bedra nechte „těžká" na podložce. Žádné trhání.',
    duration: '20–30 s',
    detailedDescription: `Lehněte na záda, přitáhněte obě kolena k hrudníku naráz (objemte je rukama) a zkuste se 20–30 sekund lehce pohoupat ze strany na stranu – to uvolní celou oblast kříže.`
  }
];

// 15 MINUTOVÁ SESTAVA
const fifteenMinVariant1: Exercise[] = [
  {
    id: 'b1',
    name: 'Trapéz – tenisák',
    focus: 'Uvolnění hypertonických trapézů.',
    startPosition: 'Stoj zády ke stěně, tenisák mezi stěnu a horní část ramene.',
    movement: 'Tlakem těla hledejte citlivé místo. Statický tlak nebo pomalé pohyby paží.',
    caution: 'Netlačte přímo na páteř nebo kost. Bolest 6–7/10 (sladká bolest).',
    duration: '1 min/strana',
    detailedDescription: `Postavte se zády ke stěně. Vložte tenisák mezi stěnu a svalnatou část ramene (horní trapéz). Nikdy netlačte přímo na páteř nebo kost.

Najděte citlivé místo (trigger point). Zatlačte do míčku vahou těla tak, aby bolest byla „sladká" (na škále 1–10 hledejte 6–7). Na místě vydržte, nebo provádějte pomalé pohyby paží. Každé straně věnujte 1 minutu, klidně na dvou místech po 30 sekundách.`
  },
  {
    id: 'b2',
    name: 'Hýždě – tenisák',
    focus: 'Uvolnění bolestivých bodů v hýždích.',
    startPosition: 'V leže/polosedu vložte míček pod hýždi.',
    movement: 'Krouživým pohybem uvolněte bolestivé body.',
    caution: 'Hledejte oblasti gluteus medius nebo piriformis.',
    duration: '1 min/strana',
    detailedDescription: `V leže na zádech nebo v polosedu vložte tenisák pod hýžďový sval. Hledejte bolestivé body, často na boku hýždě (m. gluteus medius) nebo uprostřed (m. piriformis). Pomalé kroužení nebo statický tlak.

Uvolnění těchto bodů často okamžitě uleví od tenze v bederní páteři.`
  },
  {
    id: 'b3',
    name: 'Extenze na overballu',
    focus: 'Narovnání kyfózy (hrbu) ze sezení.',
    startPosition: 'Leh na zádech, overball pod hrudní páteří, ruce v týl.',
    movement: 'S nádechem záklon přes míč (lokty rozevřete), s výdechem zpět.',
    caution: 'Nezalamujte krk, hlava leží v dlaních.',
    duration: '5 opakování, pak posunout míček',
    detailedDescription: `Overball nafoukněte jen z 1/2 až 2/3. Lehněte si na záda, pokrčte nohy. Overball vložte pod hrudní páteř (oblast mezi lopatkami). Ruce dejte v týl a podepřete si hlavu.

S hlubokým nádechem se zakloňte přes míček dozadu (extenze). Lokty rozevřete do stran. S výdechem se mírně vraťte zpět. Po 5 opakováních posuňte míček o 2 cm výše nebo níže.`
  },
  {
    id: 'b4',
    name: 'Otevřená kniha (Open Book)',
    focus: 'Zlepšení rotace trupu.',
    startPosition: 'Leh na boku, nohy pokrčené do 90°.',
    movement: 'Horní paži otvírejte obloukem za sebe, sledujte ji pohledem.',
    caution: 'Kolena se nesmí odlepit od země!',
    duration: '8–10× na stranu',
    detailedDescription: `Lehněte si na bok. Nohy pokrčte v kolenou a kyčlích do 90 stupňů. Obě ruce předpažte před sebe na zem.

S nádechem zvedejte horní paži obloukem nad tělem a snažte se ji položit za sebe na zem. Pohledem sledujte ruku. Kolena se nesmí odlepit od země!

Efekt: Zlepšení rotace trupu, nezbytné pro forehand/backhand bez ničení beder.`
  },
  {
    id: 'b5',
    name: 'Mrtvý brouk (Dead Bug) s overballem',
    focus: 'Aktivace core a stabilizace beder.',
    startPosition: 'Leh na zádech, nohy ve vzduchu (90°), bedra přitisknutá. Overball mezi kolenem a protilehlou dlaní.',
    movement: 'Volnou ruku a nohu natahujte do dálky nad zem.',
    caution: 'Bedra se nesmí odlepit od země!',
    duration: '8–10× na diagonálu, pak vyměnit',
    detailedDescription: `Toto je nejbezpečnější a nejúčinnější cvik na břicho pro lidi s bolestmi zad.

Výchozí poloha: Leh na zádech. Zvedněte nohy do vzduchu tak, aby kyčle a kolena svíraly pravý úhel. Ruce předpažte ke stropu. Bedra jsou celou plochou přitisknutá k podložce!

Zapojení overballu: Vložte overball mezi pravé koleno a levou dlaň. Tlačte do něj silou proti sobě.

Pohyb: Volnou ruku a volnou nohu s výdechem pomalu natahujte do dálky těsně nad zem.

Kritický bod: Během pohybu končetin se bedra nesmí ani o milimetr odlepit od země.`
  },
  {
    id: 'b6',
    name: 'Pánevní most (Glute Bridge)',
    focus: 'Posílení hýždí, kompenzace sezení.',
    startPosition: 'Leh na zádech, chodidla na zemi.',
    movement: 'Zvedněte pánev vzhůru a silně stiskněte hýždě.',
    caution: 'Neprohýbat se v bedrech (žebra zastrčená).',
    duration: '3 série po 12 opakováních',
    detailedDescription: `Kompenzace sezení a posílení „motoru" pro pohyb.

Provedení: Leh na zádech, nohy pokrčené, chodidla na šířku pánve blízko hýždí.

Pohyb: S výdechem zatlačte paty do země a zvedněte pánev vzhůru, dokud není tělo v jedné rovině. V horní pozici silně stiskněte hýždě (jako byste chtěli rozlousknout ořech).

Progrese: Vložte overball mezi kolena a stlačujte ho během zvedání.`
  },
  {
    id: 'b7',
    name: 'Trhání gumy (Band Pull-Aparts)',
    focus: 'Korekce kulatých zad, posílení mezilopatkových svalů.',
    startPosition: 'Stoj, guma v natažených rukou před tělem, dlaně vzhůru.',
    movement: 'Roztáhněte ruce do stran (guma se dotkne hrudníku). Pohyb vychází ze stažení lopatek.',
    caution: 'Ramena dolů od uší.',
    duration: '2 série po 15–20 opakováních',
    detailedDescription: `Klíčový cvik pro korekci kulatých zad a stabilizaci lopatek.

Provedení: Stoj mírně rozkročný. Uchopte odporovou gumu nataženýma rukama před hrudníkem. Dlaně směřují vzhůru (supinace).

Pohyb: S výdechem roztáhněte ruce do stran (roztrhněte gumu), dokud se guma nedotkne hrudníku.

Soustředění: Pohyb iniciujte stažením lopatek k sobě a dolů. Ramena se nesmí zvedat k uším!`
  }
];

const fifteenMinVariant2: Exercise[] = [
  {
    id: 'b2-1',
    name: 'Dvojitá brada 2.0',
    focus: 'Hlava zpátky nad ramena.',
    startPosition: 'Sed rovně u zdi nebo vestoje.',
    movement: 'Bradu dozadu → povolte.',
    caution: 'Nezaklánět, ramena dolů.',
    duration: '10× (1–2 s výdrž)',
    detailedDescription: `Posaďte se rovně u zdi, nebo se k ní postavte. Pomalu zasuňte bradu dozadu (pohyb jako tvorba „dvojité brady") – tím aktivujete hluboké svaly na přední straně krku. Hlavu nezaklánějte a ramena nechte dole. Vydržte 1–2 sekundy a povolte. Opakujte 10×.`
  },
  {
    id: 'b2-2',
    name: 'Ručník – tlak do zátylku (izometrie)',
    focus: 'Posílení hlubokých flexorů krku.',
    startPosition: 'Sed rovně, ručník za hlavou, konce v rukou vpředu.',
    movement: 'Tlačte hlavou dozadu do ručníku (hlava se nehýbe).',
    caution: 'Tlak jen „70 %", ne na krev. Žádná bolest / brnění.',
    duration: '5× (tlak 5 s, pauza 5 s)',
    detailedDescription: `Vezměte složený ručník, položte si ho přes zátylek a uchopte oba konce před sebou. Vzpřímeně se posaďte a jemně tlačte hlavou dozadu proti odporu ručníku. Hlavu udržujte v prodloužení páteře. Vnímejte, jak se zapojují svaly přední strany krku. Držte tlak 5 sekund, poté na 5 sekund povolte. Opakujte 5×.`
  },
  {
    id: 'b2-3',
    name: 'Otevři hrudník ve dveřích (anti-hrbení)',
    focus: 'Protažení prsních svalů.',
    startPosition: 'Předloktí na zárubni, krok vpřed.',
    movement: 'Lehce vpřed, hrudník se „otevře".',
    caution: 'Neprohýbejte bedra, ramena netlačte k uším.',
    duration: '30–45 s',
    detailedDescription: `Postavte se do dveří, předloktí opřete o zárubně a lehce přeneste váhu dopředu, až ucítíte protažení prsních svalů. Vydržte 30–45 sekund. Tento strečink podpoří narovnání páteře a správné držení ramen.`
  },
  {
    id: 'b2-4',
    name: 'Guma – roztáhni & stáhni lopatky',
    focus: 'Posílení zadního řetězu.',
    startPosition: 'Stoj/sed, guma před hrudníkem.',
    movement: 'Roztáhněte ruce do stran → lopatky k sobě → pomalu zpět.',
    caution: 'Lokty lehce pokrčené, žádné prohnutí v bedrech. Ať pracují lopatky, ne trapézy.',
    duration: '10–15×',
    detailedDescription: `Vestoje nebo vsedě uchopte odporovou gumu oběma rukama před hrudníkem. S výdechem roztáhněte paže do stran, jako byste chtěli lopatky přitáhnout k sobě. Poté s nádechem kontrolovaně povolte zpět. Proveďte 10–15×.`
  },
  {
    id: 'b2-5',
    name: 'Kočka–kráva (mobilita)',
    focus: 'Mobilizace páteře.',
    startPosition: 'Na čtyřech.',
    movement: 'Nádech: prohněte. Výdech: zakulaťte.',
    caution: 'Plynule.',
    duration: '8×',
    detailedDescription: `Na podložce proveďte cvik kočky – střídavé vyhrbení a prohnutí zad v kleku na čtyřech s propojením dechu. Opakujte 8×.`
  },
  {
    id: 'b2-6',
    name: 'Bird-dog (stabilita beder)',
    focus: 'Stabilizace bederní páteře.',
    startPosition: 'Na čtyřech, břicho lehce zpevněné.',
    movement: 'Pravá ruka + levá noha natáhnout → zpět → vystřídat.',
    caution: 'Pánev se nekroutí, bedra se nepropadají. Radši menší rozsah, ale pevně.',
    duration: '6× na každou stranu (výdrž 2 s)',
    detailedDescription: `Zůstaňte na všech čtyřech. Zpevněte břišní svaly a s nádechem natáhněte pravou ruku před sebe a levou nohu dozadu. Hlavu držte v prodloužení páteře. Vyrovnejte balanc a vydržte 2 sekundy. Proveďte 6× na každou stranu.`
  },
  {
    id: 'b2-7',
    name: 'Most (hýždě = ochrana beder)',
    focus: 'Posílení hýždí.',
    startPosition: 'Leh na zádech, kolena pokrčená.',
    movement: 'Zatněte hýždě → zvedněte pánev → pomalu dolů.',
    caution: 'Netlačte to do beder, máte cítit hlavně hýždě. Žebra nenechte „vyjet nahoru".',
    duration: '10–12× (2 s výdrž nahoře)',
    detailedDescription: `Lehněte si na záda, pokrčte kolena. S výdechem zatněte hýždě a pomalu zvedejte pánev obratel po obratli vzhůru. V horní pozici vydržte 2 sekundy. Opakujte 10–12×.`
  },
  {
    id: 'b2-8',
    name: 'Koleno k hrudníku – jedna noha',
    focus: 'Protažení beder.',
    startPosition: 'Leh na zádech.',
    movement: 'Přitáhněte jedno koleno k hrudníku.',
    caution: 'Bedra těžká na zemi.',
    duration: '20 s pravá + 20 s levá',
    detailedDescription: `Po dokončení mostů nechte záda ležet na podložce. Přitáhněte pravé koleno k hrudníku. Levá noha může zůstat pokrčená nebo natažená na zemi. Bedra držte celou dobu přitisknutá k zemi. Vydržte 20 sekund, pak nohu vyměňte.`
  },
  {
    id: 'b2-9',
    name: 'Stěrače (jemná rotace beder)',
    focus: 'Uvolnění páteře, zvýšení pohyblivosti.',
    startPosition: 'Leh na zádech, kolena pokrčená, ruce do T.',
    movement: 'Kolena doprava → zpět → doleva.',
    caution: 'Ramena zůstávají na zemi, bez bolesti.',
    duration: '6× pomalu na každou stranu',
    detailedDescription: `Položte ruce upažené do "T" a pokrčte nohy v kolenou. Pomalu přetočte obě pokrčené nohy na jednu stranu (kolena k zemi), přitom hlavu otočte na opačnou stranu. Hrudník a ramena zůstávají přitisknuté k podložce. Poté pomalu přetočte nohy na druhou stranu. Opakujte 6× na každou stranu.`
  }
];

export const routines: Routine[] = [
  {
    id: 'kancelar',
    slug: 'kancelar',
    title: 'Kancelářská sestava',
    description: 'Rychlé cviky u stolu pro okamžitou úlevu',
    icon: 'office',
    duration: '5–10 min',
    variants: [
      { id: 'varianta1', name: 'Varianta 1', exercises: officeVariant1 },
      { id: 'varianta2', name: 'Varianta 2', exercises: officeVariant2 }
    ]
  },
  {
    id: '5min',
    slug: '5min',
    title: '5 minutovka',
    description: 'Kompaktní rutina pro rychlé rozhýbání',
    icon: '5min',
    duration: '5 min',
    variants: [
      { id: 'varianta1', name: 'Varianta 1', exercises: fiveMinVariant1 },
      { id: 'varianta2', name: 'Varianta 2', exercises: fiveMinVariant2 }
    ]
  },
  {
    id: '15min',
    slug: '15min',
    title: '15 minutovka',
    description: 'Důkladná sestava pro hluboké uvolnění',
    icon: '15min',
    duration: '15 min',
    variants: [
      { id: 'varianta1', name: 'Varianta 1', exercises: fifteenMinVariant1 },
      { id: 'varianta2', name: 'Varianta 2', exercises: fifteenMinVariant2 }
    ]
  }
];

export const getRoutineBySlug = (slug: string): Routine | undefined => {
  return routines.find(r => r.slug === slug);
};
