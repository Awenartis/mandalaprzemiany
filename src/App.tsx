import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════
// PALETA KOLORÓW
// ═══════════════════════════════════════════════════════════════
const PALETA = [
  { l1: "#C8D5B9", l2: "#8FAF76", l3: "#4D7A30" },  // 0 oliwka
  { l1: "#C2D4CC", l2: "#7FAD9A", l3: "#3D7A62" },  // 1 szałwia
  { l1: "#EAD9A2", l2: "#D4A84B", l3: "#9A7218" },  // 2 bursztyn
  { l1: "#D9B8B8", l2: "#B06868", l3: "#783030" },  // 3 czerwień
  { l1: "#CCB8D8", l2: "#9068B0", l3: "#5A2E80" },  // 4 śliwka
  { l1: "#D8C4AA", l2: "#A88050", l3: "#6E4818" },  // 5 brąz
  { l1: "#B8C4D8", l2: "#5878A0", l3: "#284868" },  // 6 granat
  { l1: "#C8C8C4", l2: "#888880", l3: "#484840" },  // 7 grafit
];

// ═══════════════════════════════════════════════════════════════
// 36 POSTACI — Ród Uwikłania (6) + Ród Ognia (6) + placeholder (24)
// ═══════════════════════════════════════════════════════════════
const POSTACIE_BAZA = [

  // ── RÓD UWIKŁANIA ──────────────────────────────────────────
  {
    id: 1,
    nazwa: "Pan Drugiego Oblicza",
    rod: "Ród Uwikłania",
    rola: "Uwikłanie (Wzorzec)",
    temat: "To, co widzisz w świecie, często jest Twoim nieprzyjętym fragmentem",
    paletaIdx: 3,
    slowo_mocy: "Lustro",
    legenda: `Dawno temu, w czasach, gdy pierwsze lustra były kute z ciemnego srebra, żył człowiek, który posiadał niezwykły dar jasnego widzenia. Potrafił dostrzec w innych każdą iskrę talentu i każdy cień słabości. Jednak z czasem jego dar stał się jego klątwą. Zaczął wierzyć, że to, co widzi u innych, jest prawdą o nich, a on sam jest jedynie czystym widzem. Nie zauważył, kiedy jego własne emocje — lęk, duma i żal — zaczęły osiadać na srebrnej tafli jego oczu, zmieniając obraz świata.

W codziennym życiu Pan Drugiego Oblicza to ten, który zawsze wie, co jest nie tak z innymi. Jeśli czuje się zagrożony, widzi wokół siebie samych agresorów. Jeśli czuje się niekochany, oskarża cały świat o chłód i obojętność. Jego życie to teatr cieni, w którym on sam napisał scenariusz dla każdego, kogo spotka, nieświadomie przypisując im role, których sam nie chce zagrać w swoim wnętrzu. To on nienawidzi u sąsiada chciwości, której sam nie chce u siebie przyznać, i to on uwielbia w liderach siłę, której boi się u siebie odkryć.

Pewnego mroźnego wieczoru, gdy Pan Drugiego Oblicza żalił się na podłość świata, spotkał na drodze Czarodzieja Rozproszenia. Czarodziej, żonglując dziesiątkami błyskotek, na chwilę przystanął i spojrzał w oczy Pana Drugiego Oblicza.

— Dlaczego tak głośno krzyczysz na te cienie w oddali? — zapytał Czarodziej, nie przestając podrzucać kolorowych kul. — Przecież one poruszają się tylko wtedy, gdy Ty wykonujesz gest.
— Oni są tacy mali, tacy zawistni! — zawołał Pan Drugiego Oblicza.

Czarodziej uśmiechnął się, a jedna z jego kul upadła prosto pod nogi wędrowca, ukazując mu jego własne odbicie, wykrzywione w gniewie.

— Świat jest tylko płótnem, na którym malujesz swoją historię. Jeśli widzisz wszędzie demony, sprawdź, czy to nie Ty trzymasz pędzel zamoczony w czerni. Ja uciekam w hałas, by nie słyszeć siebie, Ty walczysz z innymi, by nie widzieć siebie. Obaj robimy to samo, bracie.

To spotkanie było jak zimny prysznic. Pan Drugiego Oblicza pierwszy raz poczuł ciężar własnego spojrzenia. Zrozumiał, że każda bitwa, którą toczył z ludźmi, była tak naprawdę bitwą z samym sobą. Poczuł ogromny wstyd, ale i ulgę. Tego dnia odłożył swoje ciemne zwierciadło i zamiast oceniać, zaczął pytać: „Co we mnie sprawia, że widzę to w nim?". Mandala przestała być polem walki, a stała się mapą do jego własnego wnętrza.`,

    jak_objawia_sie: [
      "Często trudno mu zaufać innym — w ich słowach i gestach szuka ukrytych znaczeń, bo gdzieś nauczył się, że świat bywa nieżyczliwy.",
      "Idealizuje niektórych ludzi, przypisując im nadludzkie cechy, a potem boleśnie się rozczarowuje.",
      "Unika odpowiedzialności za własne emocje, mówiąc: to Ty sprawiłeś, że się tak czuję.",
      "Walczy z cechami u innych, które podświadomie posiada sam.",
      "Jego oceny i reakcje mówią więcej o nim niż o ludziach, których dotyczą.",
    ],
    cien: `Człowiek w cieniu tej energii jest przekonany, że inni mają wobec niego złe intencje. Idealizuje wybranych, by potem boleśnie się rozczarować. Unika odpowiedzialności za własne emocje, szukając winnych na zewnątrz. Walczy z cechami u innych, których sam w sobie nie akceptuje. Jego życie to teatr, w którym rozgrywa własne, nieprzyjęte fragmenty.`,
    bramy: {
      jasnosc: "Jaka cecha u osoby, której nie znosisz, jest tak naprawdę ukrytym fragmentem Twojej własnej, nieopowiedzianej historii?",
      odwaga: "Którą ze swoich cech — tę, której nie lubisz — dostrzegasz wyraźnie u kogoś z otoczenia i jak reagujesz, gdy ją widzisz?",
      zrozumienie: "Co by się zmieniło w Twoim życiu, gdybyś zaczął traktować innych ludzi jak lustra, a nie jak wrogów lub zbawców?",
    },
    to_zostawiam: [
      "Potrzebę oceniania i szufladkowania innych ludzi",
      "Rolę ofiary cudzych zachowań i nastrojów",
      "Lęk przed zajrzeniem we własny mrok",
    ],
    zabieram: [
      "Zdolność do głębokiej obserwacji świata i ludzi",
      "Wiedzę o tym, jak działają ludzkie mechanizmy obronne",
      "Odwagę do wzięcia pełnej odpowiedzialności za swoje postrzeganie rzeczywistości",
    ],
    skala: [
      "Wierzę, że świat jest pełen ludzi, którzy chcą mnie zranić lub rozczarować.",
      "Zaczynam dostrzegać, że moje oceny mówią więcej o mnie niż o innych.",
      "Patrzę na ludzi jak na lustra — dziękuję im za to, co pomagają mi w sobie odkryć.",
    ],
  },

  {
    id: 2,
    nazwa: "Dziedzic Echa",
    rod: "Ród Uwikłania",
    rola: "Uwikłanie (Wzorzec)",
    temat: "Żyję scenariuszem, który nie zaczął się ode mnie",
    paletaIdx: 6,
    slowo_mocy: "Dziedzictwo",
    legenda: `Kiedyś był dzieckiem o czystym głosie, gotowym wyśpiewać własną pieśń. Jednak w domu, w którym dorastał, ściany były stare i niosły echa przeszłości. Słyszał w nich lęki swojej matki, niespełnione ambicje ojca i smutek dziadka, który nigdy nie wyjechał tam, gdzie marzył. Dziedzic Echa, chcąc być kochanym, zaczął nieświadomie naśladować te dźwięki.

W dorosłym życiu objawia się to cicho, ale boleśnie. Dziedzic Echa to ktoś, kto kupuje dom, bo tak trzeba, wybiera bezpieczny zawód, bo w jego rodzinie nikt nie ryzykował, albo tkwi w trudnym związku, bo kobiety u nas zawsze wytrzymywały. Kiedy podejmuje decyzję, w jego głowie odzywa się chór głosów: To niebezpieczne. Nie wypada. Co ludzie powiedzą? On nie żyje — on odtwarza nagraną dawno temu płytę.

Pewnego dnia, gdy Dziedzic siedział przygnieciony ciężarem nie swoich długów, na jego drodze stanął Inicjator Przebudzenia. Nie powiedział wiele, jedynie zapytał: „Gdybyś na jeden dzień ogłuchł na głosy innych, co byś usłyszał w samym środku siebie?". Dziedzic poczuł wtedy dziwne ukłucie — to był głos, którego nie słyszał od lat. Cichy, ale własny.

To był początek końca jego niewoli. Dziedzic zaczął uczyć się odróżniać echo od autentycznego dźwięku. Zrozumiał, że nie musi nieść sztandaru, którego on sam nie uszył. Pierwszy raz odważył się powiedzieć „nie" rodzinnej tradycji, która go dusiła, i ku swojemu zdziwieniu odkrył, że świat się nie zawalił — przeciwnie, pierwszy raz stał się naprawdę jego własny.`,

    jak_objawia_sie: [
      "Powiela błędy swoich rodziców, mimo że obiecywał sobie robić inaczej.",
      "Czuje ogromną winę, gdy próbuje żyć po swojemu.",
      "Rezygnuje z marzeń, bo w naszej rodzinie nikt tak nie robił.",
      "Żyje cudzymi lękami, biorąc je za własną intuicję.",
      "Podejmuje decyzje prowadzone głosami przeszłości, nie własnym wyborem.",
    ],
    cien: `Człowiek w cieniu tej energii powiela błędy swoich rodziców, mimo że obiecywał sobie robić inaczej. Czuje ogromną winę, gdy próbuje żyć po swojemu. Rezygnuje z marzeń, bo w naszej rodzinie nikt tak nie robił. Żyje cudzymi lękami, biorąc je za własną intuicję. Lojalność wobec bólu rodziny staje się silniejsza niż świadomość własnych potrzeb.`,
    bramy: {
      jasnosc: "Która z Twoich obecnych zasad lub obaw tak naprawdę nie należy do Ciebie, ale została Ci przekazana jak stary, za ciasny płaszcz?",
      odwaga: "Jaką jedną decyzję możesz podjąć, która nie była dostępna Twojemu rodzicowi — i co Cię przed nią wciąż powstrzymuje?",
      zrozumienie: "Co Twój ród przeżył, czego nie przepracował — i co Ty nadal nosisz w jego imieniu?",
    },
    to_zostawiam: [
      "Cudze lęki i niespełnione oczekiwania",
      "Poczucie winy za bycie szczęśliwym na własnych warunkach",
      "Lojalność, która zmusza mnie do cierpienia za kogoś",
    ],
    zabieram: [
      "Szacunek do historii moich przodków, ale bez przymusu jej powtarzania",
      "Umiejętność słuchania i wyciągania wniosków z przeszłości",
      "Odwagę, by stać się pierwszą osobą w rodzie, która przełamuje schemat",
    ],
    skala: [
      "Czuję, że moje życie jest kopią cudzych losów.",
      "Zaczynam rozpoznawać, które myśli w mojej głowie nie są moje.",
      "Wybieram własny głos i buduję drogę, której nikt przede mną nie przetarł.",
    ],
  },

  {
    id: 3,
    nazwa: "Więzień Zaklęcia",
    rod: "Ród Uwikłania",
    rola: "Uwikłanie (Wzorzec)",
    temat: "Żyję według dawno wypowiedzianej obietnicy",
    paletaIdx: 4,
    slowo_mocy: "Zaklęcie",
    legenda: `W dawnych czasach, gdy Mandala była jeszcze młoda, żyło dziecko, które posiadało rzadki dar — widziało niewidzialne pęknięcia w sercach innych. Kiedy w jego domu panowała lodowata cisza lub wybuchały burze gniewu, dziecko to nie uciekało. Przeciwnie — stawało na samym środku, splatając dłonie w niemym geście i szepcząc zaklęcie: Niech mój spokój stanie się ich spokojem. Niech moja radość nakarmi ich głód. Będę dźwigać ich smutek, byle tylko znów się uśmiechnęli. Wtedy wydawało się to aktem największej miłości.

Lata mijały, a dziecko stało się dorosłym człowiekiem, jednak zaklęcie nie straciło swojej mocy. Więzień Zaklęcia wędruje przez świat, niosąc na plecach niewidzialne klatki, w których pozamykał smutki swoich bliskich, przyjaciół, a nawet obcych ludzi. W codziennym życiu rozpoznasz go po tym, że jego oczy zawsze skanują horyzont w poszukiwaniu czyjegoś lęku. To on gasi pożary, których nie wzniecił. To on przeprasza za winy, których nie popełnił. Stał się strażnikiem cudzego komfortu, płacąc za to własnym oddechem. Jego własne serce stało się ciche i przykurzone, jak stary instrument, na którym nikt już nie gra, bo muzyk jest zbyt zajęty strojeniem cudzych strun.

Pewnej nocy, gdy Więzień Zaklęcia osunął się z sił pod ciężarem kolejnej cudzej troski, poczuł na ramieniu chłodną dłoń Strażnika Progu.

— Dlaczego pilnujesz drzwi do więzienia, do którego klucze trzymasz w swojej dłoni? — zapytał Strażnik, wskazując na piersi Więźnia.
— Jeśli odejdę, oni utoną w swoim mroku — wyszeptał Więzień, a jego głos brzmiał jak pękający lód.

Strażnik Progu uśmiechnął się, a w jego oczach odbiły się wieki mądrości:

— Twoje zaklęcie nie jest ratunkiem, lecz kradzieżą. Nie pozwalasz im poczuć ciężaru własnych lekcji, a sam stajesz się cieniem, który znika wraz z zachodem słońca. Prawdziwe światło nie bierze się z poświęcenia, ale z obecności.

To była noc wielkiego pęknięcia. Więzień Zaklęcia poczuł, jak stare więzy, które sam sobie narzucił, zaczynają rdzewieć i odpadać. Zrozumiał, że jego miłość nie musi być ofiarą. Pierwszy raz od lat wyprostował plecy i pozwolił innym poczuć chłód ich własnego cienia, nie próbując go natychmiast ogrzać. Wrócił do swojego pustego domu i w tej ciszy, po raz pierwszy, usłyszał bicie własnego serca. Nie było ono już więźniem — stało się źródłem.`,

    jak_objawia_sie: [
      "Wierzy, że jego jedyną wartością jest bycie użytecznym dla innych.",
      "Boi się, że gdy przestanie ratować, stanie się dla bliskich niewidoczny lub zbędny.",
      "Tłumi własny gniew i zmęczenie tak długo, aż zaczynają wybrzmiewać w nieoczekiwanych momentach — ku zaskoczeniu jego samego.",
      "Czuje przymus naprawiania ludzi, nawet jeśli oni o to nie proszą.",
      "Gasi pożary, których nie wzniecił, i przeprasza za winy, których nie popełnił.",
    ],
    cien: `Człowiek w cieniu tej energii wierzy, że jego jedyną wartością jest bycie użytecznym. Boi się, że gdy przestanie ratować, stanie się niewidoczny. Tłumi własny gniew i zmęczenie, zamieniając je w ciche męczeństwo, które zatruwa relacje. Czuje przymus naprawiania ludzi, nawet gdy nikt go o to nie prosił. Jego serce — zajęte cudzymi strunami — przestało grać własną muzykę.`,
    bramy: {
      jasnosc: "Kogo próbujesz ocalić za cenę własnego życia i co by się stało, gdybyś oddał tej osobie odpowiedzialność za jej własny los?",
      odwaga: "Co konkretnie powstrzymuje Cię przed powiedzeniem nie — i komu tak naprawdę służy Twoje tak?",
      zrozumienie: "Czego tak naprawdę szukasz, ratując innych — i czy Twoja pomoc naprawdę im służy, czy przede wszystkim Tobie?",
    },
    to_zostawiam: [
      "Iluzję, że jestem jedynym ratunkiem dla innych osób",
      "Niszczące poczucie winy za cudze nieszczęścia",
      "Obietnicę, że zawsze będę dobry i pomocny kosztem siebie",
    ],
    zabieram: [
      "Dar głębokiego współczucia, które nie niszczy mnie samego",
      "Zdolność dostrzegania tego, co subtelne i niewypowiedziane",
      "Moc kojenia konfliktów bez zatracania własnego ja",
    ],
    skala: [
      "Moje życie należy do potrzeb innych — ja jestem tylko tłem.",
      "Zaczynam czuć opór przed byciem ratownikiem i odczuwam lęk, gdy odmawiam.",
      "Stoję w swojej mocy — wspieram innych, ale moje serce należy tylko do mnie.",
    ],
  },

  {
    id: 4,
    nazwa: "Zaklinacz Cyklów",
    rod: "Ród Uwikłania",
    rola: "Uwikłanie (Wzorzec)",
    temat: "Powtarzam ten sam schemat, wierząc że tym razem będzie inaczej",
    paletaIdx: 2,
    slowo_mocy: "Przebudzenie",
    legenda: `Dawno temu, zanim czas stał się linią, żył człowiek, który tak bardzo kochał to, co znane, że prosił bogów, by słońce nigdy nie zachodziło inaczej niż wczoraj. Bał się nieznanego jutra, więc zbudował sobie schronienie z powtarzalności. Początkowo był to rytuał bezpieczeństwa — codzienna pieśń, ten sam sposób parzenia ziół, ta sama ścieżka do lasu. Wydawało mu się, że kontrolując rytm, panuje nad losem.

Jednak z biegiem lat bezpieczny rytuał stał się przekleństwem. Zaklinacz Cyklów stał się niewolnikiem koła, które sam wprawił w ruch. W codziennym życiu rozpoznasz go po tym, że wciąż wchodzi do tej samej rzeki, choć za każdym razem woda w niej jest tak samo mętna. To on po raz kolejny wierzy w obietnice osoby, która już dziesięć razy go zawiodła. To on zmienia pracę tylko po to, by po trzech miesiącach odkryć, że nowy szef ma tę samą twarz co poprzedni. Zaklinacz nie widzi, że to on sam przyciąga te same burze, bo nieświadomie tka rzeczywistość z tych samych, starych nici. Żyje w poczuciu deja vu, wierząc, że ma pecha, podczas gdy po prostu wciąż czyta tę samą stronę książki, bojąc się przewrócić kartkę.

Pewnego popołudnia, gdy Zaklinacz Cyklów po raz kolejny zaplątał się w sieć tej samej kłótni z bliską osobą, przy jego ogrodzie zatrzymał się Mędrzec Rozdroża.

— Dlaczego wciąż kręcisz się wokół tego samego drzewa, skoro cały las czeka na Twoje kroki? — zapytał Mędrzec, opierając się o kostur.
— To drzewo daje mi cień, który znam — odparł Zaklinacz, choć jego twarz była szara ze zmęczenia. — Każda inna droga wydaje mi się przepaścią.

Mędrzec zaśmiał się cicho i rzucił pod nogi Zaklinacza mały, gładki kamień.

— Przepaścią nie jest droga, lecz Twój własny ślad, który wyżłobiłeś tak głęboko, że nie widzisz już nic poza jego krawędzią. Aby wyjść z kręgu, musisz przestać zaklinać czas i pozwolić mu przeminąć. Zgódź się na stratę tego, co stare, a odkryjesz, że Mandala nie jest więzieniem, lecz spiralą, która prowadzi w górę.

To spotkanie było jak pęknięcie w tarczy zegara. Zaklinacz poczuł nagły, chłodny powiew wolności. Zrozumiał, że jego bezpieczeństwo było jedynie nudą przebraną w szaty spokoju. Tego dnia, zamiast powtórzyć znany gest, zrobił coś zupełnie nowego — milczał tam, gdzie zawsze krzyczał, i odszedł stamtąd, gdzie zawsze zostawał. Koło pękło. Zaklinacz Cyklów pierwszy raz poczuł, że czas przestał go gonić, a zaczął mu służyć.`,

    jak_objawia_sie: [
      "Wchodzi w relacje, które wyglądają inaczej z zewnątrz, ale wewnętrznie mają podobny rytm — i dopiero po czasie widzi ten wzorzec.",
      "Czuje się ofiarą przeznaczenia lub pecha, nie widząc swojej roli w powtarzaniu schematu.",
      "Panicznie boi się zmian, nawet jeśli obecna sytuacja jest dla niego niszcząca.",
      "Sabotuje nowe możliwości, wracając do tego, co stare i przewidywalne.",
      "Zmienia pracę lub relację tylko po to, by odkryć te samą dynamikę w nowym miejscu.",
    ],
    cien: `Człowiek w cieniu tej energii przyciąga tych samych toksycznych ludzi, zmieniając jedynie ich imiona. Czuje się ofiarą przeznaczenia, nie widząc swojej roli w powtarzaniu schematu. Panicznie boi się zmian, nawet gdy obecna sytuacja go niszczy. Sabotuje nowe możliwości, wracając do tego, co stare i przewidywalne. Koło kręci się nadal — bo nikt go jeszcze nie zatrzymał.`,
    bramy: {
      jasnosc: "Jaki błąd powtarzasz w swoim życiu po raz kolejny, wierząc, że tym razem wynik będzie inny?",
      odwaga: "Co konkretnie musiałbyś zmienić w swoim zachowaniu, nie w okolicznościach, żeby ten cykl się wreszcie zakończył?",
      zrozumienie: "Czego ten powtarzający się wzorzec próbuje Cię nauczyć — i dlaczego wciąż nie chcesz tej lekcji przyjąć?",
    },
    to_zostawiam: [
      "Przymus odtwarzania bolesnych historii z przeszłości",
      "Lęk przed nowością i nieznanym kierunkiem",
      "Wygodę płynącą z tkwienia w znanym nieszczęściu",
    ],
    zabieram: [
      "Cierpliwość i wytrwałość w dążeniu do celu",
      "Wiedzę o tym, jak funkcjonują mechanizmy powtarzania",
      "Moc domykania starych spraw i uwalniania energii",
    ],
    skala: [
      "Kręcę się w kółko, czując, że los mnie prześladuje.",
      "Zaczynam widzieć momenty, w których sam wybieram starą drogę.",
      "Świadomie przerywam cykl i wybieram nieznane, ufając własnym krokom.",
    ],
  },

  {
    id: 5,
    nazwa: "Nosiciel Maski",
    rod: "Ród Uwikłania",
    rola: "Uwikłanie (Wzorzec)",
    temat: "Nosze twarze stworzone dla innych, nie dla siebie",
    paletaIdx: 1,
    slowo_mocy: "Twarz",
    legenda: `Dawno temu, w krainie, gdzie każdy gest poddawano surowej ocenie, żyło dziecko o niezwykle ruchliwej i szczerej twarzy. Kiedy było smutne — płakało głośno, kiedy czuło gniew — tupało nogami, a kiedy się cieszyło — jego śmiech budził całą wioskę. Jednak dorośli, przerażeni tą autentycznością, powtarzali mu: Taki nie powinieneś być. Prawdziwy mężczyzna się nie boi. Dobra dziewczynka się nie złości. Schowaj to, co czujesz, bo nikt nie będzie chciał cię znać. Dziecko, drżąc z lęku przed samotnością, zaczęło rzeźbić swoją pierwszą maskę.

W codziennym życiu Nosiciel Maski to ten, o którym wszyscy mówią: taki miły, taki bezproblemowy. To idealny pracownik, który nigdy nie narzeka, i partner, który zawsze zgadza się na plan drugiej strony. Jego twarz jest jak spokojna tafla jeziora — gładka, niezmienna, bezpieczna. Ale pod spodem, w mrocznych głębinach, buzują niewyrażone emocje: żal, zmęczenie i krzyk, który został zduszony w gardle przed latami. Nosiciel Maski tak bardzo przywykł do swoich ról, że wchodzi do własnego domu i nie wie, kim jest, gdy nikt na niego nie patrzy.

Pewnego popołudnia, gdy Nosiciel Maski dopasowywał swój uśmiech do kolejnego nudnego spotkania, poczuł na sobie ciężkie spojrzenie Cienia Korony. Ten drugi, przygnieciony ciężarem swoich obowiązków, patrzył na niego z dziwną zazdrością.

— Jak ty to robisz? — zapytał Cień Korony. — Jak udaje ci się zawsze wyglądać tak, jakbyś nie czuł żadnego ciężaru?

Nosiciel Maski chciał odpowiedzieć wyćwiczonym żartem, ale po raz pierwszy w życiu jego głos zadrżał.

— Ja nie noszę ciężaru na barkach, panie — szepnął, a jego maska po raz pierwszy pękła przy kąciku ust. — Ja noszę go na twarzy. Każdy mój uśmiech waży tyle, co Twoje mury, bo nie jest mój. Udaję, że nie czuję bólu, byś Ty i inni mogli spać spokojnie. Ale w środku umieram z głodu, bo nikt nigdy nie nakarmił mnie — tylko obraz, który dla was stworzyłem.

To wyznanie było jak uderzenie młota. Nosiciel Maski zrozumiał, że jego bezpieczeństwo jest grobem. Tego dnia nie uśmiechnął się, gdy nie czuł radości. Pozwolił, by w jego oczach pojawił się smutek, a w głosie irytacja. Ku jego zdziwieniu, świat nie odwrócił się od niego z obrzydzeniem. Ludzie pierwszy raz poczuli do niego coś, czego maska nigdy nie mogła im dać — prawdziwą bliskość.`,

    jak_objawia_sie: [
      "Mówi tak, gdy chce powiedzieć nie, by uniknąć konfliktu lub odrzucenia.",
      "Czuje się oszustem, bojąc się, że jeśli ludzie poznają jego prawdziwe myśli, przestaną go kochać.",
      "Traci kontakt z własnym ciałem i potrzebami, stając się aktorem w swoim życiu.",
      "Czuje narastającą pustkę i samotność, nawet będąc w grupie ludzi.",
      "Jego twarz jest spokojna, ale pod spodem buzują niewyrażone emocje od lat.",
    ],
    cien: `Człowiek w cieniu tej energii mówi tak, gdy chce powiedzieć nie. Czuje się oszustem, bojąc się, że jego prawdziwa twarz odpycha. Traci kontakt z własnym ciałem i potrzebami, stając się aktorem we własnym życiu. Czuje narastającą pustkę, nawet w tłumie. Im sprawniejsza maska, tym głębsza izolacja — bo maska, która miała chronić, odgradza od prawdziwej bliskości.`,
    bramy: {
      jasnosc: "Gdybyś dzisiaj zdjął maskę dzielnego, miłego, silnego, to co jako pierwsze chciałoby wyjść z Twojego wnętrza?",
      odwaga: "Przed kim i w jakiej jednej sytuacji mógłbyś dziś pokazać się bez kostiumu — i co Cię przed tym powstrzymuje?",
      zrozumienie: "Kiedy po raz pierwszy nauczyłeś się, że pewne części siebie należy ukryć — i czego wtedy szukałeś, zakładając pierwszą maskę?",
    },
    to_zostawiam: [
      "Przymus zadowalania wszystkich wokół kosztem siebie",
      "Wiarę, że moja autentyczność jest zagrożeniem dla moich relacji",
      "Lęk przed odrzuceniem z powodu moich trudnych emocji",
    ],
    zabieram: [
      "Umiejętność czytania nastrojów innych ludzi i dyplomację",
      "Wrażliwość, która pozwala mi rozumieć subtelności świata",
      "Odwagę do pokazania swojej bezbronności jako największej siły",
    ],
    skala: [
      "Moja maska to moja jedyna ochrona — nie wiem, kim jestem bez niej.",
      "Zaczynam czuć ból i zmęczenie rolą, którą gram przed światem.",
      "Pozwalam sobie na prawdę — wybieram autentyczność zamiast aprobaty.",
    ],
  },

  {
    id: 6,
    nazwa: "Cień Korony",
    rod: "Ród Uwikłania",
    rola: "Uwikłanie (Wzorzec)",
    temat: "Kontroluję wszystko, bo boję się bezradności",
    paletaIdx: 0,
    slowo_mocy: "Odpuszczenie",
    legenda: `Dawno temu, w sercu Mandali, stał zamek, który nigdy nie sypiał. Mieszkało w nim dziecko, które bardzo wcześnie zrozumiało, że jeśli ono nie przypilnuje ognia, nikt go nie rozpali. Jeśli ono nie zamknie bramy, nikt jej nie zarygluje. Cień Korony nie narodził się z pychy, ale z lęku przed chaosem. Wierzył, że świat jest kruchą konstrukcją, która rozpadnie się w pył, gdy tylko on na chwilę zamknie oczy.

W codziennym życiu Cień Korony to ten, który nosi na barkach losy całej firmy, rodziny i sąsiedztwa. To człowiek, który nie potrafi odpoczywać, bo relaks wydaje mu się zaniedbaniem obowiązków. Ma wszystko zaplanowane — od budżetu na dekadę po humor swoich bliskich przy kolacji. Kontroluje, bo boi się bezradności. Wydaje polecenia, bo nie ufa, że inni potrafią zadbać o siebie sami. Pod złotem jego korzeni kryje się ogromne zmęczenie i samotność kogoś, kto stoi na szczycie wieży, patrząc, jak życie toczy się gdzieś nisko, bez jego udziału.

Pewnej nocy, gdy Cień Korony sprawdzał po raz dziesiąty, czy wszystkie rygle są zamknięte, na dziedzińcu spotkał Dziedzica Echa. Dziedzic siedział na ziemi, słuchając wiatru i nucąc cichą melodię.

— Dlaczego nie pilnujesz murów? — zawołał Cień Korony. — Nie widzisz, że wszystko może runąć?

Dziedzic Echa spojrzał na niego z łagodnym smutkiem.

— Mury już dawno runęły, panie. Tylko Ty wciąż trzymasz te ciężkie kamienie w dłoniach, udając, że budują Twój dom. Moje echa mówią mi o królach, którzy umarli ze zmęczenia, pilnując skarbów, których nikt nie chciał ukraść. Twoja korona nie daje Ci władzy nad światem, daje Ci jedynie niewolę nad samym sobą. Pozwól rzeczom dziać się bez Twojej zgody, a zobaczysz, że słońce i tak wzejdzie.

To spotkanie było dla Cienia Korony jak nagłe puszczenie napiętej cięciwy łuku. Ręce, które od lat zaciskały się na sterze życia, zadrżały. Zrozumiał, że jego kontrola była tylko iluzją, która odgrodziła go od bliskości i radości z tego, co nieoczekiwane. Tego wieczoru pierwszy raz nie sprawdził rygli. Położył się spać, pozwalając, by noc płynęła swoim rytmem. Kiedy rano obudził się i zobaczył, że świat wciąż istnieje, a ptaki śpiewają tak samo jak wczoraj, poczuł pierwszą łzę ulgi.`,

    jak_objawia_sie: [
      "Czuje przymus kontrolowania każdego aspektu życia swojego i bliskich.",
      "Uważa, że tylko on zrobi wszystko tak, jak należy.",
      "Cierpi na chroniczne napięcie i brak snu, bo jego umysł nigdy nie przestaje planować.",
      "Czuje ogromny opór przed delegowaniem zadań i proszeniem o pomoc.",
      "Pod złotem odpowiedzialności kryje się ogromne zmęczenie i samotność.",
    ],
    cien: `Człowiek w cieniu tej energii czuje przymus kontrolowania każdego aspektu życia. Uważa, że tylko on zrobi wszystko właściwie. Cierpi na chroniczne napięcie i brak snu. Czuje ogromny opór przed proszeniem o pomoc. Jego kontrola, choć sprawia wrażenie siły, jest w istocie lękiem — przed bezradnością, przed chaosem, przed tym, że gdy odpuści, coś ważnego się rozpadnie.`,
    bramy: {
      jasnosc: "Czego tak bardzo boisz się zobaczyć w lustrze bezradności, że wolisz dźwigać ciężar, który powoli Cię niszczy?",
      odwaga: "Co musiałbyś odpuścić kontroli — w relacji, w pracy, w codziennym życiu — żeby choć przez jeden dzień poczuć ulgę?",
      zrozumienie: "Skąd pochodzi Twoje przekonanie, że jeśli nie Ty, to nikt — i kiedy po raz pierwszy postanowiłeś być tym, który wszystko trzyma?",
    },
    to_zostawiam: [
      "Złudzenie, że mam kontrolę nad tym, co myślą i robią inni",
      "Lęk przed nieprzewidywalnością życia",
      "Poczucie, że wszystko zależy wyłącznie od moich działań",
    ],
    zabieram: [
      "Niezwykłą zdolność organizowania i brania odpowiedzialności",
      "Siłę charakteru, która potrafi przeprowadzić innych przez burzę",
      "Umiejętność budowania stabilnych fundamentów",
    ],
    skala: [
      "Jestem więźniem własnych list zadań i lęku przed chaosem.",
      "Zauważam momenty, w których moja kontrola niszczy bliskość z ludźmi.",
      "Ufam życiu — trzymam stery, ale potrafię je puścić, gdy wieje pomyślny wiatr.",
    ],
  },

  // ── RÓD OGNIA ──────────────────────────────────────────────
  {
    id: 7,
    nazwa: "Wojownik w Uśpieniu",
    rod: "Ród Ognia",
    rola: "Przełom (Impuls)",
    temat: "Mam w sobie siłę, która czeka na jeden powód, żeby wrócić",
    paletaIdx: 2,
    slowo_mocy: "Przebudzenie",
    legenda: `W cichym zakątku Mandali, tam gdzie rzeka płynie leniwie i nic nie zakłóca spokoju, żyje człowiek, który kiedyś potrafił poruszać góry. Wojownik w Uśpieniu nie zawsze był cieniem samego siebie. Niegdyś jego wola była jak hartowana stal, a zapał rozpalał serca innych. Jednak po drodze, po kilku bitwach, których nie udało się wygrać, i po ranach, które goiły się zbyt długo, poczuł nagły, paraliżujący chłód. Zrozumiał, że świat jest ogromny, a on — mimo swojej siły — jest tylko człowiekiem. Zamiast walczyć dalej, postanowił się zatrzymać. Odłożył miecz w kąt, zdjął ciężką zbroję i usiadł na progu swojego domu, patrząc w dal wzrokiem, w którym nie ma już ognia, a jedynie popiół dawnych nadziei.

W codzienności rozpoznasz go po smutku ukrytym w uśmiechu i po zdaniu: już swoje przeżyłem, niech teraz inni się starają. To człowiek o ogromnym, niewykorzystanym potencjale, który wybrał egzystencję poniżej swoich możliwości, byle tylko nie musieć znów ryzykować. Boi się, że jeśli raz jeszcze spróbuje sięgnąć po swoje marzenia i znów mu się nie uda, to poczucie porażki całkowicie go złamie. Dlatego woli tkwić w bezpiecznym, szarym półcieniu, udając przed samym sobą, że ten spokój mu wystarcza. Jego największym uwikłaniem jest rezygnacja przebrana w szaty mądrości.

Pewnego dżdżystego popołudnia, gdy Wojownik bezmyślnie strugał kawałek drewna, przy jego płocie zatrzymał się Inicjator Przebudzenia. Inicjator nie był rycerzem w lśniącej zbroi — był człowiekiem, który właśnie odnalazł sens i płonął taką pasją, że deszcz parował na jego ubraniu.

— Dlaczego chowasz swoje ręce, skoro wciąż są stworzone do tworzenia wielkich rzeczy? — zapytał Inicjator, patrząc Wojownikowi prosto w oczy.
— Moje ręce są zmęczone i pełne blizn — odparł Wojownik, nie podnosząc głowy. — Świat poradzi sobie beze mnie.
— Świat sobie poradzi, ale Ty sam ze sobą nie dasz rady, jeśli pozwolisz tej sile w Tobie skisnąć — powiedział cicho Inicjator. — Twoje blizny to nie są znaki porażki, to mapa Twojej odwagi. Ten spokój, który tu znalazłeś, to nie jest dom, to poczekalnia. Wstań. Nie musisz wygrywać bitew dla królów, ale musisz wygrać jedną walkę — o to, byś znów poczuł, że Twoje istnienie ma znaczenie.

To proste zdanie uderzyło w Wojownika mocniej niż jakikolwiek cios z przeszłości. Poczuł, jak w jego klatce piersiowej, gdzieś pod grubą warstwą rezygnacji, drgnęło coś żywego. To był ból powracającego krążenia w zdrętwiałym sercu. Tego dnia Wojownik nie chwycił za miecz, by iść na wojnę. Po prostu wstał, wyprostował przygarbione plecy i po raz pierwszy od lat spojrzał na horyzont nie jak na wspomnienie, ale jak na obietnicę.`,

    jak_objawia_sie: [
      "Zastyga w apatii, czując, że każda próba działania i tak skończy się rozczarowaniem.",
      "Tłumaczy swoją bierność doświadczeniem, podczas gdy w rzeczywistości jest to paraliżujący strach przed ponownym zranieniem.",
      "Czuje fizyczny ciężar własnych talentów, które zamiast go nieść, przygniatają go poczuciem winy, że nic z nimi nie robi.",
      "Ucieka w małe, nieistotne czynności, byle tylko nie myśleć o tym, do jak wielkich rzeczy został powołany.",
      "W jego oczach tleje smutek ukryty za zdaniem: już swoje przeżyłem, niech inni się teraz starają.",
    ],
    cien: `Człowiek w cieniu tej energii zastyga w apatii, czując, że każda próba i tak skończy się rozczarowaniem. Tłumaczy swoją bierność doświadczeniem i mądrością, podczas gdy w rzeczywistości jest to paraliżujący strach przed ponownym zranieniem. Czuje ciężar własnych talentów, które go przygniatają zamiast nieść. Rezygnacja przebrana w szaty spokoju — to największa pułapka tej energii.`,
    bramy: {
      jasnosc: "Kiedy dokładnie przestałeś wierzyć, że Twój wysiłek ma znaczenie — i co wtedy postanowiłeś o sobie i o życiu?",
      odwaga: "Jak długo jeszcze zamierzasz udawać, że ten brak zapału to Twój świadomy wybór, a nie klatka zbudowana z lęku?",
      zrozumienie: "Czego tak naprawdę boisz się dotknąć, wracając do działania — i czym naprawdę jest dla Ciebie porażka?",
    },
    to_zostawiam: [
      "Przekonanie, że mój czas już minął i nic dobrego mnie nie czeka",
      "Zgniłą wygodę rezygnacji i świętego spokoju",
      "Wstyd z powodu czasu, który spędziłem w ukryciu",
    ],
    zabieram: [
      "Potężną, uśpioną siłę woli, która potrzebuje tylko jednego powodu, by znów zapłonąć",
      "Zrozumienie, że moje dawne blizny to świadectwo mojej wartości, a nie dowód winy",
      "Odwagę, by znów stać się widocznym i ważnym dla samego siebie",
    ],
    skala: [
      "Siedzę w bezruchu, czując, że życie toczy się bez mojego udziału.",
      "Zauważam swój potencjał i zaczynam czuć zdrowy dyskomfort z powodu swojej bierności.",
      "Robię pierwszy, mały krok — nie czekam na wielką okazję, po prostu wracam do gry.",
    ],
  },

  {
    id: 8,
    nazwa: "Inicjator Przebudzenia",
    rod: "Ród Ognia",
    rola: "Przełom (Impuls)",
    temat: "Wolę spocić się przy budowie własnego świata niż odpoczywać w cudzym",
    paletaIdx: 1,
    slowo_mocy: "Iskra",
    legenda: `W krainach Mandali krąży opowieść o kimś, kto znalazł schronienie w Głuchym Jarze. Było tam cicho, wiatr nigdy nie wiał zbyt mocno, a słońce świeciło przez cały rok łagodnym, sennym blaskiem. Inicjator Przebudzenia trafił tam po serii porażek, zmęczony ciągłym staraniem się o aprobatę świata. Postanowił, że już nigdy niczego nie zaryzykuje. Zbudował dom z miękkiego mchu i karmił się owocami, które same spadały mu do rąk. Był szczęśliwy, ale z każdym rokiem czuł, że staje się coraz lżejszy, coraz bardziej przezroczysty, jakby powoli znikał.

W codzienności Inicjator to ten moment, w którym siedzisz w wygodnym fotelu, w stabilnej pracy lub przewidywalnym związku, i nagle uświadamiasz sobie: to nie jest spokój, to jest powolne wygaszanie silnika. Prawda, którą odkrywasz, nie jest straszna — ona jest trzeźwiąca. Widzisz, że cena, którą płacisz za brak ryzyka, to Twoja własna żywotność. To ta iskra, która mówi: wolę spocić się przy budowie własnego świata, niż odpoczywać w cudzym.

Pewnego popołudnia, gdy Inicjator drzemał w swoim mchu, poczuł na czole kroplę lodowatej wody. To był Posłaniec Przełomu, który właśnie przeszedł przez burzę i przyniósł jej zapach na ubraniu.

— Nie boisz się, że zapomnisz, jak brzmi Twój własny głos w tej ciszy? — zapytał Posłaniec, siadając na progu.
— Tu jest bezpiecznie. Tu nic mnie nie zrani — odparł Inicjator, choć w głębi duszy poczuł dziwne kłucie.
— To prawda, nic Cię tu nie zrani, ale też nic Cię tu nie zachwyci — powiedział Posłaniec. — Twój ogień potrzebuje tlenu, a tu powietrze stoi w miejscu. Czy naprawdę chcesz być najbezpieczniejszym człowiekiem na cmentarzu własnych marzeń? Wyjdź stąd. Zmęczenie drogą jest warte jednej sekundy, w której znów poczujesz, że to Ty trzymasz ster.

To spotkanie nie było ciosem, ale otwarciem okna w dusznym pokoju. Inicjator poczuł nagły przypływ energii, o której dawno zapomniał. Zrozumiał, że może znów chcieć, może znów próbować i wcale nie musi być idealny. Wyszedł z Głuchego Jaru nie dlatego, że musiał, ale dlatego, że nagle zapragnął poczuć opór wiatru na twarzy.`,

    jak_objawia_sie: [
      "Myli komfort z sensem życia, gubiąc pasję w pogoni za świętym spokojem.",
      "Odkłada życie na potem, wierząc, że jeszcze nie jest gotowy na prawdziwe wyzwania.",
      "Czuje cichy żal do świata, nie widząc, że sam zamknął się w klatce z miękkich poduszek.",
      "Boi się wysiłku, który jest niezbędny, by cokolwiek w życiu naprawdę smakowało.",
      "W jego wnętrzu tli się zdanie: jestem bezpieczny, ale powoli staję się przezroczysty.",
    ],
    cien: `Człowiek w cieniu tej energii myli komfort z sensem życia, gubiąc pasję w pogoni za świętym spokojem. Odkłada życie na potem, wierząc, że jeszcze nie jest gotowy. Czuje cichy żal do świata, nie widząc, że sam zamknął się w klatce z miękkich poduszek. Ból porażki jest niczym w porównaniu z nudą niebycia sobą — tej prawdy jeszcze nie przyjął.`,
    bramy: {
      jasnosc: "Czego tak naprawdę unikasz, wybierając bezpieczne jutro zamiast odważnego dzisiaj?",
      odwaga: "Ile jeszcze swojej żywotności jesteś gotów oddać za ten spokój — i co by się zmieniło, gdybyś podjął jedną suwerenną decyzję już dziś?",
      zrozumienie: "Co daje Ci ta bezpieczna cisza, której tak bardzo potrzebujesz — i czego tak naprawdę się boisz, wychodząc z niej?",
    },
    to_zostawiam: [
      "Lęk przed wysiłkiem i trudnościami, które niosą ze sobą zmiany",
      "Ułudę, że brak ruchu ochroni mnie przed cierpieniem",
      "Czekanie na idealne warunki, by zacząć działać",
    ],
    zabieram: [
      "Zdolność do przerwania marazmu i podjęcia pierwszej, suwerennej decyzji",
      "Odświeżający głód życia i nowych doświadczeń",
      "Zrozumienie, że autentyczność jest ważniejsza niż brak problemów",
    ],
    skala: [
      "Jest mi wygodnie, ale czuję, że powoli umieram z nudy i braku sensu.",
      "Zaczynam dostrzegać, że mój spokój to pułapka — czuję impuls do wyjścia.",
      "Wstaję i ruszam w drogę — cieszę się z każdego wyzwania, bo ono dowodzi, że żyję.",
    ],
  },

  {
    id: 9,
    nazwa: "Mag Intencji",
    rod: "Ród Ognia",
    rola: "Przełom (Impuls)",
    temat: "Moja uwaga jest najdroższym złotem, jakie posiadam",
    paletaIdx: 2,
    slowo_mocy: "Skupienie",
    legenda: `Dawno temu, w wysokich wieżach Mandali, żył uczeń, który posiadał ogromną moc, ale nie posiadał panowania nad swoimi myślami. Jego energia była jak dzika rzeka po ulewie — rozlewała się wszędzie, niszcząc brzegi i tratując pola, zamiast poić spragnione ziarno. Mag Intencji wierzył, że jest ofiarą własnego chaosu. Kiedy czuł lęk, jego dom wypełniał się chłodem; kiedy czuł złość, w kuchni pękały naczynia. Całe dnie spędzał na naprawianiu tego, co nieświadomie zburzył, nie rozumiejąc, że jego uwaga jest jak palec wskazujący losowi, co ma się wydarzyć.

W codziennym życiu Mag Intencji to człowiek o wielkich planach, który jednak pozwala, by każda drobna sprawa, każda opinia sąsiada czy lęk o jutro, kradły mu siły. To on zaczyna dzień od marzenia o zmianie, a kończy go wyczerpany, zajmując się sprawami, które nie mają znaczenia. Jego ogień jest rozproszony — tli się w stu miejscach naraz, zamiast zapłonąć w jednym, potężnym ognisku. Dopóki nie zrozumie, że energia podąża za jego uwagą, będzie czuł się jak liść na wietrze, choć w rzeczywistości to on jest tym wiatrem.

Pewnego dnia, gdy Mag próbował bezskutecznie rozpalić ogień w swoim kominku, rzucając zaklęcia w każdą stronę, przy jego drzwiach stanął Kowal Losu. Kowal nie miał różdżki, miał jedynie ciężki młot i spokój w oczach.

— Twoje iskry marnują się w powietrzu, młody magu — powiedział Kowal, uderzając miarowo w kowadło. — Chcesz ogrzać cały świat, a nie potrafisz skupić wzroku na jednym polanie.
— Świat jest pełen hałasu, nie potrafię wybrać! — zawołał Mag.

Kowal przestał kuć i spojrzał mu prosto w serce.

— Twoja uwaga jest najdroższym złotem, jakie posiadasz. Komu je oddajesz? Jeśli patrzysz na swoje lęki, one rosną. Jeśli patrzysz na swoją moc, ona staje się mieczem. Przestań zaklinać chmury. Ustaw jedną intencję i trzymaj ją tak mocno, jak ja trzymam ten młot. Dopiero wtedy zobaczysz, że ogień nie słucha słów, on słucha Twojej woli.

Mag Intencji zrozumiał, że nie musi walczyć z chaosem świata — wystarczy, że przestanie go karmić swoim spojrzeniem. Zaczął ćwiczyć skupienie na jednej, czystej myśli. Każdego ranka wybierał jeden kierunek, w który pośle swój ogień. Stał się panem swojego wzroku.`,

    jak_objawia_sie: [
      "Jest mistrzem słomianego zapału — zaczyna wiele, nie kończy niczego.",
      "Pozwala, by media, plotki i cudze emocje dyktowały mu, o czym ma myśleć.",
      "Czuje się wiecznie rozproszony i przeciążony nadmiarem bodźców.",
      "Często koncentruje się na tym, co nie działa — i stopniowo ta perspektywa zaczyna barwić cały jego obraz rzeczywistości.",
      "Kończy dzień wyczerpany sprawami, które nie mają znaczenia, choć zaczynał od wielkich planów.",
    ],
    cien: `Człowiek w cieniu tej energii jest mistrzem słomianego zapału — zaczyna wiele, nie kończy niczego. Pozwala, by cudze emocje i zewnętrzny hałas dyktowały mu, o czym ma myśleć. Czuje się wiecznie rozproszony i przeciążony. Narzeka na los, nie widząc, że codziennie karmi uwagą to, czego nie chce. Jego ogień tli się w stu miejscach naraz zamiast zapłonąć w jednym, potężnym ognisku.`,
    bramy: {
      jasnosc: "Gdybyś miał dzisiaj tylko jeden, jedyny ładunek energii — w jaką jedną sprawę byś go zainwestował, zamiast rozdrabniać się na tysiąc małych lęków?",
      odwaga: "Co konkretnie kradnie Ci uwagę każdego dnia — i co by się zmieniło, gdybyś przestał to karmić swoim spojrzeniem?",
      zrozumienie: "Komu lub czemu oddajesz swoje najdroższe złoto — i czy to, na co patrzysz, prowadzi Cię tam, gdzie chcesz dojść?",
    },
    to_zostawiam: [
      "Pozwalanie innym na kradzież mojej uwagi i czasu",
      "Rozpamiętywanie porażek, które tylko odbiera mi siły do działania",
      "Bezproduktywne martwienie się o rzeczy, na które nie mam wpływu",
    ],
    zabieram: [
      "Zdolność do głębokiej koncentracji na wybranym celu",
      "Świadomość, że moje myśli kształtują moją rzeczywistość",
      "Moc manifestowania swoich pragnień poprzez jasną wolę",
    ],
    skala: [
      "Moje myśli biegają wszędzie — czuję się wyczerpany i bezsilny.",
      "Zaczynam zauważać, co kradnie moją uwagę i uczę się ją odzyskiwać.",
      "Moja intencja jest jak laser — idę prosto tam, gdzie decyduję się patrzeć.",
    ],
  },

  {
    id: 10,
    nazwa: "Opiekun Wewnętrznego Ognia",
    rod: "Ród Ognia",
    rola: "Integracja (Scalanie)",
    temat: "Najwięcej daję innym wtedy, gdy sam jestem pełen światła",
    paletaIdx: 3,
    slowo_mocy: "Źródło",
    legenda: `W legendach o Mandali opowiada się o strażniku, który mieszkał w jaskini na szczycie lodowatej góry. Jego jedynym zadaniem było pilnowanie małego płomienia, który ogrzewał całą dolinę. Kiedy był młody, Opiekun chciał obdarować tym ciepłem każdego wędrowca. Rozdawał płonące polana na prawo i lewo, nie patrząc, czy ktoś ma czym podtrzymać ogień. Cieszył się wdzięcznością innych, dopóki pewnej nocy nie zorientował się, że w jego własnym palenisku został tylko szary popiół, a on sam drży z zimna, nie mając sił, by wstać.

W codziennym życiu Opiekun Wewnętrznego Ognia to ten, kto zawsze jest gotowy wysłuchać, pomóc i oddać ostatnią porcję energii innym. To osoba, która czuje się winna, gdy odpoczywa, i wierzy, że jej wartość mierzy się ilością spraw, które załatwiła dla świata. Często bywa wyczerpana, wypalona i pusta w środku, bo zapomniała, że nie da się nalać wody z pustego dzbana. Jej uwikłaniem jest lęk, że jeśli przestanie płonąć dla innych, zostanie zapomniana i odrzucona w ciemność.

Pewnego dnia, gdy Opiekun resztkami sił dmuchał w ostatnią iskrę swojego życia, w progu jaskini stanął Mistrz Obecności. Nie przyniósł drewna, nie przyniósł miecza. Po prostu usiadł obok w całkowitym milczeniu.

— Pomóż mi go ocalić! — zawołał Opiekun, wskazując na gasnący żar. — Bez niego wszyscy w dolinie zamarzną!

Mistrz Obecności powoli pokręcił głową.

— Oni mają swoje krzesiwa, ale Ty przestałeś wierzyć w ich siłę, by nakarmić własną potrzebę bycia zbawcą. Ten ogień nie należy do doliny. On należy do życia w Tobie. Jeśli pozwolisz mu zgasnąć z przemęczenia, nikt nie ogrzeje się przy Tobie, bo staniesz się jedynie zimnym pomnikiem poświęcenia. Przestań dmuchać. Po prostu bądź przy nim.

To spotkanie przyniosło Opiekunowi bolesne, ale uzdrawiające zrozumienie. Zobaczył, że jego nadmierna troska o innych była ucieczką przed własną pustką. Nauczył się stawiać granice — nie z nienawiści do świata, ale z miłości do życia, które w sobie nosi. Zrozumiał, że najwięcej daje innym wtedy, gdy sam jest pełen światła.`,

    jak_objawia_sie: [
      "Czuje się wiecznie przemęczony i wykorzystywany przez innych.",
      "Nie potrafi mówić nie, gdy ktoś prosi o jego czas lub energię.",
      "Choruje, by mieć prawo do legalnego odpoczynku.",
      "Wierzy, że dbanie o siebie to czysty egoizm.",
      "Jego wartość jest w jego głowie ściśle powiązana z tym, ile zrobił dla innych.",
    ],
    cien: `Człowiek w cieniu tej energii czuje się wiecznie przemęczony i wykorzystywany. Nie potrafi powiedzieć nie, gdy ktoś prosi o jego czas. Choruje, by mieć prawo do odpoczynku. Wierzy, że dbanie o siebie to egoizm. Jego nadmierna troska o innych jest ucieczką przed własną pustką — bo kiedy przestaje dawać, nie wie już, kim jest.`,
    bramy: {
      jasnosc: "Komu oddajesz swój ogień w nadziei na akceptację, podczas gdy Twoje własne wnętrze drży z zimna i braku uwagi?",
      odwaga: "Co konkretnie musiałbyś zrobić, żeby zadbać o siebie dziś — i co powstrzymuje Cię przed zrobieniem tego bez poczucia winy?",
      zrozumienie: "Skąd pochodzi Twoje przekonanie, że musisz zasłużyć na odpoczynek — i komu tak naprawdę służy Twoje nieustanne dawanie?",
    },
    to_zostawiam: [
      "Przymus ratowania wszystkich dookoła własnym kosztem",
      "Poczucie, że muszę zasłużyć na odpoczynek ciężką pracą",
      "Branie odpowiedzialności za energię i nastroje innych ludzi",
    ],
    zabieram: [
      "Umiejętność mądrego zarządzania własnymi zasobami",
      "Prawo do regeneracji i świętego spokoju bez poczucia winy",
      "Zdolność do bycia inspiracją dla innych poprzez własny dobrostan",
    ],
    skala: [
      "Jestem wypalony, ale wciąż staram się płonąć dla innych.",
      "Zauważam momenty wyczerpania i zaczynam nieśmiało chronić swój czas.",
      "Mój ogień jest stabilny — dbam o siebie, by móc promieniować na świat.",
    ],
  },

  {
    id: 11,
    nazwa: "Posłaniec Przełomu",
    rod: "Ród Ognia",
    rola: "Przełom (Impuls)",
    temat: "To, co się skończyło, musiało odejść, byś mógł stać się tym, kim naprawdę jesteś",
    paletaIdx: 0,
    slowo_mocy: "Próg",
    legenda: `W starych księgach Mandali mówi się o jeźdźcu, który przybywa zawsze w samym środku nocy, niosąc nowinę, której nikt nie chce usłyszeć, ale której każdy podświadomie wyczekuje. Posłaniec Przełomu niegdyś sam był mieszkańcem bezpiecznego miasta. Kochał swoje mury, swoje nawyki i ciszę, która panowała w jego ogrodzie. Jednak pewnego dnia w jego domu wybuchł ogień, którego nie dało się zgasić żadną wodą. Widział, jak płoną jego mapy, jego stare listy i meble, które dawały mu poczucie tożsamości. Wtedy zrozumiał: to nie był pożar zniszczenia, to był ogień oczyszczenia.

W codziennym życiu Posłaniec Przełomu objawia się w chwilach, gdy nagle, pod wpływem jednego zdarzenia — utraty pracy, rozpadu wieloletniego związku czy nagłej choroby — orientujesz się, że świat, który znałeś, przestał istnieć. To energia nieuchronnego. Nie da się już udawać, że maska pasuje, nie da się wrócić do starego biurka i udawać, że nic się nie stało. Posłaniec nie przynosi pocieszenia, przynosi prawdę: to, co się skończyło, musiało odejść, byś mógł stać się tym, kim naprawdę jesteś.

Pewnego świtu, gdy Posłaniec stał na pogorzelisku swojego dawnego życia, spotkał Strażnika Progu. Strażnik, jak zawsze, siedział na granicy, blokując przejście swoimi wątpliwościami i pytaniami o bezpieczeństwo.

— Nie możesz tam iść, nie masz zapasów, nie masz planu! — zawołał Strażnik, wskazując na nieznaną puszczę.

Posłaniec Przełomu spojrzał na niego oczami, w których wciąż odbijał się blask pożaru.

— Mój plan spłonął wraz z moim domem, przyjacielu. Strażniku, Ty pilnujesz progu, którego już nie ma. Za moimi plecami jest tylko popiół. Jeśli zostanę, zamarznę w przeszłości. Przełom nie pyta o mapę, on pyta o odwagę postawienia kroku w dym. To, co niesiesz w plecaku, tylko Cię spowalnia. Puść to i chodź ze mną, zanim wiatr rozwieje resztki tego, co uważałeś za stałe.

Posłaniec zrozumiał, że nie musi wiedzieć, co jest za horyzontem, by tam iść. Jego siła nie płynęła z posiadania, ale z faktu, że nie miał już nic do stracenia. Zostawił Strażnika na pustym progu i ruszył przed siebie, czując, jak z każdym krokiem dym rzednie, a powietrze staje się rześkie i pełne nowych zapachów.`,

    jak_objawia_sie: [
      "Czuje paniczny lęk przed zmianą, kurczowo trzymając się tego, co już dawno umarło.",
      "Postrzega trudne wydarzenia jako karę losu, a nie szansę na nowy początek.",
      "Popada w marazm i rozpacz, gdy stare struktury życia legną w gruzach.",
      "Trudno mu uznać, że coś naprawdę się skończyło — woli wierzyć, że to chwilowe, i jeszcze trochę poczekać.",
      "Próbuje podlewać to, co dawno stało się popiołem, udając, że to wciąż żywa roślina.",
    ],
    cien: `Człowiek w cieniu tej energii czuje paniczny lęk przed zmianą, kurczowo trzymając się tego, co już dawno umarło. Postrzega trudne wydarzenia jako karę losu. Popada w marazm, gdy stare struktury życia legną w gruzach. Odmawia przyjęcia prawdy, żyjąc w iluzji powrotu do normy. Trzyma się popiołu, bo boi się pustki, która jest jedyną drogą do nowego początku.`,
    bramy: {
      jasnosc: "Co w Twoim życiu już dawno stało się popiołem, a Ty wciąż próbujesz to podlewać, udając, że to żywa roślina?",
      odwaga: "Co konkretnie musiałbyś puścić — przekonanie, relację, rolę, przyzwyczajenie — żeby móc naprawdę ruszyć naprzód?",
      zrozumienie: "Czego boisz się bardziej: samego zakończenia czy pustki, która po nim zostaje — i co ta pustka mogłaby Ci dać, gdybyś pozwolił jej być?",
    },
    to_zostawiam: [
      "Rozpaczliwe trzymanie się przeszłości i starych ról",
      "Poczucie, że koniec jakiegoś etapu jest końcem mojego świata",
      "Opór przed nowym, który tylko potęguje mój ból",
    ],
    zabieram: [
      "Akceptację nieuchronności zmian w życiu",
      "Siłę do pozostawienia za sobą tego, co już mi nie służy",
      "Zdolność do odnalezienia spokoju w samym środku życiowej burzy",
    ],
    skala: [
      "Jestem sparaliżowany stratą i boję się spojrzeć w przyszłość.",
      "Widzę, że stara droga się zamknęła i zaczynam akceptować ten fakt.",
      "Idę naprzód z lekkością, ufając, że życie prowadzi mnie tam, gdzie mam dojść.",
    ],
  },

  {
    id: 12,
    nazwa: "Wizjoner Przejścia",
    rod: "Ród Ognia",
    rola: "Przełom (Impuls)",
    temat: "Moje oczy nie służą do potwierdzania tego, co już jest, ale do przywoływania tego, co ma nadejść",
    paletaIdx: 2,
    slowo_mocy: "Horyzont",
    legenda: `Dawno temu, gdy na mapach Mandali widniały jeszcze białe plamy, żył człowiek, który posiadał oczy o barwie świtu. Kiedy inni patrzyli na gęstą mgłę, on widział w niej zarysy wież przyszłych miast. Kiedy inni płakali nad spaloną ziemią, on widział już młode pędy, które przebiją się przez popiół. Jednak jego dar był także jego ciężarem. Przez lata próbowano go uciszyć, nazywając go marzycielem lub szaleńcem, który nie stąpa twardo po ziemi. Wizjoner Przejścia, chcąc dopasować się do świata, zaczął mrużyć oczy, udając, że widzi tylko to, co inni — szarość, brak szans i zamknięte drzwi.

W codzienności Wizjoner Przejścia to ten moment, w którym po wielkim kryzysie, gdy dym jeszcze opada, w Twojej głowie pojawia się pierwszy, nieśmiały obraz nowej drogi. To energia, która pozwala Ci dostrzec potencjał tam, gdzie inni widzą tylko ruinę. To ten przebłysk intuicji, który mówi: skoro stare życie spłonęło, to znaczy, że teraz mogę zbudować cokolwiek zechcę. Jednak uwikłaniem tej postaci jest lęk przed wyśmianiem — Wizjoner często trzyma swoje wizje w tajemnicy, bojąc się, że są zbyt piękne, by mogły być prawdziwe.

Pewnego wieczoru, gdy Wizjoner siedział na krawędzi spalonego lasu, kreśląc palcem na piasku kształty nowego domu, na szlaku pojawił się Nawigator Własnego Szlaku. Nawigator nie patrzył na piasek, lecz na gwiazdy, a w dłoni trzymał stary, mosiężny kompas.

— Dlaczego Twoje wizje zostają w pyle, zamiast prowadzić Cię przez rzekę? — zapytał Nawigator, siadając obok.
— Boję się, że to tylko złudzenie — szepnął Wizjoner. — Widzę most tam, gdzie inni widzą przepaść. Widzę słońce, gdy wciąż trwa noc. Czy to nie jest szaleństwo?

Nawigator uśmiechnął się, a jego kompas zawirował szaleńczo.

— Szaleństwem jest wierzyć, że świat kończy się na tym, co potrafisz dotknąć dłonią. Twoje oczy nie służą do potwierdzania tego, co już jest, ale do przywoływania tego, co ma nadejść. Ja mam kompas, ale bez Twojej wizji nie wiem, na którą gwiazdę go ustawić. Przestań mrużyć oczy. Patrz śmiało i zacznij iść w stronę tego, co widzisz, a mgła sama rozstąpi się przed Twoim spojrzeniem.

Wizjoner Przejścia pierwszy raz od lat w pełni otworzył oczy. Zrozumiał, że jego dar nie jest pomyłką, lecz przewodnikiem. Przestał pytać innych o drogę, bo zrozumiał, że on sam jest tym, który ją wyznacza.`,

    jak_objawia_sie: [
      "Ucieka w fantazje i marzenia, by nie mierzyć się z rzeczywistością.",
      "Czuje się niezrozumiany i wyobcowany — jego sposób widzenia świata często wyprzedza to, co otoczenie jest gotowe przyjąć.",
      "Boi się podjąć realne działanie, woląc pielęgnować wizję, która nigdy nie zostanie poddana próbie.",
      "Czuje paraliżujący lęk przed oceną i wyśmianiem swoich nierealnych pomysłów.",
      "Jego wizje zostają w pyle — piękne, ale nigdy nieprzekształcone w kroki.",
    ],
    cien: `Człowiek w cieniu tej energii ucieka w fantazje, by nie mierzyć się z rzeczywistością. Czuje się niezrozumiany i zamknięty w roli nieodkrytego geniusza. Boi się podjąć realne działanie — woli pielęgnować wizję, która nigdy nie zostanie poddana próbie. Jego dar, zamiast prowadzić go naprzód, staje się schronieniem przed życiem, które wymaga odwagi.`,
    bramy: {
      jasnosc: "Gdybyś na moment zapomniał o tym, co możliwe i rozsądne — jaką odważną wizję swojego życia zobaczyłbyś w pierwszej minucie po przebudzeniu?",
      odwaga: "Co konkretnie powstrzymuje Cię przed zrobieniem pierwszego, małego kroku w stronę tej wizji — i czy ta przeszkoda jest prawdziwa, czy tylko wyobrażona?",
      zrozumienie: "Czego tak naprawdę boisz się bardziej: że Twoja wizja jest złudzeniem, czy że jest prawdziwa — i będziesz musiał za nią odpowiedzieć?",
    },
    to_zostawiam: [
      "Potrzebę posiadania dowodów, zanim zdecyduję się na krok",
      "Lęk przed byciem uznanym za szaleńca lub naiwniaka",
      "Ukrywanie swoich marzeń przed światem w obawie przed krytyką",
    ],
    zabieram: [
      "Dar jasnowidzenia możliwości tam, gdzie inni widzą przeszkody",
      "Odwagę do ufania własnej intuicji ponad opinię tłumu",
      "Zdolność do inspirowania innych nowymi, świeżymi rozwiązaniami",
    ],
    skala: [
      "Mam wizje, ale uważam je za mrzonki i nic z nimi nie robię.",
      "Zaczynam ufać swoim przebłyskom i nieśmiało o nich opowiadam.",
      "Moja wizja staje się moim kompasem — idę tam, gdzie prowadzi mnie światło jutra.",
    ],
  },

  // ── RÓD TOŻSAMOŚCI ─────────────────────────────────────────
  {
    id: 13,
    nazwa: "Władca Korzeni",
    rod: "Ród Tożsamości",
    rola: "Siła zakorzeniona w tym, skąd pochodzi",
    temat: "Wiem, z czego wyrosłem — i wybieram, co z tego niosę",
    paletaIdx: 5,
    slowo_mocy: "Korzeń",
    legenda: `Były drzewa, które rosły na skałach. Nie miały głębokiej ziemi ani bogatej próchnicy. Miały tylko szczeliny — i własną wolę, żeby trwać.

Władca Korzeni był jednym z nich.

Dorastał w miejscu, które nie zawsze było łatwe. Rodzina — z całą swoją historią, swoimi ranami, swoimi darami — była jego glebą. Nie zawsze żyzną. Nie zawsze łagodną. Ale jedyną, jaką miał. I z tej gleby wyrosło wszystko, czym się stał.

Przez lata nie wiedział, co z tą historią zrobić. Były w niej rzeczy piękne — opowieści dziadka przy stole, zapach domu po deszczu, poczucie, że należy się do czegoś większego niż siebie. Ale były też rzeczy ciężkie — milczenia, których nikt nie wyjaśniał, wzorce, których nikt nie kwestionował, bóle przekazywane z pokolenia na pokolenie jak familijny portret.

Władca Korzeni przez lata nosił to wszystko bez rozróżnienia. Brał i piękne, i trudne jako swoje — bo nie umiał jeszcze oddzielić historii od tożsamości.

Przebudzenie przyszło przy prostym pytaniu, które zadała mu pewna kobieta pewnego wieczoru: co w Tobie jest naprawdę Twoje, a co po prostu było tam, zanim zdążyłeś wybrać?

Pytanie zatrzymało go na kilka tygodni.

Bo okazało się, że część przekonań, które uważał za siebie, to nie był on — to był ktoś z jego rodu, kto nosił to przed nim. Część lęków, które traktował jako własną naturę, miała datę i adres: dom, w którym dorastał, i słowa, których tam nauczono go słuchać.

Ale odkrył też coś innego. Że korzeń nie tylko ogranicza — korzeń karmi. Że historia, z której pochodzi, dała mu coś, czego nie można kupić ani nauczyć się z zewnątrz: konkretność. Poczucie ciągłości. Wiedzę, że jest częścią czegoś, co trwa dłużej niż jedno życie.

Władca Korzeni nauczył się odróżniać dwa pytania: skąd pochodzę? i kim jestem? Pierwsze jest faktem — drugie jest wyborem.

Można wiedzieć, z czego się wyrosło — i nadal decydować, w którą stronę rosnąć.`,

    jak_objawia_sie: [
      "Masz silne poczucie związku z miejscem, rodziną lub tradycją — i to zakorzenienie bywa zarówno źródłem siły, jak i poczucia uwięzienia.",
      "Trudno Ci odróżnić, które przekonania są naprawdę Twoje, a które przejąłeś nieświadomie od rodziny lub środowiska.",
      "Czujesz się odpowiedzialny za kontynuowanie pewnej historii — rodowej, kulturowej, zawodowej — nawet jeśli nie jest Twoja.",
      "Kiedy próbujesz żyć inaczej niż Twoje korzenie, pojawia się poczucie zdrady lub wykorzenienia.",
      "Twoja siła i stabilność biorą się z poczucia ciągłości — wiesz, skąd jesteś, i daje Ci to grunt pod nogami.",
    ],
    cien: `Cień Władcy Korzeni to utożsamienie historii z przeznaczeniem. Jeśli to, skąd pochodzę, staje się tym, kim jestem — nie ma miejsca na wybór, zmianę ani wzrost. Korzeń, który miał żywić, zaczyna krępować. Głębszym cieniem jest lojalność wobec cudzego bólu: pozostawanie w trudnym wzorcu po to, żeby nie porzucać tych, którzy w nim trwają. Najgłębszym cieniem jest przekonanie, że odejście od korzeni jest zdradą — a nie naturalnym gestem każdego drzewa, które chce rosnąć.`,
    bramy: {
      jasnosc: "Co w Twoim sposobie życia — w reakcjach, wyborach, przekonaniach — pochodzi z Twoich korzeni, a nie z Twojego wyboru?",
      odwaga: "Co chciałbyś zbudować lub zmienić, ale powstrzymuje Cię poczucie, że byłoby to odejście od tego, skąd pochodzisz?",
      zrozumienie: "Czego Twoje korzenie Ci dały — czego nigdy byś nie miał bez tej konkretnej historii — i czy to w sobie nosisz?",
    },
    to_zostawiam: [
      "Utożsamianie historii rodziny z własnym przeznaczeniem",
      "Lojalność wobec wzorców, które kiedyś służyły, a dziś ograniczają",
      "Przekonanie, że zmiana jest zdradą korzeni",
    ],
    zabieram: [
      "Siłę płynącą ze znajomości własnej historii — bez przymusu jej powtarzania",
      "Zdolność wyboru: co z korzeni wzmacniam, a co kończę w sobie",
      "Zakorzenienie jako fundament — nie jako ograniczenie",
    ],
    skala: [
      "Żyję historią korzeni, nie wiedząc, gdzie kończy się ona, a zaczyna mój wybór",
      "Widzę różnicę między tym, skąd pochodzę, a tym, kim chcę być",
      "Czerpię z korzeni świadomie — z wdzięcznością i bez przymusu powtarzania",
    ],
  },

  {
    id: 14,
    nazwa: "Architekt Tożsamości",
    rod: "Ród Tożsamości",
    rola: "Świadome budowanie tego, kim jestem",
    temat: "Tożsamość nie jest dana — jest tworzona",
    paletaIdx: 6,
    slowo_mocy: "Projekt",
    legenda: `Architekci wiedzą, że dom nie rośnie sam. Trzeba go zaplanować, wybudować, a potem — przez lata — mieszkać w nim na tyle uważnie, żeby wiedzieć, co naprawić.

Architekt Tożsamości odkrył to samo o sobie.

Przez długi czas żył z tożsamością odziedziczoną. Był tym, kim go widziano: synem takiego ojca, absolwentem takiej szkoły, pracownikiem takiej firmy, mężem, ojcem, przyjacielem. Każda z tych ról była prawdziwa — ale żadna nie była wybrana. Przychodziły jedna po drugiej, jak pokoje do gotowego mieszkania. Wchodził do kolejnego i mówił: to ja.

I pewnego dnia zorientował się, że nie zna rozkładu własnego domu.

Nie był nieszczęśliwy. To jest ważne. Nieszczęście byłoby łatwiejsze — miałoby jasną przyczynę. On był po prostu nieobecny. Chodził przez własne życie jak przez korytarz — sprawnie, we właściwym kierunku, na czas — ale bez poczucia, że to jest jego przestrzeń.

Przebudzenie Architekta Tożsamości nie przyszło z zewnątrz. Przyszło z pytania, które postawił sam sobie pewnego wieczoru przy herbacie, gdy dzieci już spały: gdybyś mógł zbudować siebie od nowa — nie z tego, co masz, ale z tego, co naprawdę chcesz mieć — jak wyglądałby ten projekt?

Pytanie było naiwne. I właśnie dlatego rozbrajające.

Bo za naiwnością tego pytania kryła się praca, której nigdy nie wykonał: praca świadomego wyboru. Praca decydowania, co jest jego wartością, a co tylko przyzwyczajeniem. Co jest jego głosem, a co echem cudzego oczekiwania.

Architekt Tożsamości nie porzucił swojego życia. Nie uciekł, nie zaczął od zera. Zrobił coś trudniejszego — został tam, gdzie był, i zaczął przebudowywać od środka.

Ściana po ścianie. Przekonanie po przekonaniu. Rola po roli.

Nie wszystko się zmieniło. Wiele zostało — bo okazało się, że jest naprawdę jego. Ale to, co zostało, miało teraz inną wagę. Było wybrane, nie tylko odziedziczone. Noszone świadomie, nie tylko z przyzwyczajenia.

Architekt Tożsamości nie szuka idealnego projektu. Szuka projektu prawdziwego.`,

    jak_objawia_sie: [
      "Masz poczucie, że Twoja tożsamość jest zlepkiem ról i oczekiwań innych — i że gdzieś pod tym jest coś, do czego nie masz pełnego dostępu.",
      "Trudno Ci odpowiedzieć na pytanie, czego naprawdę chcesz — nie jako pracownik, rodzic, partner, ale jako Ty.",
      "Wchodzisz w kolejne etapy życia, nie zatrzymując się, żeby wybrać — po prostu robisz to, co wydaje się następne.",
      "Masz wrażenie, że Twoje wartości i przekonania są pożyczone, a nie wybrane — i nie wiesz do końca, co naprawdę uważasz.",
      "Kiedy ktoś pyta, kim jesteś poza swoimi rolami, czujesz dezorientację albo pustkę.",
    ],
    cien: `Cień Architekta Tożsamości to budowanie na cudzym projekcie. Kiedy nie wiemy, czego chcemy, przejmujemy czyiś plan — rodziny, kultury, grupy rówieśniczej — i realizujemy go jako własny. To wygodne, bo zwalnia z odpowiedzialności za wybór. Głębszym cieniem jest lęk przed odkryciem, że własna tożsamość jest inna niż ta, którą pokazujemy światu — i że korekta tej różnicy będzie bolesna lub kosztowna. Najgłębszym cieniem jest unikanie pytania: kto jestem naprawdę? — bo odpowiedź mogłaby wymagać zmiany.`,
    bramy: {
      jasnosc: "Które z Twoich przekonań o sobie są naprawdę Twoje — a które zostały Ci powiedziane tak wiele razy, że przestałeś je kwestionować?",
      odwaga: "Gdybyś miał zbudować siebie od nowa — tylko z tego, co naprawdę chcesz mieć — co byś zostawił, a co zostawił za sobą?",
      zrozumienie: "Kiedy ostatni raz czułeś, że działasz jako naprawdę Ty — nie jako rola, nie jako czyjaś oczekiwana wersja siebie?",
    },
    to_zostawiam: [
      "Tożsamość złożoną wyłącznie z cudzych oczekiwań i odziedziczonych ról",
      "Unikanie pytania 'kim jestem?' bo odpowiedź mogłaby coś kosztować",
      "Życie według cudzego projektu traktowane jako własny wybór",
    ],
    zabieram: [
      "Odwagę stawiania sobie pytania: czego naprawdę chcę, poza wszystkimi rolami?",
      "Świadomość, że tożsamość można budować świadomie — w każdym wieku, w każdym miejscu",
      "Prawo do przebudowy — bez porzucania wszystkiego, co już stoi",
    ],
    skala: [
      "Jestem zlepkiem ról i oczekiwań — nie wiem, gdzie jest moje własne centrum",
      "Zaczynam odróżniać, co jest naprawdę moje, od tego, co tylko przejąłem",
      "Buduję tożsamość świadomie — z wyboru, nie z przyzwyczajenia",
    ],
  },

  {
    id: 15,
    nazwa: "Pani Własnego Imienia",
    rod: "Ród Tożsamości",
    rola: "Prawo do nazywania siebie własnym głosem",
    temat: "Sama decyduję, jak mam na imię",
    paletaIdx: 1,
    slowo_mocy: "Imię",
    legenda: `Imię to nie tylko słowo. To pierwsza decyzja, jaką ktoś podjął w Twoim imieniu.

Pani Własnego Imienia dorastała w domu, gdzie miała wiele imion. Żadne z nich nie było złe — ale żadne nie było jej. Były to imiona nadane przez innych: córka, grzeczna, zdolna, zbyt wrażliwa, za bardzo przejmuje się, za mało walczy, taka jak ciotka, nie taka jak matka, powinna, nie powinna.

Nosiła je wszystkie bez protestu. Bo tak się robi — bierzesz imię, które ci dają, i z nim żyjesz. Uczysz się w nim chodzić jak w za dużych butach, które kiedyś może będą pasować.

Ale imiona, które nie są nasze, bolą w miejscach, których nie widać.

Przebudzenie Pani Własnego Imienia nie było dramatyczne. Nie było jednej chwili, jednego zdarzenia, jednego objawienia. Było długim, cichym procesem słyszenia siebie — tego, co myślała, kiedy nikt nie pytał. Tego, czego chciała, kiedy nie musiała nikogo zadowalać. Tego, co czuła, zanim zdążyła to ocenzurować.

I z tych fragmentów — powoli, przez lata — zaczęło wyłaniać się imię. Jej imię. Nie słowo — ale sposób bycia. Nie etykieta — ale punkt, z którego patrzyła na świat.

Najtrudniejsze było nie to, żeby to imię znaleźć. Najtrudniejsze było śmieć go użyć.

Bo imię, które sama sobie nadajesz, nie ma poparcia cudzego autorytetu. Nie pochodzi od rodziny, od tytułu, od roli. Pochodzi od ciebie — i to jest jednocześnie jego siła i jego kruchość. Można je zakwestionować. Można powiedzieć: skąd wiesz, że to prawda?

Pani Własnego Imienia nauczyła się odpowiadać na to pytanie jednym zdaniem: bo tak o sobie myślę i tak o sobie mówię — i nie potrzebuję do tego cudzego pozwolenia.

To nie jest arrogancja. To jest suwerenność.

Nazywanie siebie własnym głosem jest aktem odwagi, który nie wymaga widzów. Wystarczy jeden moment — jeden — w którym myślisz o sobie i słyszysz własne słowa, nie cudze. I to wystarczy, żeby zacząć.`,

    jak_objawia_sie: [
      "Opisujesz siebie słowami, które ktoś inny kiedyś o Tobie powiedział — i nie wiesz, czy naprawdę się z nimi zgadzasz.",
      "Trudno Ci mówić o sobie wprost i z przekonaniem — jakby pewność co do siebie wymagała cudzego potwierdzenia.",
      "Czujesz dyskomfort, kiedy ktoś definiuje Cię inaczej niż Ty sam, ale nie wiesz, jak zareagować ani co odpowiedzieć.",
      "Twój obraz siebie zmienia się zależnie od tego, z kim rozmawiasz — jesteś inną osobą w oczach różnych ludzi i nie wiesz, która wersja jest prawdziwa.",
      "Masz wrażenie, że inne osoby wiedzą o Tobie coś, czego Ty jeszcze nie wiesz — i dlatego im ufasz bardziej niż sobie.",
    ],
    cien: `Cień Pani Własnego Imienia to życie w cudzym słowniku. Kiedy przez lata opisujemy siebie językiem zapożyczonym od innych — rodziców, partnerów, terapeutów, kultur — tracimy dostęp do własnego głosu. Paradoks polega na tym, że szukamy potwierdzenia tożsamości u innych właśnie dlatego, że sami sobie jej nie przyznaliśmy. Głębszym cieniem jest lęk przed własną definicją — bo jeśli sama siebie nazwę, będę za to odpowiedzialna. Najgłębszym cieniem jest milczenie: nienadanie sobie imienia wcale — bo żadne nie wydaje się wystarczająco prawdziwe.`,
    bramy: {
      jasnosc: "Jakimi słowami opisujesz siebie — i skąd te słowa pochodzą: od Ciebie, czy od kogoś, kto kiedyś o Tobie mówił?",
      odwaga: "Gdybyś miała opisać siebie tylko własnym głosem — bez cudzych opinii, etykiet i historii — jakie trzy słowa byś wybrała?",
      zrozumienie: "Czyje imię dla Ciebie nosisz — i co by się zmieniło, gdybyś zaczęła używać własnego?",
    },
    to_zostawiam: [
      "Opisywanie siebie słowami innych jako substytut własnego głosu",
      "Szukanie w cudzych opiniach potwierdzenia tego, kim jestem",
      "Lęk przed własną definicją siebie, bo wymagałaby odpowiedzialności",
    ],
    zabieram: [
      "Prawo do nazywania siebie własnym głosem — bez cudzego pozwolenia",
      "Odwagę trzymania się swojej definicji siebie, gdy ktoś ją kwestionuje",
      "Świadomość, że własne imię buduje się powoli — ze słuchania siebie, nie innych",
    ],
    skala: [
      "Opisuję siebie cudzymi słowami i nie wiem, co naprawdę o sobie myślę",
      "Zaczynam słyszeć własny głos — i rozróżniać go od cudzych definicji",
      "Nazywam siebie z przekonaniem — i nie potrzebuję do tego potwierdzenia z zewnątrz",
    ],
  },

  {
    id: 16,
    nazwa: "Budowniczy Fundamentu",
    rod: "Ród Tożsamości",
    rola: "Wartości jako podstawa trwałej tożsamości",
    temat: "Wiem, na czym stoję — i to mnie utrzymuje",
    paletaIdx: 5,
    slowo_mocy: "Fundament",
    legenda: `Budynek bez fundamentu można postawić szybko. Będzie wyglądał solidnie przez jakiś czas. Ale przy pierwszym silniejszym wstrząsie — pęka.

Budowniczy Fundamentu wiedział to od zawsze. Wiedział to intelektualnie. Problem polegał na tym, że przez lata budował siebie bez fundamentu — i długo nie zauważał, bo wstrząsów jeszcze nie było.

Był skuteczny, pracowity, zdolny do poświęceń. Osiągał cele. Dostosowywał się. Uczył się, czego wymagała sytuacja, i dostarczał tego sprawnie. Był człowiekiem okoliczności — elastycznym, pragmatycznym, zawsze gotowym.

I dopiero gdy życie zadrżało — utrata pracy, rozpad związku, choroba kogoś bliskiego — zorientował się, że nie ma gdzie stać.

Nie w sensie dosłownym. Miał dom, rodzinę, pieniądze w banku. Ale wewnętrznie — nie wiedział, co jest jego fundamentem. Co jest pewne. Co jest stałe. Co trwa, gdy wszystko się zmienia.

To pytanie — czego się nie wyrzeknę, niezależnie od okoliczności? — okazało się najtrudniejszym, jakie kiedykolwiek sobie postawił.

Bo odpowiedź na nie wymaga czegoś więcej niż inteligencji. Wymaga wybrania. Wymaga zdecydowania, co jest ważniejsze niż sukces, wygoda i akceptacja innych.

Budowniczy Fundamentu spędził długie miesiące na tym pytaniu. I odkrył, że ma wartości — ale były nieuświadomione, nigdy nazwane, nigdy sprawdzone pod ciśnieniem. Były jak fundamenty, które ktoś zaplanował, ale nigdy nie zalał betonem.

Praca, którą wykonał, była powolna i niewidoczna. Nikt jej nie widział z zewnątrz. Nie dostał za nią nagrody ani pochwały.

Ale pewnego dnia, gdy życie zadrżało po raz kolejny, zorientował się, że stoi.

Nie dlatego, że nic go nie boli. Ale dlatego, że wie, na czym stoi. I to — wbrew wszystkiemu — wystarczy.`,

    jak_objawia_sie: [
      "W trudnych momentach nie wiesz, na czym się oprzeć — tracisz poczucie, czego naprawdę chcesz i co jest dla Ciebie ważne.",
      "Łatwo zmieniasz zdanie lub postawę pod wpływem cudzych argumentów, presji lub potrzeby bycia akceptowanym.",
      "Twoje decyzje są bardziej reaktywne niż wartościowe — odpowiadają na sytuację, nie na Twoje głębsze przekonania.",
      "Kiedy ktoś pyta, co jest dla Ciebie najważniejsze w życiu, masz trudność z odpowiedzią — albo odpowiedź zmienia się zależnie od kontekstu.",
      "Po okresach intensywnych zmian czujesz się rozmyty, jakby brakowało Ci stałego centrum odniesienia.",
    ],
    cien: `Cień Budowniczego Fundamentu to elastyczność jako ucieczka od wyboru. Kiedy nie wiem, na czym stoję, mogę dostosowywać się do wszystkiego — i to wygląda jak siła, ale jest formą unikania: jeśli nie jestem za niczym, nie mogę się mylić ani stracić. Głębszym cieniem jest strach przed zobowiązaniem — bo wartości wymagają konsekwencji, a konsekwencja ogranicza wybory. Najgłębszym cieniem jest budowanie życia na cudzych fundamentach i życie cudzym poczuciem, czym jest ważne — bo własne jest zbyt niewyraźne lub zbyt kosztowne, żeby za nim stać.`,
    bramy: {
      jasnosc: "Jakie trzy wartości są dla Ciebie na tyle ważne, że nie wyrzekłbyś się ich nawet pod silną presją otoczenia?",
      odwaga: "Kiedy ostatnio podjąłeś decyzję wbrew oczekiwaniom innych, bo była zgodna z tym, w co wierzysz — i jak się z tym czułeś?",
      zrozumienie: "Skąd pochodzi Twoje poczucie, co jest ważne w życiu — z własnego doświadczenia i refleksji, czy z cudzych definicji sukcesu i wartości?",
    },
    to_zostawiam: [
      "Elastyczność jako substytut własnego punktu oparcia",
      "Decyzje reaktywne zamiast zakorzenione w wartościach",
      "Życie na cudzych fundamentach traktowane jako własne centrum",
    ],
    zabieram: [
      "Świadomość własnych wartości jako stałego punktu odniesienia",
      "Odwagę stania za tym, co ważne — nawet gdy jest kosztowne",
      "Fundament, który trzyma nie dlatego, że nic się nie zmienia, ale dlatego, że wiem, na czym stoję",
    ],
    skala: [
      "Nie wiem, na czym stoję — moje centrum przesuwa się z każdą zmianą okoliczności",
      "Zaczynam nazywać swoje wartości i sprawdzam, które są naprawdę moje",
      "Stoję na własnym fundamencie — i to trwa, nawet gdy wszystko wokół się zmienia",
    ],
  },

  {
    id: 17,
    nazwa: "Rzemieślnik Własnej Drogi",
    rod: "Ród Tożsamości",
    rola: "Tożsamość budowana przez działanie i wybór",
    temat: "Jestem tym, co robię — i co świadomie wybieram robić",
    paletaIdx: 7,
    slowo_mocy: "Warsztat",
    legenda: `Rzemieślnicy nie rozmawiają o swoim warsztacie. Pracują w nim.

Rzemieślnik Własnej Drogi zrozumiał to późno — bo przez długi czas szukał tożsamości w teorii, nie w praktyce. Czytał, analizował, rozmawiał. Szukał odpowiedzi na pytanie, kim jest, w książkach, testach osobowości, rozmowach z terapeutą, opiniach przyjaciół.

I każda z tych odpowiedzi była częściowo prawdziwa. Ale żadna nie była wystarczająca.

Bo pytanie "kim jestem?" okazało się błędnie postawionym pytaniem.

Prawdziwe pytanie brzmiało: co robię? Jak żyję? Co wybieram, gdy nikt nie patrzy? Co robię z tym, co mi dano?

Rzemieślnik Własnej Drogi odkrył, że tożsamość nie jest stanem — jest praktyką. Nie jest odpowiedzią, którą można raz znaleźć i zapamiętać. Jest sumą wyborów, które podejmujemy każdego dnia, w małych i dużych sprawach. Jest tym, co zostaje, kiedy wszystkie teorie milkną i trzeba po prostu zdecydować.

Jego warsztat był skromny. Nie szukał epifanii ani wielkich momentów. Szukał czegoś innego: spójności. Chciał, żeby to, co myśli, było zbieżne z tym, co mówi. I żeby to, co mówi, było zbieżne z tym, co robi.

To brzmi prosto. Okazało się najtrudniejszą pracą jego życia.

Bo między tym, co myślimy o sobie, a tym, co naprawdę robimy, jest szczelina. I w tej szczelinie mieszka dysonans — cichy, ale trwały. Poczucie, że jestem kimś innym niż to, jak żyję.

Rzemieślnik Własnej Drogi nie zamknął tej szczeliny jednym wielkim aktem. Zamykał ją codziennie — małymi decyzjami. Małymi momentami wyboru zgodnego z wartościami. Małymi krokami w stronę spójności.

I z tych kroków — powoli, nielinearnie, z błędami i powrotami — wyłoniła się tożsamość, którą naprawdę mógł nazwać swoją.

Nie dlatego, że była doskonała. Ale dlatego, że była jego.`,

    jak_objawia_sie: [
      "Czujesz rozbieżność między tym, co o sobie myślisz lub mówisz, a tym, jak naprawdę żyjesz — i ten dysonans Cię niepokoi.",
      "Szukasz tożsamości w teoriach, opisach i opiniach innych — zamiast w tym, co faktycznie robisz i wybierasz.",
      "Trudno Ci utrzymać spójność między wartościami a codziennymi decyzjami — zwłaszcza pod presją.",
      "Masz poczucie, że wiesz, kim chcesz być, ale nie wiesz, jak się tym stać w praktyce, w zwykłym dniu.",
      "Traktujesz tożsamość jako coś, co się ma lub nie ma — a nie jako coś, co się buduje codzienną praktyką.",
    ],
    cien: `Cień Rzemieślnika Własnej Drogi to perfekcjonizm tożsamościowy — oczekiwanie, że zanim zacznę żyć prawdziwie, muszę najpierw w pełni zrozumieć, kim jestem. To pułapka: czekanie na gotowość, która nie nadejdzie, bo tożsamość buduje się w działaniu, nie przed nim. Głębszym cieniem jest używanie samopoznania jako formy ucieczki od życia — tyle analizy, że nie zostaje miejsca na wybory. Najgłębszym cieniem jest rozbieżność między tym, co deklarujemy, a tym, jak żyjemy — i akceptowanie tej rozbieżności jako nieuniknionej.`,
    bramy: {
      jasnosc: "Gdzie jest największa szczelina między tym, co o sobie mówisz lub myślisz, a tym, jak naprawdę żyjesz każdego dnia?",
      odwaga: "Jaką jedną konkretną zmianę w swoim codziennym zachowaniu mógłbyś zrobić dziś, żeby być bliżej tego, kim chcesz być?",
      zrozumienie: "Czego dowiedziałeś się o sobie z własnych działań i wyborów — czego żadna teoria ani cudza opinia by Ci nie powiedziała?",
    },
    to_zostawiam: [
      "Szukanie tożsamości w teoriach zamiast w codziennej praktyce życia",
      "Akceptowanie rozbieżności między wartościami a codziennymi wyborami",
      "Czekanie na gotowość zanim zacznę żyć spójnie",
    ],
    zabieram: [
      "Świadomość, że tożsamość buduje się w działaniu — każdego dnia, w małych wyborach",
      "Praktykę spójności: mówię to, co myślę, i robię to, co mówię",
      "Cierpliwość wobec siebie w pracy nad własną drogą — bez oczekiwania doskonałości",
    ],
    skala: [
      "Wiem, kim chcę być, ale żyję inaczej — i nie wiem, jak tę lukę zamknąć",
      "Zaczynam widzieć, gdzie moje wybory są spójne z wartościami, a gdzie nie",
      "Buduję tożsamość w codziennej praktyce — krok po kroku, z uwagą i bez perfekcjonizmu",
    ],
  },

  {
    id: 18,
    nazwa: "Mistrz Obecności",
    rod: "Ród Tożsamości",
    rola: "Tożsamość zakorzeniona w teraźniejszości",
    temat: "Jestem tu — i to w zupełności wystarczy",
    paletaIdx: 0,
    slowo_mocy: "Teraz",
    legenda: `Są ludzie, którzy żyją trzy kroki przed sobą. I są tacy, którzy żyją trzy kroki za sobą. I wszyscy oni spotykają się w tym samym miejscu: nieobecni w chwili, w której akurat są.

Mistrz Obecności przez długi czas był jednym z nich.

Był człowiekiem inteligentnym i refleksyjnym — co, jak się okazuje, jest zarówno darem, jak i pułapką. Bo inteligencja pozwala analizować przeszłość i planować przyszłość z precyzją, której zwykły umysł nie osiągnie. Ale ta sama inteligencja może zamienić teraźniejszość w poczekalnię.

Mistrz Obecności żył w poczekalni.

Czekał na właściwy moment. Czekał, aż skończy projekt. Czekał, aż dzieci podrosną. Czekał, aż będzie lepiej. Czekał, aż wszystko ułoży się tak, jak powinno — i dopiero wtedy, w tej właściwej przyszłości, zacznie naprawdę żyć.

Jednocześnie regularnie wracał myślami do przeszłości. Do błędów, które popełnił. Do rozmów, które powinien przeprowadzić inaczej. Do dróg, których nie wybrał. Nosił przeszłość jak album ze zdjęciami, który otwierał zbyt często.

I między tymi dwiema przestrzeniami — przeszłością i przyszłością — umykało mu teraz.

Przebudzenie przyszło w zupełnie zwykłej chwili. Siedział z córką na podłodze i ona coś do niego mówiła — i on nagle zdał sobie sprawę, że jej nie słyszy. Że jest tu ciałem, ale nie duchem. Że patrzy na nią i myśli o czymś zupełnie innym.

I poczuł coś, czego nie umiał opisać. Coś jak stratę — choć nic się jeszcze nie stało.

Mistrz Obecności zaczął pracę od małego pytania, które zadawał sobie kilka razy dziennie: gdzie teraz jestem? Nie fizycznie — ale uwagą, myślami, sercem.

Odkrył, że obecność to nie technika. To decyzja. Decyzja, żeby być tam, gdzie się jest — w pełni, nie podzielnie. Żeby dać temu, co jest teraz, tyle samo uwagi, ile planowaniu tego, co będzie.

I odkrył też coś, czego się nie spodziewał: że kiedy jest naprawdę obecny, wie lepiej, kim jest. Że tożsamość nie mieszka w przyszłości ani w przeszłości. Mieszka tu. W tym konkretnym momencie. W tym, jak oddycham, co czuję, co decyduję — teraz.`,

    jak_objawia_sie: [
      "Często jesteś myślami gdzie indziej — planujesz, martwisz się lub rozpamiętasz — nawet gdy zewnętrznie uczestniczysz w rozmowie lub sytuacji.",
      "Masz wrażenie, że Twoje prawdziwe życie zacznie się wtedy, gdy coś się wydarzy lub zakończy — jakbyś czekał na właściwy moment.",
      "Trudno Ci cieszyć się tym, co jest teraz, bo myśl o tym, co mogło być lub co może się nie udać, jest głośniejsza niż teraźniejszość.",
      "Relacje z bliskimi cierpią na Twoją nieobecność — jesteś z nimi fizycznie, ale nie naprawdę.",
      "Po intensywnych dniach masz poczucie, że czas przelecial, a Ty byłeś gdzie indziej — nie wiesz, co naprawdę przeżyłeś.",
    ],
    cien: `Cień Mistrza Obecności to ucieczka w czas. Przeszłość i przyszłość są bezpieczniejsze niż teraźniejszość — bo można je kontrolować myślą, można je korygować, planować, analizować. Teraźniejszość jest nieuchwytna i wymagająca: wymaga pełnego kontaktu z tym, co jest — a to, co jest, bywa trudne, nieuporządkowane i niekontrolowalne. Głębszym cieniem jest lęk przed byciem naprawdę widzianym — w tej konkretnej, niedoskonałej chwili, bez przygotowania. Najgłębszym cieniem jest strata: życie, które minęło, a my byliśmy nieobecni.`,
    bramy: {
      jasnosc: "W których momentach swojego dnia jesteś naprawdę obecny — a w których Twoje myśli są gdzie indziej, choć ciało jest na miejscu?",
      odwaga: "Co konkretnie musiałbyś odpuścić — kontrolę, planowanie, rozpamiętywanie — żeby przez jedną godzinę być naprawdę tu?",
      zrozumienie: "Co tracisz, kiedy jesteś nieobecny — i kto lub co na tym cierpi, oprócz Ciebie?",
    },
    to_zostawiam: [
      "Życie w poczekalni na właściwy moment, który wciąż nie nadchodzi",
      "Nieobecność w teraźniejszości jako domyślny tryb funkcjonowania",
      "Rozpamiętywanie przeszłości i planowanie przyszłości kosztem tego, co jest teraz",
    ],
    zabieram: [
      "Decyzję bycia obecnym — nie jako technikę, ale jako wybór, powtarzany wielokrotnie każdego dnia",
      "Świadomość, że tożsamość mieszka w teraźniejszości, nie w planach ani wspomnieniach",
      "Odwagę pełnego kontaktu z tym, co jest — nawet gdy jest nieuporządkowane",
    ],
    skala: [
      "Żyję obok własnego życia — obecny ciałem, nieobecny resztą",
      "Zaczynam zauważać, kiedy odpływam — i wracam. Raz, i jeszcze raz.",
      "Jestem tu — i wiem, że to wystarczy. Teraźniejszość jest miejscem, w którym mieszka moje życie.",
    ],
  },


  // ── RÓD PRZEJŚCIA ──────────────────────────────────────────
  {
    id: 19,
    nazwa: "Strażnik Progu",
    rod: "Ród Przejścia",
    rola: "Próg (Granica)",
    temat: "Odwaga to nie brak lęku, ale działanie pomimo jego obecności",
    paletaIdx: 6,
    slowo_mocy: "Próg",
    legenda: `W mglistych dolinach Mandali, tam gdzie kończy się wydeptana ścieżka, a zaczyna dzika puszcza, stoi postać o nieruchomym spojrzeniu. Strażnik Progu nie urodził się surowy — jako dziecko był tym, który zawsze zatrzymywał się przed progiem domu, zastanawiając się, czy świat na zewnątrz jest bezpieczny. Obserwował ptaki, zazdroszcząc im lotu, ale jednocześnie kurczowo trzymał się klamki. Nauczono go, że każda zmiana niesie ryzyko, a nieznane to miejsce, gdzie czają się błędy, których nie da się naprawić. Z czasem sam stał się uosobieniem tego oporu. Stał na granicy swoich marzeń, blokując sobie drogę nie mieczem, lecz tysiącem pytań: A co, jeśli się pomylę? A co, jeśli tam nie ma nic lepszego? A co, jeśli nie jestem gotowy?

W codzienności Strażnik Progu to ten paraliżujący moment tuż przed wysłaniem wypowiedzenia, przed wyznaniem miłości lub przed przeprowadzką. To uwikłanie w wieczne analizowanie zysków i strat, które sprawia, że tkwisz w poczekalni własnego życia. Strażnik uczy nas, że lęk przed progiem to nie znak, by zawrócić, ale dowód na to, że to, co czeka po drugiej stronie, jest dla Ciebie naprawdę ważne.

Pewnego świtu, gdy Strażnik znów mierzył wzrokiem mgłę, z której nie chciał wyjść, poczuł na ramieniu ciężką dłoń Mędrca Rozdroża. Mędrzec nie pchał go do przodu, po prostu stanął obok.

— Jak długo zamierzasz pilnować drzwi, przez które i tak nikt poza Tobą nie chce przejść? — zapytał Mędrzec, patrząc w tę samą mgłę.
— Boję się, że gdy je zamknę za sobą, nie będzie już powrotu — odparł Strażnik, a jego głos drżał jak jesienny liść.

Mędrzec wyciągnął z kieszeni stary, wytarty klucz i położył go na dłoni Strażnika.

— Powrót jest zawsze możliwy, ale nigdy nie wraca się do tego samego miejsca, bo Ty nie będziesz już tym samym człowiekiem. Twoje zawahanie nie jest ochroną, jest powolnym wygaszaniem Twojego ognia. Próg nie jest po to, by go pilnować, ale po to, by go przekroczyć i sprawdzić, kim staniesz się w drodze. Nie musisz widzieć całego lasu, by zrobić pierwszy krok. Wystarczy, że uwierzysz swoim stopom bardziej niż swoim obawom.

Strażnik pierwszy raz poczuł, jak bardzo bolą go nogi od wiecznego stania w miejscu. Zrozumiał, że największym ryzykiem nie jest błąd, ale to, że jego historia skończy się na tym jednym, nieprzekroczonym progu. Wziął głęboki oddech i po raz pierwszy od lat przeniósł ciężar ciała do przodu.`,

    jak_objawia_sie: [
      "Tworzy nieskończone listy za i przeciw, byle tylko nie musieć podjąć ostatecznej decyzji.",
      "Zdarza mu się wycofać w ostatniej chwili — i potem tłumaczyć sobie, że to była słuszna decyzja, choć gdzieś w środku pozostaje niedosyt.",
      "Czuje zazdrość wobec tych, którzy idą naprzód, tłumacząc sobie, że oni po prostu mieli szczęście.",
      "Zostaje w toksycznych sytuacjach lub nudnej rutynie, bo lęk przed nieznanym jest większy niż ból obecnej sytuacji.",
      "Stoi na granicy własnych marzeń z tysiącem pytań zamiast jednym krokiem.",
    ],
    cien: `Człowiek w cieniu tej energii tworzy nieskończone listy za i przeciw, byle nie musieć decydować. Sabotuje swoje szanse, wycofując się w ostatniej chwili. Czuje zazdrość wobec tych, którzy idą naprzód, tłumacząc ich odwagę szczęściem. Zostaje w tym, co boli, bo nieznane wydaje się gorsze. Jego zawahanie nie jest roztropnością — to powolne wygaszanie własnego ognia.`,
    bramy: {
      jasnosc: "Jaka decyzja od dawna puka do Twoich drzwi — i o ile mniejsze byłoby Twoje cierpienie, gdybyś przestał ją analizować, a po prostu pozwolił jej się wydarzyć?",
      odwaga: "Co konkretnie zrobiłbyś dziś, gdybyś wiedział, że lęk przed progiem to nie znak, by zawrócić, ale dowód, że to co za nim czeka — naprawdę się dla Ciebie liczy?",
      zrozumienie: "Czego tak naprawdę strzeżesz, stojąc na tym progu — i co by się stało, gdybyś wreszcie pozwolił sobie sprawdzić, kim staniesz się po drugiej stronie?",
    },
    to_zostawiam: [
      "Potrzebę posiadania pewności, zanim wykonam jakikolwiek ruch",
      "Katastroficzne myślenie o tym, co może pójść nie tak w nowym etapie",
      "Pozwalanie, by lęk decydował o moich życiowych granicach",
    ],
    zabieram: [
      "Zdolność do zauważenia momentu zawahania i potraktowania go jako zaproszenia do wzrostu",
      "Odwagę, by porzucić pozorne bezpieczeństwo na rzecz prawdziwej przygody",
      "Zaufanie do siebie w obliczu niepewności i braku gwarancji sukcesu",
    ],
    skala: [
      "Czuję się uwięziony na progu — lęk przed zmianą kompletnie mnie paraliżuje.",
      "Widzę swoje zawahanie i zaczynam zbierać siły, by mimo wszystko zrobić krok naprzód.",
      "Przekraczam progi z ciekawością — wiem, że zmiana jest jedyną drogą do pełni.",
    ],
  },

  {
    id: 20,
    nazwa: "Mędrzec Rozdroża",
    rod: "Ród Przejścia",
    rola: "Próg (Granica)",
    temat: "Każda droga jest właściwa, o ile naprawdę nią idziesz",
    paletaIdx: 7,
    slowo_mocy: "Wybór",
    legenda: `Na samym środku Bezkresnych Pól, tam gdzie przecina się siedem szlaków, siedział niegdyś człowiek, który nie potrafił ruszyć z miejsca. Jako dziecko zawsze chciał mieć wszystko — każdą zabawkę, każdą drogę, każdą obietnicę. Wierzono w jego domu, że wybór to rezygnacja, więc on, nie chcąc z niczego rezygnować, stał się mistrzem stania w miejscu. Myślał, że dopóki nie wybierze jednej drogi, wszystkie inne wciąż pozostają dla niego otwarte. W rzeczywistości jednak czas płynął, a on obrastał mchem na samym środku skrzyżowania, patrząc, jak inni znikają za horyzontem.

W codzienności Mędrzec Rozdroża to ten moment, w którym masz przed sobą kilka opcji i każda wydaje się równie kusząca lub równie ryzykowna. To paraliż decyzyjny, który sprawia, że analizujesz w nieskończoność, zamiast doświadczać. Ten archetyp uczy, że każda droga jest właściwa, o ile naprawdę nią idziesz.

Pewnego popołudnia, gdy człowiek ten po raz tysięczny porównywał kamienie na drodze północnej z piaskiem na drodze wschodniej, obok niego przeszedł Nawigator Własnego Szlaku.

— Dlaczego mierzysz kurz, zamiast sprawdzać dokąd prowadzą te szlaki? — zapytał Nawigator.
— Boję się, że jeśli pójdę na wschód, nigdy nie dowiem się, co straciłem na zachodzie — odparł człowiek z rozpaczą.

Nawigator uśmiechnął się i wskazał na jego stopy.

— Tracisz wszystko, co jest na każdym z tych szlaków, bo siedzisz tutaj. Wybór to nie jest strata, to akt stwarzania siebie. Kiedy wybierasz jedną drogę, dajesz jej życie. Te nieobrane nie znikają — one stają się snami, które mogą Cię odwiedzić, gdy będziesz odpoczywał. Ale tylko ta jedna, którą przejdziesz własnymi stopami, stanie się Twoją prawdą. Nie szukaj najlepszej drogi. Szukaj tej, na której najbardziej chcesz poczuć swoje serce.

Człowiek podniósł się, spojrzał na słońce i bez pytania o gwarancję celu, ruszył przed siebie. Zrozumiał, że wolność to nie posiadanie wszystkich opcji, ale odwaga, by wybrać jedną i ponieść jej konsekwencje.`,

    jak_objawia_sie: [
      "Zwleka z decyzjami do ostatniej chwili, licząc, że los sam wybierze.",
      "Żyje w ciągłym żalu za tym, czego nie wybrał, nie potrafiąc cieszyć się tym, co ma.",
      "Kolekcjonuje furtki bezpieczeństwa, co sprawia, że w nic nie angażuje się w pełni.",
      "Pyta wszystkich dookoła o radę, bojąc się wziąć na siebie ciężar własnego błędu.",
      "Obrastał mchem na skrzyżowaniu, podczas gdy inni znikali za horyzontem.",
    ],
    cien: `Człowiek w cieniu tej energii zwleka z decyzjami do ostatniej chwili, licząc że los wybierze za niego. Żyje w ciągłym żalu za tym, czego nie wybrał. Kolekcjonuje furtki bezpieczeństwa, przez co w nic nie angażuje się w pełni. Pyta wszystkich o radę, by uniknąć odpowiedzialności za własny błąd. Wolność bez wyboru to tylko inny rodzaj więzienia.`,
    bramy: {
      jasnosc: "Gdybyś miał pewność, że na żadnej z dróg przed Tobą nie czeka porażka — tylko lekcja — to którą Twoje stopy wybrałyby w pierwszej sekundzie?",
      odwaga: "Co konkretnie blokuje Cię przed podjęciem tej jednej decyzji, którą odkładasz najdłużej — i co by się zmieniło, gdybyś ją podjął dziś?",
      zrozumienie: "Czego tak naprawdę boisz się stracić, wybierając jedną drogę — i czy ta strata jest prawdziwa, czy tylko opowieścią, którą sobie mówisz?",
    },
    to_zostawiam: [
      "Złudzenie, że brak decyzji chroni mnie przed stratą",
      "Porównywanie swojego życia do alternatywnych scenariuszy, które nie istnieją",
      "Lęk przed odpowiedzialnością za to, dokąd zaprowadzi mnie mój wybór",
    ],
    zabieram: [
      "Zdolność do podejmowania jasnych i szybkich wyborów w zgodzie ze sobą",
      "Szacunek dla własnego czasu i energii, których nie chcę tracić na wieczne wahanie",
      "Spokój płynący z akceptacji, że wybranie jednej rzeczy oznacza pożegnanie innych",
    ],
    skala: [
      "Czuję się uwięziony w nadmiarze opcji — stoję w miejscu, bojąc się błędu.",
      "Zaczynam rozumieć, że muszę wybrać, i powoli wykluczam to, co mi nie służy.",
      "Wybieram świadomie i z odwagą — wiem, że każda droga jest moją drogą.",
    ],
  },

  {
    id: 21,
    nazwa: "Nawigator Własnego Szlaku",
    rod: "Ród Przejścia",
    rola: "Próg (Granica)",
    temat: "Prawdziwa siła to pewne trzymanie steru nawet wtedy, gdy nie widzi się jeszcze brzegu",
    paletaIdx: 2,
    slowo_mocy: "Ster",
    legenda: `W krainie mgieł, na brzegu Oceanu Możliwości, żył człowiek, który posiadał najwspanialszy statek, lecz nigdy nie podniósł kotwicy. Jako dziecko widział, że w jego rodzinie kierunek zawsze wyznaczał wiatr — płynęło się tam, gdzie było łatwiej, gdzie prąd rzeki niósł bez wysiłku, i gdzie inni mówili, że jest bezpiecznie. Nauczono go, że walka z falami to pycha, a trzymanie steru to proszenie się o nieszczęście. Stał się więc człowiekiem dryfującym. Pozwalał, by nastroje innych, opinie świata i przypadkowe zdarzenia pchały go raz na północ, raz na południe.

W codzienności Nawigator Własnego Szlaku to ten przełomowy moment, gdy przestajesz mówić tak wyszło lub takie jest życie, a zaczynasz pytać gdzie ja chcę być? To uwikłanie w bierność i czekanie na znak od losu, który miałby zdecydować za Ciebie. Ten archetyp uczy, że prawdziwa siła nie polega na uspokojeniu morza, ale na pewnym trzymaniu steru nawet wtedy, gdy nie widzi się jeszcze brzegu.

Pewnej nocy, gdy jego statek bezwolnie uderzał o nabrzeże, na pokład wkroczył Odkrywca Horyzontu.

— Dlaczego Twoje żagle są zwinięte, skoro gwiazdy już dawno wskazały drogę? — zapytał Odkrywca.
— Boję się, że jeśli sam obiorę kierunek i statek rozbije się o skały, winny będę tylko ja — odparł Nawigator. — Lepiej pozwolić prądom decydować. Wtedy przynajmniej mam kogo winić za moją samotność.

Odkrywca podszedł do koła sterowego i położył na nim dłoń.

— Winienie prądu nie uratuje Cię przed utonięciem w cudzym życiu. Ten statek nie został zbudowany, by gnić w porcie cudzych oczekiwań. Odpowiedzialność, której się boisz, to jedyny klucz do Twojej wolności. Kiedy pierwszy raz sam skierujesz dziób w stronę burzy, odkryjesz coś niezwykłego: że morze zaczyna Ci sprzyjać, gdy widzi, że wiesz, dokąd płyniesz.

Nawigator chwycił ster — na początku niezdarnie, z lękiem w piersi — i wydał rozkaz podniesienia kotwicy. Zrozumiał, że błąd na własnej drodze jest cenniejszy niż sukces na drodze, którą wybrał dla niego ktoś inny.`,

    jak_objawia_sie: [
      "Czuje się ofiarą okoliczności, wierząc, że nie ma żadnego wpływu na to, co go spotyka.",
      "Ciągle szuka znaków i potwierdzeń, by nie musieć podjąć suwerennej decyzji.",
      "Trudno mu podejmować samodzielne decyzje — często czeka, aż ktoś bliski wybierze za niego, co potem budzi w nim mieszane uczucia.",
      "Kiedy coś nie wychodzi, łatwiej mu dostrzec zewnętrzne przyczyny niż zapytać, jaką rolę sam odegrał w tej sytuacji.",
      "Jego piękny statek stoi w porcie z opuszczonymi żaglami, podczas gdy tęskni za horyzontem.",
    ],
    cien: `Człowiek w cieniu tej energii czuje się ofiarą okoliczności. Ciągle szuka znaków, by uniknąć suwerennej decyzji. Jest niezdecydowany, pozwalając innym wybierać za niego. Obwinia świat za swoje niepowodzenia, zamykając sobie drogę do zmiany. Najpiękniejszy statek gnije w porcie cudzych oczekiwań.`,
    bramy: {
      jasnosc: "Gdybyś dzisiaj uznał, że wszystko w Twoim życiu jest wynikiem kierunku, który Ty sam wybrałeś — to w którą stronę natychmiast przekręciłbyś ster?",
      odwaga: "Co konkretnie musiałbyś zrobić, by wziąć odpowiedzialność za jeden obszar swojego życia, który dotąd oddawałeś w cudze ręce?",
      zrozumienie: "Czego boisz się bardziej: że popełnisz błąd na własnej drodze, czy że dożyjesz końca w cudzym życiu, które nigdy nie było Twoje?",
    },
    to_zostawiam: [
      "Rolę ofiary, która czeka, aż ktoś przyjdzie i ją uratuje",
      "Lęk przed popełnieniem błędu przy wybieraniu własnej ścieżki",
      "Oddawanie sterów moich emocji i decyzji w ręce innych ludzi",
    ],
    zabieram: [
      "Poczucie sprawstwa i odpowiedzialności za kierunek własnego życia",
      "Odwagę do płynięcia pod prąd, jeśli tam znajduje się moja prawda",
      "Spokój wynikający z akceptacji, że to ja jestem odpowiedzialny za swój los",
    ],
    skala: [
      "Czuję się jak rozbitek — prądy życia rzucają mną o skały, a ja nie mam na to wpływu.",
      "Zaczynam chwytać ster, choć moje ręce jeszcze drżą i często oglądam się na brzeg.",
      "Jestem Nawigatorem — pewnie prowadzę swój statek przez każdą burzę do celu.",
    ],
  },

  {
    id: 22,
    nazwa: "Herold Zgody",
    rod: "Ród Przejścia",
    rola: "Próg (Granica)",
    temat: "Wyciągnięcie dłoni nie jest kapitulacją — to akt najwyższej odwagi",
    paletaIdx: 1,
    slowo_mocy: "Pojednanie",
    legenda: `W głębokim kanionie, który dzielił dwie krainy Mandali, żył człowiek o sercu skutym lodem. Jako dziecko dorastał w domu, w którym cisza była bronią, a duma — najwyższą wartością. Nauczono go, że racja jest ważniejsza niż relacja, a przyznanie się do błędu to upadek, z którego nie ma powrotu. Nosił w sobie listę krzywd niczym świętą księgę i budował mury z niedopowiedzeń, wierząc, że jego twardość go chroni.

W codzienności Herold Zgody to ten moment, w którym masz szansę przerwać krąg oskarżeń. To uwikłanie w ciche dni, w wewnętrzne kłótnie z ludźmi, których już nie ma, i w opór przed powiedzeniem: przepraszam, nie chciałem Cię zranić. Ten archetyp uczy, że prawdziwa dojrzałość zaczyna się wtedy, gdy Twoje pragnienie pokoju staje się większe niż Twoja potrzeba posiadania racji.

Pewnego wieczoru, gdy Herold siedział nad brzegiem rwącej rzeki, poczuł obok siebie obecność Uzdrowiciela Rany.

— Dlaczego karmisz ten nurt swoim gniewem, skoro Twoje usta usychają z pragnienia bliskości? — zapytał Uzdrowiciel.
— Bo on pierwszy zawinił. Jeśli ja wykonam krok, uzna, że wygrał — odparł Herold.

Uzdrowiciel spojrzał na niego z nieskończoną mądrością.

— W królestwie serca nie ma wygranych, gdy mosty płoną. Prawdziwe zwycięstwo to nie pokonanie innego, ale pokonanie lęku przed własną miękkością. Twoja złość to tylko gruby pancerz na ranie, która chce zostać zauważona. Wyciągnięcie dłoni nie jest kapitulacją wojownika — to akt najwyższej odwagi kogoś, kto jest tak silny, że nie potrzebuje już broni.

Herold wstał i wszedł w lodowatą rzekę. Po drugiej stronie siedział przy dogasającym ognisku człowiek, który niegdyś był mu bratem. Stanął przed nim bezbronny i powiedział: przez te wszystkie lata budowałem mur z Twoich błędów, by nie widzieć własnych. Przepraszam, że wybrałem bycie sprawiedliwym zamiast bycia Twoim przyjacielem. W Kanionie Milczenia słowo przepraszam odbiło się echem, którego góry nie słyszały od wieków.`,

    jak_objawia_sie: [
      "Sięga po pośrednie sposoby wyrażania bólu — milczenie, dystans, subtelne wypomnienia — zamiast powiedzieć wprost, co czuje.",
      "Pamięta urazy bardzo długo i trudno mu puścić, bo w tej pamięci kryje się poczucie własnej wartości.",
      "Zrywa relacje przy najmniejszym konflikcie, bojąc się konfrontacji i szczerej rozmowy.",
      "Pielęgnuje w sobie rolę ofiary, która znajduje sens życia w opowiadaniu o niesprawiedliwości.",
      "Buduje mury z niedopowiedzeń, wierząc, że jego twardość go chroni.",
    ],
    cien: `Człowiek w cieniu tej energii używa pasywnej agresji, by wymusić poczucie winy. Czuje się moralnie wyższy, bo nigdy nie zapomina krzywd. Zrywa relacje przy najmniejszym konflikcie. Pielęgnuje rolę ofiary. Jego duma była klatką, a racja — najsmutniejszą formą samotności.`,
    bramy: {
      jasnosc: "Jaki konflikt w Twoim życiu trwa tylko dlatego, że boisz się stracić twarz — i jak bardzo Twoja dusza odetchnęłaby z ulgą, gdybyś odpuścił potrzebę bycia tym, który miał rację?",
      odwaga: "Czy jest ktoś, do kogo mógłbyś dziś wyciągnąć dłoń — nie dlatego, że musisz, ale dlatego, że wewnątrz tęsknisz za mostem, nie za murem?",
      zrozumienie: "Co tak naprawdę chroni Twój gniew lub milczenie — i co by się stało z Twoim wewnętrznym światem, gdybyś pozwolił sobie na miękkość?",
    },
    to_zostawiam: [
      "Nawykową potrzebę bronienia swojego ego za wszelką cenę",
      "Rozpamiętywanie dawnych urazów jako paliwa dla mojego poczucia ważności",
      "Lęk przed okazaniem bezbronności w kontakcie z drugim człowiekiem",
    ],
    zabieram: [
      "Umiejętność prowadzenia trudnych rozmów z pozycji miłości i zrozumienia",
      "Lekkość płynącą z wybaczenia sobie i innym dawnych błędów",
      "Dar bycia mediatorem w sytuacjach, które wydają się beznadziejnie podzielone",
    ],
    skala: [
      "Jestem w stanie wojny z otoczeniem lub samym sobą — nie potrafię odpuścić gniewu.",
      "Zauważam, jak moja duma mnie izoluje, i próbuję nieśmiało budować pierwsze mosty.",
      "Jestem Heroldem Zgody — wnoszę pokój wszędzie tam, gdzie stawiają moje stopy.",
    ],
  },

  {
    id: 23,
    nazwa: "Odkrywca Horyzontu",
    rod: "Ród Przejścia",
    rola: "Próg (Granica)",
    temat: "Horyzont nie jest ścianą — jest niekończącym się zaproszeniem",
    paletaIdx: 0,
    slowo_mocy: "Zaufanie",
    legenda: `W krainie, gdzie góry zawsze rzucały ten sam, przewidywalny cień, żył człowiek, który wierzył, że jego życie jest kompletne, dopóki jest bezpieczne. Jako dziecko uczył się świata poprzez zakazy: nie dotykaj, bo parzy; nie idź tam, bo zginiesz; trzymaj się płotu, on jest twoją kotwicą. Z czasem płot stał się jego najbliższym powiernikiem.

Pewnego świtu, gdy niebo miało kolor świeżo rozbitego perłowego wnętrza małży, na samej krawędzi jego posiadłości stanął Opiekun Nowego Świtu. Nie był on obcy — wydawał się kimś, kogo Odkrywca znał ze swoich najskrytszych snów.

— Twoje dłonie są splecione wokół tej żerdzi tak mocno, że krew przestała w nich krążyć — powiedział Opiekun. — Jeśli puszczę, rozpadnę się na kawałki — odparł Odkrywca, a łza wyżłobiła ścieżkę w pyle na jego policzku. — Boję się, że za tym płotem nie ma niczego, co mogłoby mnie utrzymać.

Opiekun położył swoją dłoń na dłoni Odkrywcy. W chwili, gdy ich skóra się spotkała, Odkrywca poczuł, jakby wszystkie jego lęki zamieniły się w piasek i przesypały przez palce. Gdy przekroczyli linię, która dotąd była końcem świata, mgła nie pochłonęła Odkrywcy — rozstąpiła się, ukazując kolory, dla których nie miał jeszcze nazw.

Opiekun zerwał owoc z drzewa rosnącego samotnie na skale. Odkrywca poczuł smak jednocześnie słodki jak miód, cierpki jak wspomnienie i chłodny jak górska woda. Z każdym kęsem czuł, jak jego ciało wypełnia się nową gęstością.

— Widzisz? — zapytał Opiekun. — Nie zniknąłeś. Wręcz przeciwnie, po raz pierwszy naprawdę się pojawiłeś. Chroniłeś się przed własną intensywnością. Przed tym, by nie poczuć zbyt wiele.

Odkrywca spojrzał na swoje dłonie — nie były już zaciśnięte w pięści. Były otwarte, gotowe, by przyjmować.`,

    jak_objawia_sie: [
      "Tęskni za wielką zmianą, ale czeka na idealny moment, który nigdy nie nadchodzi.",
      "Otacza się rutyną jak pancerzem, bo daje mu złudne poczucie kontroli nad życiem.",
      "Czuje niewytłumaczalny smutek na widok cudzej odwagi, podświadomie wiedząc, że sam stoi w miejscu.",
      "Tłumaczy swoją bierność dbałością o innych, podczas gdy to jego własny lęk nie pozwala mu ruszyć.",
      "Trzyma się płotów, które dawno przestały go chronić.",
    ],
    cien: `Człowiek w cieniu tej energii tęskni za zmianą, ale czeka na idealny moment, który nigdy nie nadchodzi. Otacza się rutyną jak pancerzem. Czuje smutek na widok cudzej odwagi. Tłumaczy bierność troską o innych. Trzyma się płotów, które dawno przestały go chronić, nie wiedząc, że za nimi czeka jego własna intensywność.`,
    bramy: {
      jasnosc: "Gdybyś na jeden dzień przestał być rozsądny i pozwolił swojemu sercu wybrać kierunek — w jakim miejscu byś się dzisiaj obudził i co byś tam o sobie poczuł?",
      odwaga: "Jedno konkretne działanie, jeden krok poza znany płot — co by to było, gdybyś pozwolił sobie zrobić go dziś, bez gwarancji bezpieczeństwa?",
      zrozumienie: "Czego tak naprawdę chronisz, trzymając się płotu — i co ta ochrona kosztuje Cię każdego dnia?",
    },
    to_zostawiam: [
      "Przekonanie, że muszę znać cel podróży, zanim w ogóle ruszę z miejsca",
      "Lojalność wobec lęków, które odziedziczyłem po tych, którzy bali się świata",
      "Potrzebę trzymania się płotów, które dawno przestały mnie chronić",
    ],
    zabieram: [
      "Ciekawość, która jest silniejsza niż potrzeba bezpieczeństwa",
      "Gotowość do bycia nowicjuszem w każdym nowym etapie mojego życia",
      "Zaufanie, że wszechświat podstawi mi ziemię pod stopy dokładnie tam, gdzie postawię krok",
    ],
    skala: [
      "Czuję, że mój świat jest mały i duszny, ale lęk przed wyjściem jest wciąż silniejszy.",
      "Zaczynam dostrzegać, że granice są tylko w mojej głowie, i planuję pierwszy krok poza nie.",
      "Jestem Odkrywcą — horyzont jest moim domem, a niepewność moją wolnością.",
    ],
  },

  {
    id: 24,
    nazwa: "Opiekun Nowego Świtu",
    rod: "Ród Przejścia",
    rola: "Próg (Granica)",
    temat: "Najpotężniejszą rzeczą jest odwaga, by chronić to, co w nas najdelikatniejsze",
    paletaIdx: 2,
    slowo_mocy: "Delikatność",
    legenda: `W krainie, gdzie zima trwała dziesięciolecia, żył człowiek, którego serce przypominało zamarzniętą bryłę ziemi. Jego ojciec, człowiek o dłoniach twardych jak kora dębu, powtarzał mu: w tym świecie przetrwa tylko to, co nie czuje. Bądź jak mróz, a nikt cię nie złamie. Opiekun wzrastał więc w przekonaniu, że jego jedyną wartością jest odporność. Zbudował wokół siebie twierdzę z obowiązków i pancerz z powagi.

Pewnego ranka, gdy słońce po raz pierwszy od lat zaczęło nieśmiało muskać śnieg, Opiekun zobaczył w szczelinie skalnej mały, biały kwiatek, tak wątły, że drżał pod ciężarem jednej kropli rosy. W pierwszej chwili poczuł nagły gniew. Chciał ten kwiat zgnieść. Dlaczego? Bo ten widok bolał go bardziej niż mróz. Ten kwiatek przypomniał mu o nim samym — o tym małym chłopcu, którego musiał zabić w sobie, by stać się silnym.

Wtedy, w ciszy między uniesionym butem a kruchym płatkiem, poczuł na sercu dotyk Kronikarza Przebudzenia.

— Nie nienawidzisz tego kwiatu — szepnął Kronikarz. — Nienawidzisz tego, że on ma odwagę żyć, podczas gdy Ty tylko trwasz w swoim pancerzu.

Opiekun zamarł. Zobaczył całe swoje dzieciństwo — małego siebie, głodnego nie chleba, ale dotyku, który nie byłby karcący. Powoli, ze strachem jakby dotykał rozżarzonego węgla, opuścił nogę i ukląkł w śniegu. Wyciągnął dłonie i otoczył nimi kwiatek, nie dotykając go, tworząc barierę z ciepła własnego ciała.

W tej samej chwili poczuł, jak lód w jego wnętrzu puszcza. Poczuł smak czegoś, co pachniało jak pierwsza wiosenna ziemia.

— Rozumiem — szepnął Opiekun. — Już nie muszę być mrozem, by przetrwać. Mogę być słońcem, które pozwala rosnąć.`,

    jak_objawia_sie: [
      "Przymus natychmiastowego sukcesu, który sprawia, że każda przeszkoda wydaje się końcem świata.",
      "Wstyd z powodu własnej wrażliwości, jakby bycie poruszonym lub niepewnym było porażką.",
      "Chęć ucieczki z powrotem do starego życia, gdy pojawiają się pierwsze trudności nowego etapu.",
      "Porównywanie swojego małego pędu do cudzych wielkich drzew, co odbiera radość z własnego wzrostu.",
      "W środku jest małe dziecko, któremu nikt nigdy nie pozwolił być słabym.",
    ],
    cien: `Człowiek w cieniu tej energii wymaga od siebie natychmiastowego sukcesu. Wstydzi się własnej wrażliwości. Ucieka z powrotem do starych schematów, gdy pojawiają się trudności. Porównuje swój mały pęd do cudzych wielkich drzew. Jego pancerz z powagi był ochroną — ale też klatką, która odcinała od własnego życia.`,
    bramy: {
      jasnosc: "Gdybyś mógł spojrzeć na siebie oczami kogoś, kto kocha Cię bezwarunkowo — co ta osoba powiedziałaby o Twoim nowym początku? Czy naprawdę wymagałaby od Ciebie, byś już teraz był niezniszczalny?",
      odwaga: "Jedno małe działanie, jedna chwila troski o siebie — co mógłbyś dziś zrobić, bez wstydu i bez mierzenia się z cudzymi drzewami?",
      zrozumienie: "Skąd pochodzi Twoje przekonanie, że siła oznacza brak delikatności — i co by się zmieniło, gdybyś pozwolił sobie być czuły dla siebie tak, jak jesteś czuły dla innych?",
    },
    to_zostawiam: [
      "Potrzebę bycia ekspertem od własnego życia w każdej sekundzie",
      "Surowość i krytykę, która gasi mój wewnętrzny zapał",
      "Lęk przed tym, że moja wrażliwość czyni mnie słabym",
    ],
    zabieram: [
      "Prawo do bycia delikatnym i niepewnym w nowym etapie życia",
      "Cierpliwość wobec procesu mojego stawania się, bez pośpiechu",
      "Umiejętność chronienia moich marzeń przed surową oceną świata",
    ],
    skala: [
      "Czuję się przytłoczony nowością — karzę się za to, że jeszcze nie wszystko idzie idealnie.",
      "Zaczynam dawać sobie prawo do błędów i odpoczynku — uczę się chronić swój nowy świt.",
      "Jestem Opiekunem własnego światła — z radością i spokojem pielęgnuję każdy mały krok.",
    ],
  },

  // ── RÓD MGŁY ───────────────────────────────────────────────
  {
    id: 25,
    nazwa: "Czarodziej Rozproszenia",
    rod: "Ród Mgły",
    rola: "Rozmycie (Wycofanie)",
    temat: "Kiedy przestaję się stwarzać, zaczynam po prostu być",
    paletaIdx: 4,
    slowo_mocy: "Cisza",
    legenda: `W samym sercu Ruchomych Piasków, tam gdzie wiatr zawsze niesie echo tysiąca głosów, żył człowiek, który nigdy nie pozwalał ogniu zgasnąć, a ciszy nastać. Jako mały chłopiec Czarodziej mieszkał w domu, który przypominał kruche szkło. Mały chłopiec szybko pojął, że jedynym sposobem, by ocalić swój świat przed rozpadem, jest bycie ciągłym ruchem. Stał się żywą tarczą utkaną z hałasu i kolorowych wstążek. Z czasem udoskonalił swoją sztukę — wyrósł na mistrza iluzji, który potrafił wyczarować sto spraw naraz.

Pewnej nocy, gdy dym w jego namiocie stał się tak gęsty, że przestał widzieć własne dłonie, Czarodziej poczuł nagłe, obezwładniające zmęczenie. Jego żonglerskie kule upadły z głuchym stukotem. Pod tym całym brokatem i zgiełkiem była tylko jedna, wielka, pulsująca rana — lęk, że jeśli przestanie błyszczeć, okaże się, że w środku jest pusty i nikomu niepotrzebny.

Przez gęstą mgłę rozproszenia dostrzegł postać siedzącą przy wejściu. To był Mnich. Nie robił nic — po prostu był.

— Dlaczego karmisz swoje demony blaskiem, skoro one pragną tylko, byś pozwolił im odejść w mrok? — zapytał Mnich.
— Boję się, że w ciszy usłyszę tylko to, jak bardzo zawiodłem — wyznał Czarodziej, a z jego oczu popłynęły pierwsze, prawdziwe łzy.

Mnich położył dłoń na jego sercu. W tym momencie Czarodziej zobaczył siebie jako małego chłopca w tamtym kruchym domu. Zobaczył, jak bardzo był zmęczony tym wiecznym klaskaniem. Zrozumiał, że jego całe dorosłe życie było tylko rozpaczliwą próbą uratowania tamtej małej, domowej ciszy.

Cały dym opadł. Czarodziej poczuł na języku smak krystalicznie czystej wody — smak prawdy. Zrozumiał, że nie musi już nikogo zabawiać. Jego największym czarem jest to, że potrafi po prostu usiąść w ciszy i poczuć swój własny puls.`,

    jak_objawia_sie: [
      "Przymus ciągłego sprawdzania telefonu lub wiadomości, byle tylko nie poczuć lęku przed samotnością.",
      "Branie na siebie zbyt wielu obowiązków, co pozwala czuć się ważnym, ale odcina od własnych potrzeb.",
      "Głośny śmiech i żarty w momentach wymagających powagi — tarcza przed bezbronnością.",
      "Poczucie, że gdyby na chwilę przestał coś robić, świat o nim zapomni.",
      "Pod brokatem i zgiełkiem kryje się jedna, wielka rana — lęk przed własną pustką.",
    ],
    cien: `Człowiek w cieniu tej energii ucieka w nieustanny ruch, byle nie poczuć ciszy. Sprawdza telefon, bierze na siebie zbyt wiele obowiązków, żartuje w momentach wymagających powagi. Boi się, że bez błyszczenia okaże się pusty i niepotrzebny. Jego hałas jest tarczą przed własnym wnętrzem — które tylko czeka, aż ktoś wreszcie zapyta: jak się naprawdę czujesz?`,
    bramy: {
      jasnosc: "Gdybyś dzisiaj wyłączył wszystkie ekrany, odłożył listę zadań i usiadł w ciszy przez dziesięć minut — co byłoby pierwszą rzeczą, którą Twoje serce chciałoby Ci wyszeptać?",
      odwaga: "Jedno działanie, jeden moment ciszy bez wypełniania jej czymkolwiek — co by się stało, gdybyś dziś to wypróbował?",
      zrozumienie: "Czego tak naprawdę boisz się usłyszeć w ciszy — i co to mówi o tym, czego Twoje serce naprawdę potrzebuje?",
    },
    to_zostawiam: [
      "Nawykową ucieczkę w chaos i nadmiar bodźców",
      "Przymus zabawiania innych i odwracania uwagi od moich prawdziwych uczuć",
      "Lęk przed pustką, która w rzeczywistości jest przestrzenią na nowe",
    ],
    zabieram: [
      "Uważność, która pozwala mi odróżnić to, co istotne, od tego, co jest tylko szumem",
      "Odwagę do bycia w ciszy i konfrontacji z własnymi emocjami",
      "Spokój wynikający z poczucia, że jestem wartościowy nawet wtedy, gdy nic nie robię",
    ],
    skala: [
      "Żyję w ciągłym biegu i hałasie — boję się zatrzymać nawet na chwilę.",
      "Zauważam swoje momenty ucieczki i staram się świadomie wybierać krótkie chwile ciszy.",
      "Jestem panem swojej uwagi — potrafię zrezygnować z nadmiaru, by usłyszeć siebie.",
    ],
  },

  {
    id: 26,
    nazwa: "Wędrowiec Zagubionych Ścieżek",
    rod: "Ród Mgły",
    rola: "Rozmycie (Wycofanie)",
    temat: "Sensu nie znajduje się na końcu szlaku — stwarza się go każdym kolejnym obrotem koła",
    paletaIdx: 6,
    slowo_mocy: "Kierunek",
    legenda: `Jako dziecko był jak glina w dłoniach rzeźbiarza, który nigdy nie kończył swego dzieła. Kiedy chciał biec ku rzece, czyjaś dłoń wskazywała mu las. Gdy jego palce dotykały strun instrumentu, kładziono przed nim księgi rachunkowe. Każde jego chcę było gaszone przez cudze powinieneś, aż w końcu wewnętrzny ogień chłopca przestał płonąć. Stał się lustrem odbijającym cudze pragnienia, pustym naczyniem, które czekało, aż ktoś inny naleje do niego sensu.

Gdy dorósł i dłonie przewodników zniknęły, odkrył ze zgrozą, że jego własne nogi nie wiedzą, jak unieść ciężar jego woli. Przez lata błąkał się po Mokradłach Niezdecydowania.

Pewnej nocy, gdy mgła stała się tak gęsta, że Wędrowiec nie widział własnych kolan, wyłonił się przed nim statek z masztem sięgającym gwiazd. Przy sterze stał Nawigator Własnego Szlaku.

— Dlaczego pozwalasz, by prąd obmywał Twoje stopy, skoro masz dłonie zdolne utrzymać ster? — zapytał Nawigator.
— Nie wiem, gdzie jest ląd — odparł Wędrowiec. — Wszystkie gwiazdy zgasły, a ja nie mam mapy. Czekam, aż mgła opadnie.

Nawigator chwycił dłoń Wędrowca i siłą położył ją na lodowatym kole sterowym.

— Mgła nie opadnie dla kogoś, kto stoi w miejscu. Ona karmi się Twoim wahaniem. Myślisz, że mapa powstaje przed podróżą? Nie. Mapa rodzi się w śladzie Twojego kilu. Jeśli pchniesz ten ster choć o cal, całe niebo zacznie wirować wokół Twojej woli.

Wędrowiec pchnął koło sterowe, nie wiedząc, co tam jest. W tej samej sekundzie ogromne żagle napięły się. Wędrowiec poczuł, jak krew uderza mu do skroni. Nie widział jeszcze portu, ale po raz pierwszy w życiu czuł sens — nie w celu, do którego płynął, ale w samym oporze, jaki ster stawiał jego dłoniom.`,

    jak_objawia_sie: [
      "Poczucie, że wszystko jest bez sensu, co jest prośbą wnętrza o wybieranie tego, co kocha.",
      "Czekanie na właściwy moment lub znak od losu, by uniknąć odpowiedzialności za decyzję.",
      "Ciągłe zmienianie zdania lub wycofywanie się, zanim jakakolwiek droga stanie się realna.",
      "Tęsknota za kimś, kto weźmie za rękę i powie co robić, przy jednoczesnym lęku przed utratą wolności.",
      "Jego własne nogi nie wiedziały, jak unieść ciężar własnej woli.",
    ],
    cien: `Człowiek w cieniu tej energii czuje, że wszystko jest bez sensu. Czeka na znak od losu. Ciągle zmienia zdanie lub wycofuje się, zanim droga stanie się realna. Tęskni za przewodnikiem, ale boi się utraty wolności. Jego dusza, zmęczona spełnianiem cudzych oczekiwań, postanowiła zamilknąć — i czeka na pozwolenie, by znów mówić własnym głosem.`,
    bramy: {
      jasnosc: "Gdybyś na godzinę przestał pytać świat o to, co właściwe, i zapytał swoje ciało: w którą stronę chcesz postawić krok, by poczuć, że żyjesz — dokąd poprowadziłyby Cię stopy?",
      odwaga: "Jedno małe działanie, jedna własna decyzja — co by to było, gdybyś podjął ją dziś, bez czekania na znak i bez pytania kogokolwiek o zdanie?",
      zrozumienie: "Czego Twoja dusza szuka, błądząc po zagubionych ścieżkach — i co by się stało, gdybyś dał jej pozwolenie na znalezienie własnej drogi?",
    },
    to_zostawiam: [
      "Czekanie na pozwolenie od innych, by zacząć realizować swoje pragnienia",
      "Przekonanie, że istnieje tylko jedna dobra ścieżka, którą muszę odnaleźć",
      "Bierność, która karmi moją mgłę i odbiera mi poczucie sprawstwa",
    ],
    zabieram: [
      "Prawo do nieposiadania gotowej odpowiedzi na pytanie co mam ze sobą zrobić",
      "Odwagę, by nadać sens nawet najmniejszej, własnej decyzji",
      "Odkrycie, że każda droga staje się właściwa, gdy to ja trzymam ster",
    ],
    skala: [
      "Czuję się zagubiony — czekam, aż mgła opadnie sama lub ktoś wskaże mi drogę.",
      "Zaczynam rozumieć, że to ja muszę chwycić za ster, nawet jeśli jeszcze nie widzę portu.",
      "Płynę pewnie przez mgłę — wiem, że to ja tworzę swoją mapę z każdą nową decyzją.",
    ],
  },

  {
    id: 27,
    nazwa: "Dziecko Mgły",
    rod: "Ród Mgły",
    rola: "Rozmycie (Wycofanie)",
    temat: "Moja delikatność nie jest słabością — to moja unikalna nuta w pieśni świata",
    paletaIdx: 1,
    slowo_mocy: "Blask",
    legenda: `W krainie Srebrzystych Jezior, gdzie poranki trwają niemal bez końca, żyło Dziecko Mgły. Było ciche i przejrzyste jak tafla wody przed wschodem słońca. Stąpało tak delikatnie, że nawet rosa na trawie nie drżała pod jego stopami.

Jako małe istnienie, Dziecko dorastało w Ogrodzie Wielkich Głosów. Wszystko wokół niego było potężne, barwne i pełne pewności siebie. W tym gwarnym świecie Dziecko w naturalny sposób nauczyło się, że najlepiej czuje się w cieniu. Sądziło, że jego rolą jest bycie tłem dla cudzych kolorów. Z czasem mgła stała się dla niego jak miękki kocyk — skrywała je przed spojrzeniami, ale też powoli odcinała od ciepła słońca.

Pewnego wieczoru, gdy Dziecko siedziało nad brzegiem, poczuło obok siebie czyjąś obecność. To był Opiekun Nowego Świtu, przybyły z miękkim blaskiem przypominającym światło świetlików w letnią noc.

— Dlaczego chowasz swój uśmiech w fałdach mgły, mała iskierko? — zapytał Opiekun.
— Bo mgła jest bezpieczna — szepnęło Dziecko. — We mgle nikt ode mnie niczego nie chce. Boję się, że gdybym wyszedł na światło, okazałoby się, że jestem zbyt kruchy.

Opiekun zaśmiał się cicho.

— Czy nocny motyl jest mniej ważny od dębu tylko dlatego, że jego skrzydła są cienkie jak pergamin? Twoja delikatność nie jest słabością. To Twoja unikalna nuta w pieśni świata. Mgła kiedyś Cię chroniła, ale teraz stała się zbyt ciasna. Bez Ciebie to miejsce jest uboższe o jeden odcień łagodności.

— Czy ja też mogę świecić? — zapytało Dziecko.
— Ty już świecisz — odparł Opiekun. — Musisz tylko pozwolić sobie to zauważyć.

W chwili, gdy Dziecko wyprostowało plecy, mgła stała się świetlista i perłowa. Jego kontury stały się wyraźniejsze, jakby ktoś obrysował je złotym piórkiem.`,

    jak_objawia_sie: [
      "Lęk przed zabraniem głosu w grupie, nawet gdy ma świetny pomysł.",
      "Przekonanie, że jego potrzeby są mniej ważne niż potrzeby osób głośniejszych.",
      "Poczucie winy, gdy skupia na sobie uwagę, jakby zabierał komuś tlen.",
      "Niejasność co do własnych pragnień, bo przez lata dopasowywał się do otoczenia.",
      "Stąpa tak delikatnie przez życie, że nikt nie wie, ile nosi w środku.",
    ],
    cien: `Człowiek w cieniu tej energii boi się zabrać głos, nawet gdy ma coś ważnego do powiedzenia. Uważa swoje potrzeby za mniej ważne. Czuje winę, gdy skupia na sobie uwagę. Nie wie, czego chce, bo przez lata dopasowywał się do innych. Wyuczona skromność stała się klatką — a za jej kratami czeka ktoś, kto ma prawo zajmować miejsce w świecie.`,
    bramy: {
      jasnosc: "Gdybyś na jeden dzień przestał być przezroczysty i założył na siebie swój ulubiony kolor, mówiąc o swoich marzeniach z pełnym przekonaniem — kto pierwszy uśmiechnąłby się do Ciebie z uznaniem?",
      odwaga: "Jedna sytuacja, jedno miejsce, jedna osoba — gdzie mógłbyś dziś zabrać głos lub powiedzieć o swojej potrzebie, nie przepraszając za to?",
      zrozumienie: "Kiedy i dlaczego postanowiłeś, że bezpieczniej jest być tłem niż postacią — i czego ta decyzja Cię kosztuje każdego dnia?",
    },
    to_zostawiam: [
      "Potrzebę ukrywania się przed światem z lęku przed oceną",
      "Przekonanie, że jestem za mały lub niewystarczający, by się liczyć",
      "Czekanie, aż ktoś inny da mi pozwolenie na bycie sobą",
    ],
    zabieram: [
      "Prawo do zajmowania miejsca w świecie bez przepraszania",
      "Świadomość, że moja wrażliwość i delikatność są moją unikalną siłą",
      "Odwagę, by pozwolić innym zobaczyć mój wewnętrzny blask",
    ],
    skala: [
      "Czuję się jak cień — boję się być zauważonym i najchętniej zniknąłbym w tłumie.",
      "Zauważam swoje światło i zaczynam nieśmiało dzielić się nim z zaufanymi osobami.",
      "Jestem Iskrą Poranka — stoję pewnie w swoim świetle i wiem, że moja obecność ma znaczenie.",
    ],
  },

  {
    id: 28,
    nazwa: "Zbieracz Szeptów",
    rod: "Ród Mgły",
    rola: "Rozmycie (Wycofanie)",
    temat: "Nie jestem echem cudzych krzyków — jestem pieśnią, która jeszcze nie odważyła się wybrzmieć",
    paletaIdx: 7,
    slowo_mocy: "Granica",
    legenda: `W Dolinie Echa, gdzie wiatr nigdy nie milknie, żył człowiek o dłoniach tak delikatnych, że potrafił chwytać pajęczyny bez przerywania ich nici. Zbieracz Szeptów nie posiadał własnego głosu — jego gardło było wypełnione historiami, które nie należały do niego.

Jako dziecko Zbieracz dorastał w domu, który przypominał szklany labirynt w czasie burzy. Był jak żywy sejsmograf, małe i czułe urządzenie, które mierzyło drżenia ziemi zanim inni je poczuli. Stał się powiernikiem, który znał mapy wszystkich zranionych dusz, ale całkowicie zgubił mapę prowadzącą do własnego wnętrza.

Pewnego świtu, gdy Zbieracz szedł brzegiem jeziora, czując, że jego ramiona uginają się pod ciężarem niewidzialnych worków z cudzymi żalami, zobaczył na wodzie łódź bez wioseł. W łodzi siedział Uzdrowiciel Rany.

— Dlaczego Twoje serce przypomina przytułek dla obcych wiatrów, podczas gdy Twój własny ogień dogasa z braku powietrza? — zapytał Uzdrowiciel.
— Muszę ich słuchać. Jeśli przestanę ich nieść, rozpadną się w pył — odparł Zbieracz z wycieńczeniem.

Uzdrowiciel uderzył w srebrny dzwonek.

— Myślisz, że jesteś ich ratunkiem, ale stałeś się ich ucieczką od odpowiedzialności za własny los. Twoja czułość to dar, który miał rozświetlać Twój świat, a Ty zrobiłeś z niej archiwum cudzych porażek. Nie jesteś echem cudzych krzyków. Jesteś pieśnią, która jeszcze nie odważyła się wybrzmieć.

Zbieracz wydał z siebie głęboki, niski ton, który narodził się w dole jego brzucha. Poczuł, jakby tysiące niewidzialnych nici łączących go z cudzymi problemami zostało przeciętych.

— To jest moja cisza — powiedział Zbieracz, a jego głos po raz pierwszy nie drżał. — I w tej ciszy wreszcie słyszę siebie.`,

    jak_objawia_sie: [
      "Fizyczne wyczerpanie po spotkaniach z ludźmi, którzy wyładowują na nim swoje emocje.",
      "Poczucie winy, gdy zajmuje się sobą, podczas gdy ktoś bliski ma problem.",
      "Trudność w odróżnieniu, co jest jego uczuciem, a co przejął od otoczenia.",
      "Nawykowe naprawianie nastrojów innych ludzi, by sam mógł poczuć się bezpiecznie.",
      "Zna mapy wszystkich zranionych dusz, ale zgubił mapę do własnego wnętrza.",
    ],
    cien: `Człowiek w cieniu tej energii czuje fizyczne wyczerpanie po spotkaniach z ludźmi, którzy na nim wyładowują emocje. Czuje winę, gdy zajmuje się sobą. Nie odróżnia swoich uczuć od cudzych. Nawykowe naprawianie nastrojów innych daje mu chwilowe poczucie bezpieczeństwa. Jego serce stało się archiwum cudzych porażek — a własna pieśń dawno ucichła.`,
    bramy: {
      jasnosc: "Gdybyś na jeden tydzień przestał być piorunochronem dla cudzych burz i pozwolił innym trzymać własne parasole — ile miejsca w głowie i sercu zwolniłoby się na Twoje własne marzenia?",
      odwaga: "Gdzie i wobec kogo mógłbyś dziś powiedzieć nie — nie z nienawiści, ale z miłości do własnego ognia, który potrzebuje powietrza?",
      zrozumienie: "Czego szukasz, biorąc na siebie cudze ciężary — i czy ta potrzeba bycia potrzebnym mówi coś ważnego o tym, czego sam szukasz dla siebie?",
    },
    to_zostawiam: [
      "Przymus bycia emocjonalnym koszem dla cudzych narzekań i żali",
      "Lojalność wobec tajemnic, które są dla mnie zbyt ciężkie do niesienia",
      "Lęk, że bez bycia pomocnym nie mam wartości",
    ],
    zabieram: [
      "Zdolność do głębokiego współczucia, która nie odbiera mi moich sił życiowych",
      "Świadomość, że nie jestem odpowiedzialny za emocje i wybory dorosłych ludzi",
      "Prawo do własnej ciszy i spokoju, nawet gdy wokół szaleje burza",
    ],
    skala: [
      "Czuję się przytłoczony cudzymi problemami — moje życie jest echem cudzych potrzeb.",
      "Zaczynam stawiać granice i częściej pytam siebie: czy to uczucie należy do mnie?",
      "Jestem Panem Własnej Pieśni — wspieram innych z poziomu pełni, a nie z wyczerpania.",
    ],
  },

  {
    id: 29,
    nazwa: "Mnich",
    rod: "Ród Mgły",
    rola: "Rozmycie (Wycofanie)",
    temat: "Moja cisza nie jest murem — jest drzwiami",
    paletaIdx: 5,
    slowo_mocy: "Obecność",
    legenda: `W krainie Wiecznego Cienia, na szczycie Iglicy Zapomnienia, stał posąg wykuty z błękitnego bazaltu. Był to Mnich, który zastygł w bezruchu tak doskonałym, że czas przestał go dotyczyć. Jego oczy były otwarte, lecz zwrócone do wewnątrz, a dłonie złożone w geście, który nie był modlitwą, lecz ryglem nałożonym na własne serce.

Jako dziecko Mnich żył w domu, który przypominał szklany pałac wzniesiony na ruchomych piaskach. Każdy jego uśmiech był sprawdzany pod kątem użyteczności. Mały chłopiec zaczął budować w sobie wewnętrzną jaskinię, w której ukrył wszystko, co miękkie. Z każdym rokiem oblekał się w chłód i milczenie, aż w końcu jego ciało zamieniło się w kamień.

Pewnego popołudnia do posągu podszedł Mistrz Obecności. Nie ukląknął przed nim w podziwie, lecz usiadł u jego stóp i zapytał cicho:

— Czy warto było wygrać z bólem za cenę nieistnienia? Czy ta wieczna cisza smakuje lepiej niż drżący głos, który mówi kocham?

Gdy posąg nie odpowiedział, Mistrz poczuł głęboki smutek. Z jego oka wypłynęła gorąca łza i spadła na bazaltową stopę. W miejscu dotyku kamień zaczął pulsować. Pojawiło się pęknięcie i bazaltowa skorupa opadła w pył.

Mnich spojrzał na swoje dłonie i zapłakał.

— Myślałem, że kamień uczyni mnie wolnym. Sądziłem, że jeśli przestanę czuć, świat przestanie mnie ranić. Ale w tym kamieniu byłem bardziej uwięziony niż w najgłębszym lochu.

— I co teraz zrobisz z tą odzyskaną skórą? — zapytał Mistrz.
— Teraz moja cisza nie będzie już murem, ale drzwiami. Będę stał pośród ludzi nie po to, by ich nie czuć, ale po to, by stać się dla nich przestrzenią, w której mogą bezpiecznie płakać.`,

    jak_objawia_sie: [
      "Emocjonalne wyłączanie się w trakcie kłótni lub ważnych rozmów.",
      "Budowanie dystansu, który inni odbierają jako wyniosłość lub brak zainteresowania.",
      "Lęk przed pokazaniem słabości, płaczem lub prośbą o pomoc — traktuje to jako porażkę pancerza.",
      "Poczucie bycia obserwatorem własnego życia, zamiast jego uczestnikiem.",
      "Wybrał chłód, bo bał się własnego żaru, którego nikt kiedyś nie chciał ogrzać.",
    ],
    cien: `Człowiek w cieniu tej energii wyłącza się emocjonalnie w trudnych momentach. Buduje dystans, który inni odbierają jako wyniosłość. Boi się pokazać słabość lub prosić o pomoc. Czuje się obserwatorem własnego życia. Jego kamień chronił go, gdy był dzieckiem — ale dziś oddziela go od samego życia.`,
    bramy: {
      jasnosc: "Gdybyś dzisiaj odważył się zdjąć jedną warstwę kamienia i powiedział komuś bliskiemu boję się lub zależy mi na tobie — jak bardzo ogrzałoby to Twoje własne serce?",
      odwaga: "W jakiej jednej sytuacji lub relacji mógłbyś dziś wybrać obecność zamiast chłodu — nie dlatego, że musisz, ale dlatego, że tego pragniesz?",
      zrozumienie: "Kiedy i dlaczego zdecydowałeś, że bezpieczniej jest być kamieniem niż człowiekiem — i czego ta decyzja Cię kosztuje w relacjach z innymi?",
    },
    to_zostawiam: [
      "Potrzebę zamrażania emocji w trudnych chwilach",
      "Mur milczenia, którym odcinam się od bliskości i miłości",
      "Przekonanie, że bycie niewzruszonym oznacza bycie silnym",
    ],
    zabieram: [
      "Zdolność do bycia w ciszy, która nie jest ucieczką, ale głębokim słuchaniem",
      "Odwagę do pokazania swojej miękkiej skóry i autentycznych uczuć",
      "Moc obecności, która daje bezpieczeństwo i ukojenie innym",
    ],
    skala: [
      "Czuję się jak posąg — obserwuję świat z dystansu, bojąc się dopuścić kogokolwiek do siebie.",
      "Zauważam momenty, w których kamienieję, i staram się powoli wracać do czucia.",
      "Jestem Mistrzem Żywej Ciszy — moja obecność jest ciepła, a ja nie boję się już własnego serca.",
    ],
  },

  {
    id: 30,
    nazwa: "Władca Niewidzialnego",
    rod: "Ród Mgły",
    rola: "Rozmycie (Wycofanie)",
    temat: "Moja wnikliwość jest najpiękniejsza, gdy pozwala innym widzieć siebie nawzajem w pełnym świetle",
    paletaIdx: 4,
    slowo_mocy: "Prawda",
    legenda: `W najcichszych ogrodach Rodu Mgły mieszkał człowiek nazywany Strażnikiem Szeptów. Posiadał on rzadki dar — widział niewidzialne nitki nastrojów innych ludzi i potrafił na nich grać tak delikatnie, by muzyka codzienności pozostawała łagodna.

Jako dziecko dorastał w domu, który przypominał kruchy, kryształowy zamek. Szybko pojął, że głośne słowo może go rozbić, więc zaczął dbać o spokój bliskich nie wprost. W dorosłym życiu stał się mistrzem subtelnej reżyserii. Kiedy czuł, że między dwojgiem jego przyjaciół narasta napięcie, wchodził między nich jak mgła — jednemu szepnął pochwałę o drugim, drugiemu zaś podsunął powód do wyjazdu. Wierzył, że ich ratuje, ale tworzył świat, w którym nikt nie znał prawdy o drugim.

Pewnego wieczoru, gdy siedział nad brzegiem jeziora wyczerpany pilnowaniem każdej nitki planu, obok niego usiadł Wieszcz Pełni.

— Jak długo zamierzasz trzymać ten niewidzialny baldachim nad ich głowami, skoro Twoje własne ramiona już drżą? — zapytał Wieszcz.
— Muszę to robić. Jeśli pozwolę im na szczerość, zranią się — odparł Władca.

Wieszcz wskazał na jezioro.

— Myślisz, że ich chronisz, ale tak naprawdę odbierasz im szansę, by naprawdę się spotkali. Twoja bezpieczna mgła to klatka, w której nikt nie może dorosnąć. Ono jest piękne właśnie wtedy, gdy jest prawdziwe. Dopiero gdy przestaniesz zarządzać ich losem, dasz im szansę na prawdziwą miłość, a sobie na odpoczynek.

Władca powoli otworzył dłonie. Wszystkie strategie i bezpieczne scenariusze rozpłynęły się w nocnej ciszy. Poczuł niewiarygodną lekkość. Zrozumiał, że nie musi być reżyserem cudzego życia, by mieć w nim swoje miejsce. Odkrył, że jego wnikliwość jest najpiękniejsza wtedy, gdy pozwala innym widzieć siebie nawzajem w pełnym świetle.`,

    jak_objawia_sie: [
      "Łagodzenie rzeczywistości — mówienie ludziom tego, co powinni usłyszeć, by zachować spokój.",
      "Inżynieria relacji — aranżowanie sytuacji tak, by ludzie reagowali w bezpieczny sposób.",
      "Unikanie konfrontacji wprost na rzecz subtelnych sugestii prowadzących do jego celu.",
      "Uczucie osamotnienia, bo nikt nie zna jego prawdziwych motywów, widząc tylko efekty uprzejmych działań.",
      "Jego mgła chroniła wszystkich — ale odcinała go od prawdziwej bliskości z kimkolwiek.",
    ],
    cien: `Człowiek w cieniu tej energii łagodzi rzeczywistość, mówiąc ludziom to, co powinni usłyszeć. Aranżuje sytuacje, by inni reagowali bezpiecznie. Unika konfrontacji wprost. Czuje osamotnienie, bo nikt nie zna jego prawdziwych motywów. Jego mgła, choć tkana z troski, odbiera wszystkim — łącznie z nim — prawo do prawdziwego spotkania.`,
    bramy: {
      jasnosc: "Co by się stało, gdybyś przestał chronić innych przed prawdą i pozwolił im zmierzyć się z tym, co czujesz Ty i co czują oni?",
      odwaga: "Jedna sytuacja, w której mógłbyś dziś powiedzieć wprost to, co czujesz lub myślisz — zamiast subtelnie sugerować. Co by to zmieniło?",
      zrozumienie: "Czego tak naprawdę boisz się zobaczyć, gdy mgła opadnie — zarówno w innych, jak i w sobie?",
    },
    to_zostawiam: [
      "Potrzebę bycia niewidzialnym opiekunem, który zarządza życiem innych ludzi",
      "Lęk przed chaosem, który mógłby nadejść, gdybym przestał kontrolować sytuację",
      "Ukrywanie własnych pragnień pod płaszczem dbania o cudze dobro",
    ],
    zabieram: [
      "Niesamowitą empatię i zdolność odczytywania potrzeb innych, zanim zostaną wypowiedziane",
      "Odwagę do bycia bezpośrednim i zaufanie, że prawda buduje silniejsze więzi niż mgła",
      "Dar wnoszenia harmonii, która nie wymaga manipulacji faktami",
    ],
    skala: [
      "Czuję, że muszę subtelnie zarządzać światem, by wszystko było dobrze — boję się bezpośredniości.",
      "Zauważam, kiedy zaczynam tkać scenariusze, i staram się zamiast tego szczerze rozmawiać.",
      "Jestem Władcą, który używa wnikliwości, by wspierać prawdę — ufam sobie i innym bez kontroli.",
    ],
  },

  // ── RÓD INTEGRACJI ─────────────────────────────────────────
  {
    id: 31,
    nazwa: "Szaman Pękniętego Światła",
    rod: "Ród Integracji",
    rola: "Integracja (Scalanie)",
    temat: "Każde pęknięcie w drugim człowieku to zaproszenie, by z miłością spojrzeć w głąb siebie",
    paletaIdx: 2,
    slowo_mocy: "Lustro",
    legenda: `Zanim przyszły Szaman otrzymał swoje imię, był człowiekiem niosącym w sobie wiele niewypowiedzianych historii. Wierzył, że jest sprawiedliwy i silny, a mrok, który dostrzegał u innych, jest dowodem na ich słabość. Pewnego dnia na piaszczystym szlaku spotkał wędrowca, którego obecność podziałała na niego jak sól na otwartą ranę.

W szczytowym momencie gniewu, gdy przyszły Szaman uniósł głos, by potępić wędrowca, czas nagle zamarł. Przed nim zmaterializował się Pan Drugiego Oblicza — postać o oczach tak czystych, że nie dało się w nich ukryć żadnego kłamstwa.

— Dlaczego tak nienawidzisz tego człowieka? — zapytał Pan Drugiego Oblicza.
— Bo jest pełen dumy! Bo jego gniew jest niekontrolowany! — zawołał przyszły Szaman.
— Powiedz mi — szepnął Pan — czy gdybyś nie znał smaku własnej dumy, potrafiłbyś ją tak bezbłędnie rozpoznać u niego? Czy gdybyś nie tłumił własnego gniewu pod maską uprzejmości, jego krzyk tak bardzo by Cię ranił?

W jego piersi zaczęło narastać dziwne, palące ciepło.

— Patrzysz na niego i widzisz potwora, bo on ośmiela się pokazać to, co Ty zamknąłeś w najgłębszym lochu swojej duszy. On jest Twoją własną, niekochaną częścią, która desperacko prosi Cię o uwagę.

Przyszły Szaman spojrzał w oczy wędrowca i po raz pierwszy zamiast winy, zobaczył w nich własne pęknięcie.

— Więc to ja... ja jestem tym, którego nienawidzę? — wychrypiał, a jego pancerz doskonałości zaczął pękać z głośnym trzaskiem.
— Nie nienawidzisz siebie. Nienawidzisz tylko ciężaru, jaki niesiesz, udając kogoś, kim nie jesteś. Dopóki walczysz z cieniem, nie widzisz. Kiedy go przyjmiesz, cień stanie się Twoją siłą.

Szaman podszedł do wędrowca i zamiast oskarżenia, położył dłoń na własnym sercu.

— Wybacz mi — szepnął do siebie i do niego jednocześnie. — Już nie muszę widzieć w Tobie mojego mroku. Teraz mogę go po prostu przyjąć.`,

    jak_objawia_sie: [
      "Zbyt mocne trzymanie się swojej rany — gdy bolesna historia staje się jedyną wizytówką.",
      "Poczucie bycia innym — subtelna myśl, że nikt nie zrozumie jego drogi.",
      "Zmęczenie byciem głębokim — przymus ciągłego przerabiania i analizowania.",
      "Zapomnienie, że ma prawo po prostu cieszyć się słońcem, kawą i śmiechem.",
      "Świat przestał być polem walki, a stał się miejscem wielkiego poznania.",
    ],
    cien: `Człowiek w cieniu tej energii zbyt mocno trzyma się swojej rany, czyniąc z niej jedyną wizytówkę. Czuje się niezrozumiany i inny. Czuje przymus ciągłego przerabiania i analizowania. Zapomina, że ma prawo po prostu żyć, nie szukając w tym drugiego dna. Jego piękna wrażliwość może niechcący stać się ciężarem.`,
    bramy: {
      jasnosc: "Czy jesteś gotowy, by z czułością powiedzieć swojej przeszłości: dziękuję, że mnie czegoś nauczyłaś, ale teraz chcę po prostu pożyć?",
      odwaga: "Co by się stało, gdybyś przestał być projektem do naprawienia, a zaczął być cudem do odkrycia — i jakie jedno działanie odzwierciedlałoby to dziś?",
      zrozumienie: "Jaka część Ciebie wciąż czeka na to, byś ją przyjął bez oceniania — i co by się zmieniło, gdybyś dziś do niej powiedział: widzę cię?",
    },
    to_zostawiam: [
      "Potrzebę oceniania innych jako sposób na poczucie się pewniej",
      "Wstyd za swoje pęknięcia — przekonanie, że są skazą, której trzeba się pozbyć",
      "Pancerz doskonałości, który nie pozwalał mnie dotknąć",
    ],
    zabieram: [
      "Złote oczy — zdolność dostrzegania w człowieku jego ukrytej dobroci i lęku",
      "Odwagę do bycia autentycznym — moment, gdy biorę głęboki oddech i przestaję udawać",
      "Dar kojącej obecności — siedzenie w ciszy obok kogoś, oferując mu akceptację",
    ],
    skala: [
      "Czuję, że moje rany mnie bolą, a świat wokół wydaje mi się czasem wrogi i niesprawiedliwy.",
      "Zauważam, że gdy dopuszczam do siebie smutek lub słabość, przestaję złościć się na innych.",
      "Akceptuję całą swoją historię — nie jestem idealny, ale jestem prawdziwy.",
    ],
  },

  {
    id: 32,
    nazwa: "Uzdrowiciel Rany",
    rod: "Ród Integracji",
    rola: "Integracja (Scalanie)",
    temat: "Wybaczenie to nie prezent dla tamtej osoby — to moje wyjście z dusznej celi na świeże powietrze",
    paletaIdx: 1,
    slowo_mocy: "Wybaczenie",
    legenda: `W głębi starego lasu stała chata. Mieszkający w niej człowiek był mistrzem w uśmierzaniu cudzego cierpienia, lecz sam poruszał się z lekkim skrzywieniem, jakby dźwigał na plecach niewidzialny głaz. Jego historia zaczęła się od zdrady, która smakowała jak metal i popiół. Człowiek, któremu powierzył swoje życie, spalił mosty ich wspólnej przeszłości. Uzdrowiciel nie krzyczał. Zamknął się w sobie, a tę zdradę zamienił w sól, którą codziennie wcierał we własną pamięć. Wierzył, że jeśli przestanie nienawidzić, to tak, jakby tamtemu pozwolił wygrać.

Pewnego wieczoru, gdy deszcz bębnił o dach, w progu stanął Herold Zgody.

— Twoje ręce drżą — powiedział Herold. — Nie z zimna, ale z wysiłku, by nie wypuścić tego, co trzymasz w garści od tylu lat.
— Trzymam swoją sprawiedliwość — syknął Uzdrowiciel. — Ten człowiek winien mi jest moje życie.
— On go nie czuje. On żyje swoim życiem. Jedyną osobą, która czuje ciężar Twojej pogardy, jesteś Ty sam. Siedzisz w tej chacie z trupem waszej przyjaźni i dziwisz się, że powietrze jest duszne.
— Więc mam powiedzieć, że nic się nie stało?! — wybuchnął Uzdrowiciel.
— Nie. Masz powiedzieć: stało się coś strasznego i to mnie zmieniło. Ale nie pozwolę Ci być moim cieniem przez kolejny dzień. Wybaczenie to nie jest prezent dla niego. To zerwanie kajdan, którymi przykułeś się do jego winy. Spójrz na niego nie jak na kata, ale jak na żebraka, który był tak głodny, że musiał ukraść. Czy nienawidziłbyś żebraka?

Uzdrowiciel poczuł, jak w jego piersi pęka ołowiana obręcz. Zrozumiał, że jego sprawiedliwość była tylko powolnym samobójstwem. Wstał i po raz pierwszy od lat otworzył okno, wpuszczając do środka świeży, nocny wiatr.`,

    jak_objawia_sie: [
      "Ratowanie świata jako ucieczka — rzuca się do pomocy innym, by zagłuszyć własny ból.",
      "Lęk przed pustką po wybaczeniu — obawa, że bez gniewu nie zostanie mu nic.",
      "Ciche zmęczenie byciem silnym — musi dawać wszystkim balsam, a sam pije słoną wodę.",
      "Trzyma się urazy bardzo mocno — jakby jej porzucenie oznaczało, że to, co go spotkało, nie miało znaczenia.",
      "Siedzi w chacie z trupem dawnej przyjaźni i dziwi się, że powietrze jest duszne.",
    ],
    cien: `Człowiek w cieniu tej energii rzuca się do ratowania innych, by zagłuszyć własny ból. Boi się, że po wybaczeniu nie zostanie mu nic. Jest zmęczony byciem silnym dla wszystkich. Pielęgnuje urazę jak świętą księgę. Jego wielkie serce stało się kryjówką — miejscem, gdzie łatwiej jest opatrzyć czyjąś ranę, niż dotknąć własnej.`,
    bramy: {
      jasnosc: "Czy odważysz się uwierzyć, że Twoja wartość nie zależy od tego, ilu ludzi uratujesz — i co by się stało, gdybyś choć raz stał się dla siebie tak ważny, jak ważni są dla Ciebie wszyscy inni?",
      odwaga: "Kogo lub co mógłbyś dziś puścić — nie dlatego, że tamta osoba na to zasługuje, ale dlatego, że Ty zasługujesz na wolność?",
      zrozumienie: "Co tak naprawdę trzyma Cię przy tej urazy — i czego boisz się poczuć, gdy jej już nie będzie?",
    },
    to_zostawiam: [
      "Poczucie, że wybaczenie to zdrada samego siebie",
      "Przymus bycia wiecznym ratownikiem — zasługiwania na miłość przez poświęcenie",
      "Gorycz jako tarczę, która odcina mnie od radości życia",
    ],
    zabieram: [
      "Dar prawdziwego współczucia — bo kto zna smak soli, potrafi zrozumieć łzy drugiego",
      "Wolność od roli sędziego — lekkość, gdy przestaję pilnować cudzych win",
      "Nową definicję siły — że najpotężniejszy jestem, gdy pozwalam sobie na kruchość",
    ],
    skala: [
      "Czuję, że pomaganie innym to mój jedyny ratunek — myśl o wybaczeniu budzi opór.",
      "Zauważam, że moja złość na przeszłość męczy głównie mnie — uczę się być łagodny dla siebie.",
      "Jestem Uzdrowicielem, który uzdrowił też siebie — moja pomoc płynie z pełni, nie z ucieczki.",
    ],
  },

  {
    id: 33,
    nazwa: "Kowal Losu",
    rod: "Ród Integracji",
    rola: "Integracja (Scalanie)",
    temat: "Prawdziwy los nie jest tym, co Ci nałożono, lecz tym, co sam odważysz się wykuć",
    paletaIdx: 3,
    slowo_mocy: "Sprawczość",
    legenda: `W dolinie Mandali, spowitej wiecznym dymem z setek palenisk, każde uderzenie młota o kowadło brzmiało tak samo. Od wieków kowale kuli tam Obręcze Powinności — ciężkie, żelazne pasy, które każdy dorosły mieszkaniec nosił na piersiach. Nasz Kowal był w tym rzemiośle najdoskonalszy; jego obręcze były najtrudniejsze do rozerwania.

Jednak pewnej nocy, gdy w kuźni został tylko on i dogasający żar, cienie na ścianach zaczęły układać się w postać. Był to Dziedzic Echa.

— Kuźnia śpi, ale Twoje serce wyje z bólu, Kowalu — szepnął Dziedzic. — Wyje, bo stal stawia opór — odparł Kowal. — Tak musi być. Tak kuli nasi dziadowie.
— Czy kiedykolwiek zapytałeś metalu, czym chce się stać? Czy tylko zmuszasz go, by powtarzał Twój własny lęk?

Kowal uniósł młot, by uderzyć, ale jego ręka zamarła.

— Jeśli przestanę kuć Obręcze, kim będę?
— Wykuj coś, co nie ma rygla. Wykuj coś, co nie potrzebuje ciężaru, by być ważne.

Kowal zamknął oczy i po raz pierwszy uderzył wbrew rytmowi, który wybijały mu pokolenia. Wrzucał Obręcze do ognia, a z płynnego żelaza zaczął formować Amulety Prawdziwego Imienia — małe, ażurowe tarcze, przez które można było patrzeć na świat, widząc rzeczy takimi, jakimi są.

Na kamieniu przed kuźnią wyrył morał: Prawdziwy los nie jest tym, co Ci nałożono, lecz tym, co sam odważysz się wykuć, gdy przestaniesz bać się własnego głosu.`,

    jak_objawia_sie: [
      "Zasłanianie się losem lub genami — mówi tak już mam, by uniknąć odpowiedzialności za zmianę.",
      "Lęk przed odrzuceniem przez stary rytm — obawa, że nowa droga uczyni go samotnym.",
      "Paraliżujący perfekcjonizm — każde uderzenie musi być idealne, więc stoi przed zimnym paleniskiem.",
      "Kuje Obręcze Powinności dla innych, sam nosząc najtrudniejszą do rozerwania.",
      "W jego kuźni wciąż gra rytm, który wybijały mu pokolenia.",
    ],
    cien: `Człowiek w cieniu tej energii zasłania się losem lub genami — mówi taki już jestem, by uniknąć odpowiedzialności. Boi się, że nowa droga uczyni go samotnym. Paraliżujący perfekcjonizm sprawia, że stoi przed zimnym paleniskiem, nie tworząc niczego własnego. Kuje życie dla innych według cudzych wzorów — nie wiedząc, że metal w jego dłoniach może przyjąć dowolny kształt.`,
    bramy: {
      jasnosc: "Jak długo zamierzasz jeszcze pozwalać, by Twoje życie było echem cudzych głosów — i co by się stało, gdybyś choć raz uderzył w metal dokładnie tak, jak podpowiada Twoja prawda?",
      odwaga: "Jedno działanie, jeden krok w stronę własnego kształtu życia — co by to było, gdybyś podjął go dziś, mimo że stare głosy wciąż szepczą?",
      zrozumienie: "Co tak naprawdę boisz się stworzyć — i czego lęku tak naprawdę strzeże Twój perfekcjonizm?",
    },
    to_zostawiam: [
      "Wymówkę tak już musi być jako wyrok, od którego nie ma odwołania",
      "Lęk przed rozczarowaniem innych, który każe mi być przewidywalnym kosztem bycia prawdziwym",
      "Bierność i czekanie na ratunek — rolę widza we własnym życiu",
    ],
    zabieram: [
      "Odwagę do bycia Autorem — pewność, że to ja trzymam rękojeść i mam prawo nadać życiu kształt",
      "Jasność Amuletu Prawdy — zdolność odróżniania autentycznych potrzeb od wszystkich powinieneś",
      "Radość z tworzenia — lekkość, gdy praca nad własnym życiem staje się aktem miłości",
    ],
    skala: [
      "Czuję się uwięziony w schematach — wierzę, że moje życie zostało już dawno zapisane.",
      "Zauważam chwile, w których mogę zareagować inaczej — próbuję własnych sił.",
      "Wiem, że każdy dzień to surowy metal — z pełną świadomością wykuwam swoją drogę.",
    ],
  },

  {
    id: 34,
    nazwa: "Kronikarz Przebudzenia",
    rod: "Ród Integracji",
    rola: "Integracja (Scalanie)",
    temat: "Moje błędy to nie plamy na honorze — to znaki szczególne mojej duszy",
    paletaIdx: 0,
    slowo_mocy: "Alchemia",
    legenda: `W starym, zakurzonym archiwum na obrzeżach Mandali żył człowiek, który bał się swojej przeszłości. Pewnego dnia wrzucał w ogień stare listy, by zacząć od nowa. Przy jego ognisku usiadł Wieszcz Pełni.

— Palisz mapę, która mogłaby Cię wyprowadzić z tego lasu — powiedział cicho Wieszcz.
— To są tylko dowody moich błędów! Chcę być kimś lepszym, czystym.

Wieszcz wyciągnął z ognia niedopalony skrawek papieru.

— Czystość bez doświadczenia to tylko naiwność. Twoje błędy to nie są plamy na honorze, to znaki szczególne Twojej duszy. Jeśli ich nie nazwiesz i nie zrozumiesz, będziesz je powtarzał, zmieniając tylko dekoracje. Twoje przebudzenie nie polega na zapomnieniu o tym, kim byłeś, ale na zauważeniu, że to właśnie te wszystkie pomyłki doprowadziły Cię do miejsca, w którym zacząłeś szukać prawdy. Zapisz to. Nie jako wyrok, ale jako dowód na to, jak bardzo jesteś żywy.

W zamierzchłych czasach żył też wędrowiec, który nosił na plecach worek pełen czarnych kamieni — każdy to wspomnienie błędu lub utraconej szansy. Pewnej nocy zjawił się przed nim Wieszcz Pełni.

— Dlaczego niesiesz tyle nieoszlifowanych klejnotów, udając, że to gruz?

Z palców Wieszcza wypłynął snop złotego światła, który przeniknął worek. Czarne kamienie zaczęły pękać, a z ich środka wytrysnął blask. Każdy błąd okazał się ciemną skorupą, w której uwięziona była lekcja mądrości.

— Nic nie dzieje się poza wzorem. Twoje rany to szczeliny, przez które w końcu mogło wejść światło. Jeśli wyrzucisz swoją przeszłość, wyrzucisz też swoją siłę. Nie bądź tym, który ucieka, bądź tym, który zapisuje blask ukryty w mroku.`,

    jak_objawia_sie: [
      "Ucieka w zaprzeczanie, twierdząc, że trudne wydarzenia w ogóle go nie obchodzą.",
      "Kiedy w relacji lub miejscu pojawiają się trudne emocje, pojawia się w nim impuls, by zacząć od nowa — gdzieś indziej, z kimś innym.",
      "Myli wybaczenie z zapomnieniem, przez co nie wyciąga lekcji i wpada w te same pułapki.",
      "Czuje paniczny lęk przed oceną, bo boi się, że jego prawdziwa historia odstraszyłaby innych.",
      "Nosi worek czarnych kamieni, nie wiedząc, że w środku każdego kryje się klejnot mądrości.",
    ],
    cien: `Człowiek w cieniu tej energii ucieka od przeszłości przez zaprzeczanie lub ciągłe zaczynanie od nowa. Myli wybaczenie z zapomnieniem. Boi się oceny, ukrywając swoją prawdziwą historię. Nosi worek kamieni, nie wiedząc, że to nieoszlifowane klejnoty — i że jego siła kryje się właśnie w tym, przez co przeszedł.`,
    bramy: {
      jasnosc: "Jaki rozdział Twojego życia wciąż próbujesz wyrwać ze swojej księgi — i co by się stało, gdybyś dzisiaj przeczytał go na głos, z miłością dla osoby, którą wtedy byłeś?",
      odwaga: "Gdybyś na chwilę przestał oceniać swoje najtrudniejsze wspomnienia jako złe i zapytał je jaką siłę we mnie zbudowałyście — co najcenniejszego byś w sobie odkrył?",
      zrozumienie: "Czy analizujesz przeszłość, by wciąż lizać rany, czy po to, by wreszcie policzyć swoje skarby?",
    },
    to_zostawiam: [
      "Wstyd z powodu moich dawnych wyborów i potknięć",
      "Przekonanie, że muszę być idealny, by zasługiwać na szacunek",
      "Uciekanie od trudnych wspomnień w pracę, używki czy hałas",
    ],
    zabieram: [
      "Wzrok Alchemika — zdolność patrzenia na ból jak na surowiec, z którego wykuwam mądrość",
      "Pytanie po co zamiast dlaczego — szukanie celu w doświadczeniu zamiast winnych",
      "Obecność w Ogrodzie — cieszenie się dzisiejszym spokojem bez poczucia winy za błędy przeszłości",
    ],
    skala: [
      "Czuję, że moja przeszłość mnie przygniata — nie widzę w niej żadnego sensu.",
      "Zaczynam dostrzegać, że trudne lekcje z przeszłości dały mi dzisiejszą siłę.",
      "Jestem Kronikarzem — moja historia to moja moc, a każdy jej rozdział jest błogosławieństwem.",
    ],
  },

  {
    id: 35,
    nazwa: "Tkacz Kręgu",
    rod: "Ród Integracji",
    rola: "Integracja (Scalanie)",
    temat: "Powtarzalność to nie błąd — to moja największa szansa, by pokazać, że tym razem kocham siebie bardziej niż boję się powtórki",
    paletaIdx: 5,
    slowo_mocy: "Spirala",
    legenda: `Tkacz Kręgu mieszkał w miejscu, gdzie horyzont zaginał się w okrąg. Przez całe życie czuł na karku zimny oddech powrotu. Panicznie bał się, że jego życie jest usterką w mechanizmie świata, bo wciąż na nowo wracały te same sytuacje: ten sam typ człowieka, który go zawodził, ta sama strata w chwili triumfu, ten sam lęk przed celem.

— To klątwa! — krzyczał Tkacz, szarpiąc nici. — Jestem więźniem koła.

Wtedy w blasku zachodzącego słońca pojawił się Zaklinacz Cyklów z instrumentem strunowym, który wydawał tylko jeden dźwięk, powtarzany jak uderzenia serca.

— Boisz się, że wracasz w to samo miejsce? Spójrz na moje struny. Szarpię je wciąż tak samo, ale każda nuta niesie inne doświadczenie ciszy. Ty nie wracasz w to samo miejsce. Ty wracasz do tej samej lekcji, której nie chciałeś wysłuchać.
— Jakiej lekcji? Za każdym razem boli tak samo!
— Nie boli tak samo. Za pierwszym razem ból cię oślepił. Za drugim — rozgniewał. Ale teraz ból przyszedł, by cię zapytać: czy tym razem rozpoznasz mnie na progu, zanim wpuścisz mnie do środka? Cykl jest darem. Jeśli zima wraca, nie pytasz dlaczego znowu jest zimno, tylko zakładasz cieplejszy płaszcz, którego nauczyłeś się szyć zeszłego roku.

Tkacz spojrzał na swoją tkaninę i nagle zobaczył coś, czego nie widział nigdy wcześniej. Te wszystkie powtarzające się tragedie były jak refren w pieśni. To one trzymały całą konstrukcję.

— Zrozumiałem — szepnął Tkacz, a łza spłynęła po policzku, zostawiając na tkaninie lśniący ślad. — Te wydarzenia nie wracały, by mnie dręczyć. One wracały, bym mógł zobaczyć, jak bardzo urosłem.

Tkanina pod jego rękami zaczęła promieniować złotem.`,

    jak_objawia_sie: [
      "Poczucie beznadziei płynące z przekonania, że zawsze będzie tak samo.",
      "Widzi powtarzający się wzorzec, ale nie widzi swojego udziału w jego podtrzymywaniu.",
      "Zmienia pracę lub relację tylko po to, by odkryć tę samą dynamikę w nowym miejscu.",
      "Mówi tak już mam jako zamknięcie, nie jako pytanie.",
      "Tkanina jego życia ma ciemne nici, których dotąd nie zobaczył jako części wzoru.",
    ],
    cien: `Człowiek w cieniu tej energii czuje beznadzieję — zawsze będzie tak samo. Widzi wzorzec, ale nie swój udział w jego podtrzymywaniu. Zmienia miejsce, by odkryć to samo w nowym kostiumie. Mówi tak już mam, nie pytając dlaczego. Nie wie jeszcze, że to, co powtarzalne, nie jest błędem, ale zaproszeniem do integracji.`,
    bramy: {
      jasnosc: "Jaki schemat wciąż powtarzasz w swoim życiu — i czego on tak naprawdę chce Cię nauczyć?",
      odwaga: "Jak mógłbyś tym razem zareagować inaczej niż zwykle — nie zmieniając dekoracji, ale zmieniając swoją odpowiedź na tę samą sytuację?",
      zrozumienie: "Co kryje się za tym powtarzającym się wzorcem — jaka potrzeba lub lęk go napędza, i czy możesz dziś dać sobie to, czego szukasz na zewnątrz?",
    },
    to_zostawiam: [
      "Uczucie bezsilności — przekonanie, że tak już mam i nic nie mogę zmienić",
      "Gniew na cykle — pretensje do losu o to, że pewne sytuacje wracają",
      "Rolę ofiary schematu — pasażera w pociągu, który jedzie na oślep",
    ],
    zabieram: [
      "Sokoli wzrok — umiejętność rozpoznawania powtórki już na jej początku",
      "Zrozumienie spirali — wiedzę, że nie kręcę się w kółko, ale wchodzę wyżej",
      "Akceptację rytmu — spokój, że życie ma swoje pory roku, każda potrzebna do rozkwitu",
    ],
    skala: [
      "Czuję, że życie mnie osacza — te same problemy wracają, czuję się coraz bardziej bezradny.",
      "Zauważam schemat, gdy tylko się zaczyna — próbuję reagować inaczej niż zwykle.",
      "Widzę wzór swojego życia i błogosławię każdy cykl — potrafię trudną nutę zamienić w piękny refren.",
    ],
  },

  {
    id: 36,
    nazwa: "Wieszcz Pełni",
    rod: "Ród Integracji",
    rola: "Integracja (Scalanie)",
    temat: "Prawdziwie wolny jest ten, kto ma odwagę przyznać, że każda ciemna dolina była tak samo święta jak chwila olśnienia",
    paletaIdx: 2,
    slowo_mocy: "Całość",
    legenda: `Na samym szczycie Góry Przeznaczenia, tam gdzie powietrze jest tak rzadkie, że oddech staje się modlitwą, mieszkał Wieszcz Pełni. Patrzył na dolinę swojego życia tak, jak patrzy się na rozgwieżdżone niebo — widząc nie pojedyncze punkty, lecz potężne konstelacje sensu. Był tak przepełniony wglądem, że jego stopy niemal przestały dotykać ziemi. Zaczął wierzyć, że wzniósł się ponad ludzkie zmagania.

Wtedy z cienia wyłonił się Władca Niewidzialnego — obecny, lecz nieuchwytny jak nów księżyca.

— Myślisz, że obraz jest kompletny, bo nauczyłeś się kochać słońce, które go oświetla?

Wieszcz uśmiechnął się z łagodną wyższością.

— Widzę wzór. Widzę, jak każde cierpienie splatało się w mądrość. Nie ma już we mnie pytań. Jestem Pełnią.

Władca dotknął jego piersi. W jednym dotyku zawarta była prawda o ukrytych mechanizmach, o których Wieszcz wolał nie pamiętać. Pokazał mu subtelne manipulacje strachem, które sprawiały, że wybierał duchowość, by nie czuć ludzkiego lęku przed samotnością. Pokazał mu, jak jego pycha przebrała się w szaty pokory.

— Pełnia nie jest brakiem cienia. Pełnia to odwaga spojrzenia w oczy temu, co w tobie najciemniejsze, najbardziej prymitywne i najbardziej ludzkie.

Wieszcz poczuł, jak jego kryształowy spokój pęka. Nagłe uderzenie ludzkiego bólu i pokory sprawiło, że upadł na kolana.

— Widzę to — wyłkał. — Widzę, jak bardzo bałem się być zwyczajnym człowiekiem. Jak moja wiedza miała być tarczą przed moim własnym mrokiem.

Władca położył mu dłoń na głowie.

— Teraz dopiero zaczynasz widzieć Pełnię. Nie jako złoty posąg, ale jako żywy, pulsujący organizm. Dopiero gdy uznasz w sobie bestię, anioł w tobie zyska prawdziwe skrzydła.

Wieszcz zszedł z góry. Szedł mocno, czując każdy kamień pod stopami, niosąc spokój, którego nie mogła zburzyć żadna prawda o nim samym — bo każdą z nich już przytulił do serca.`,

    jak_objawia_sie: [
      "Duchowa tarcza — ucieczka w rozumienie i duchowość, by nie czuć zwykłego, ludzkiego bólu.",
      "Lęk przed zwyczajnością — obawa, że przyznanie się do słabości umniejszy jego mądrość.",
      "Czasem jego głęboka wiedza tworzy niewidzialną odległość między nim a innymi — jakby rozumienie zastępowało pełne uczestniczenie w życiu.",
      "Czuje się ponad ludzkimi zmaganiami, obserwując je z odległości zamiast uczestniczyć.",
      "Jego kryształowy spokój był piękny — ale nie zostawiał miejsca na to, co naprawdę ludzkie.",
    ],
    cien: `Człowiek w cieniu tej energii używa duchowości jako tarczy przed ludzkim bólem. Boi się zwyczajności. Nosi subtelną pychę w szatach pokory. Czuje się ponad ludzkie zmagania, tracąc przy tym kontakt z tym, co w życiu najpiękniejsze i najautentyczniejsze. Prawdziwa pełnia nie jest brakiem cienia — wymaga odwagi spojrzenia w to, co w nas najciemniejsze.`,
    bramy: {
      jasnosc: "Gdzie Twoja mądrość służy Ci do ucieczki przed własnym człowieczeństwem, zamiast je w pełni ukochać?",
      odwaga: "Gdybyś na jeden dzień zrezygnował z bycia głębokim i pozwolił sobie być po prostu zwyczajnym człowiekiem — co byś poczuł, a czego się boisz poczuć?",
      zrozumienie: "Czy potrafisz z miłością pomyśleć o tych częściach siebie, które wciąż próbujesz ukryć przed światem — i co by się stało, gdyby one też były święte?",
    },
    to_zostawiam: [
      "Przymus doskonałości — ciężar udawania, że już wszystko wiem i jestem ponad wszystko",
      "Potrzebę oceniania — dzielenie życia na dobre i złe chwile zamiast widzenia jednego obrazu",
      "Duchową samotność — pozwolę sobie wrócić do ludzi jako zwykły człowiek, który po prostu kocha",
    ],
    zabieram: [
      "Łagodność spojrzenia — patrzenie na własne błędy z taką czułością, jak na błędy dziecka",
      "Prawdę o sobie — gotowość, by uznać, że każda moja część, nawet najciemniejsza, ma swoje miejsce",
      "Spokój serca — niemusienie bycia idealnym, by być kompletnym",
    ],
    skala: [
      "Czuję, że moja wiedza jest wciąż tylko w głowie, a serce boi się tego, co w nim nieładne.",
      "Zaczynam dostrzegać swoje ukryte lęki i potrafię uśmiechnąć się do nich zamiast uciekać.",
      "Moje światło i mój mrok przestały ze sobą walczyć — a zaczęły się wspierać.",
    ],
  },
];
// ═══════════════════════════════════════════════════════════════
// LOCALSTORAGE
// ═══════════════════════════════════════════════════════════════
const LS = {
  get: (k) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

function initPostacie() {
  const saved = LS.get("mandala_v3_postacie");
  if (saved && saved.length === 36) {
    return POSTACIE_BAZA.map((base, i) => ({
      ...base,
      poziom: saved[i]?.poziom || 0,
      mojeSlowoPrzed: saved[i]?.mojeSlowoPrzed || "",
      mojeSlowoZabiera: saved[i]?.mojeSlowoZabiera || "",
      odpowiedzJasnosc: saved[i]?.odpowiedzJasnosc || "",
      odpowiedzOdwaga: saved[i]?.odpowiedzOdwaga || "",
      odpowiedzZrozumienie: saved[i]?.odpowiedzZrozumienie || "",
    }));
  }
  return POSTACIE_BAZA.map(p => ({
    ...p,
    poziom: 0,
    mojeSlowoPrzed: "",
    mojeSlowoZabiera: "",
    odpowiedzJasnosc: "",
    odpowiedzOdwaga: "",
    odpowiedzZrozumienie: "",
  }));
}

function savePostacie(postacie) {
  LS.set("mandala_v3_postacie", postacie.map(p => ({
    id: p.id,
    poziom: p.poziom,
    mojeSlowoPrzed: p.mojeSlowoPrzed,
    mojeSlowoZabiera: p.mojeSlowoZabiera,
    odpowiedzJasnosc: p.odpowiedzJasnosc || "",
    odpowiedzOdwaga: p.odpowiedzOdwaga || "",
    odpowiedzZrozumienie: p.odpowiedzZrozumienie || "",
  })));
}

// ═══════════════════════════════════════════════════════════════
// SVG MANDALA
// ═══════════════════════════════════════════════════════════════
function polar(cx, cy, r, deg) {
  const rad = (deg - 90) * Math.PI / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcPath(cx, cy, rIn, rOut, aDeg, bDeg, gap = 0.7) {
  const a1 = aDeg + gap, a2 = bDeg - gap;
  const [x1, y1] = polar(cx, cy, rIn, a1);
  const [x2, y2] = polar(cx, cy, rIn, a2);
  const [x3, y3] = polar(cx, cy, rOut, a2);
  const [x4, y4] = polar(cx, cy, rOut, a1);
  const lg = (a2 - a1) > 180 ? 1 : 0;
  return `M${x1} ${y1} A${rIn} ${rIn} 0 ${lg} 1 ${x2} ${y2} L${x3} ${y3} A${rOut} ${rOut} 0 ${lg} 0 ${x4} ${y4}Z`;
}

function Mandala({ postacie, dziennaId, onClickPostac }) {
  const CX = 300, CY = 300;
  const RC = 48, R1 = 100, R2 = 152, R3 = 200;
  const DEG = 360 / 36;
  const allDone = postacie.every(p => p.poziom === 3);

  return (
    <svg viewBox="0 0 600 600" style={{ width: "100%", maxWidth: 540, display: "block", margin: "0 auto" }}>
      <defs>
        <filter id="gGold" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="gL3" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="gFull" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="b" /><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5EFE6" stopOpacity="0.55"/>
          <stop offset="100%" stopColor="#EDE4D6" stopOpacity="0.1"/>
        </radialGradient>
        <radialGradient id="cGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor={allDone ? "#FFF6D0" : "#F2EBE0"}/>
          <stop offset="100%" stopColor={allDone ? "#D4A840" : "#DDD5C8"}/>
        </radialGradient>
      </defs>

      <circle cx={CX} cy={CY} r={R3+25} fill="url(#bgGrad)"/>
      <circle cx={CX} cy={CY} r={R3+12} fill="none" stroke="#C9A84C" strokeWidth={0.4} strokeOpacity={0.18} strokeDasharray="2 4"/>
      <circle cx={CX} cy={CY} r={R3+6}  fill="none" stroke="#C9A84C" strokeWidth={0.3} strokeOpacity={0.12}/>
      {[RC,R1,R2,R3].map(r=><circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="#C9A84C" strokeWidth={r===RC?0.7:0.3} strokeOpacity={0.2}/>)}
      {Array.from({length:36},(_,i)=>{
        const [x1,y1]=polar(CX,CY,RC,i*DEG);
        const [x2,y2]=polar(CX,CY,R3,i*DEG);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C9A84C" strokeWidth={0.25} strokeOpacity={0.15}/>;
      })}

      {postacie.map((p,i)=>{
        const a1=i*DEG, a2=a1+DEG;
        const pal=PALETA[p.paletaIdx];
        const isDz=p.id===dziennaId;
        return (
          <g key={p.id} onClick={()=>onClickPostac(p)} style={{cursor:"pointer"}}>
            <path d={arcPath(CX,CY,RC,R1,a1,a2)} fill={p.poziom>=1?pal.l1:"transparent"} fillOpacity={p.poziom>=1?0.58:0} stroke={isDz?"#C9A84C":"#A09080"} strokeWidth={isDz?1:0.3} strokeOpacity={isDz?0.6:0.18} style={{transition:"fill-opacity 0.5s"}}/>
            <path d={arcPath(CX,CY,R1,R2,a1,a2)} fill={p.poziom>=2?pal.l2:"transparent"} fillOpacity={p.poziom>=2?0.72:0} stroke={isDz?"#C9A84C":"#A09080"} strokeWidth={isDz?1:0.3} strokeOpacity={isDz?0.6:0.18} style={{transition:"fill-opacity 0.5s"}}/>
            <path d={arcPath(CX,CY,R2,R3,a1,a2)} fill={p.poziom>=3?pal.l3:"transparent"} fillOpacity={p.poziom>=3?0.88:0} stroke={isDz?"#C9A84C":"#A09080"} strokeWidth={isDz?1:0.3} strokeOpacity={isDz?0.6:0.18} filter={p.poziom>=3?"url(#gL3)":undefined} style={{transition:"fill-opacity 0.5s"}}/>
            {isDz&&<path d={arcPath(CX,CY,RC-3,R3+5,a1,a2,0.3)} fill="none" stroke="#C9A84C" strokeWidth={1.8} strokeOpacity={0.65} filter="url(#gGold)" style={{pointerEvents:"none"}}/>}
            <path d={arcPath(CX,CY,RC,R3,a1,a2)} fill="transparent" stroke="transparent" strokeWidth={1} onMouseEnter={e=>{e.currentTarget.style.fill="rgba(201,168,76,0.06)"}} onMouseLeave={e=>{e.currentTarget.style.fill="transparent"}}/>
          </g>
        );
      })}

      <circle cx={CX} cy={CY} r={RC} fill="url(#cGrad)" stroke="#C9A84C" strokeWidth={allDone?1.5:0.8} strokeOpacity={allDone?0.75:0.3} filter={allDone?"url(#gFull)":undefined}/>
      {Array.from({length:8},(_,i)=>{
        const a=i*45*Math.PI/180;
        const pr=20, pcx=CX+pr*Math.cos(a), pcy=CY+pr*Math.sin(a);
        return <ellipse key={i} cx={pcx} cy={pcy} rx={8} ry={16} transform={`rotate(${i*45} ${pcx} ${pcy})`} fill={allDone?"#C9A84C":"#C0B8AC"} fillOpacity={allDone?0.72:0.22} stroke={allDone?"#D4A84B":"#C9A84C"} strokeWidth={0.4} strokeOpacity={allDone?0.85:0.28}/>;
      })}
      <circle cx={CX} cy={CY} r={RC*0.28} fill={allDone?"#C9A84C":"#D0C8BE"} fillOpacity={allDone?0.92:0.5} filter={allDone?"url(#gGold)":undefined}/>
      {allDone&&<circle cx={CX} cy={CY} r={RC*0.14} fill="#FFF8EE" fillOpacity={0.95}/>}
    </svg>
  );
}

function CheckItem({ item, kolor, przekreslenie }) {
  const [checked, setChecked] = useState(false);
  const pal = kolor;
  return (
    <div onClick={()=>setChecked(c=>!c)} style={{display:"flex",gap:"0.7rem",marginBottom:"0.55rem",alignItems:"center",cursor:"pointer"}}>
      <span style={{width:16,height:16,border:`1.5px solid ${checked?pal.l3:pal.l2}`,borderRadius:2,flexShrink:0,display:"inline-flex",alignItems:"center",justifyContent:"center",background:checked?pal.l2:"transparent",transition:"all 0.2s"}}>
        {checked && <span style={{color:"#fff",fontSize:"0.65rem",lineHeight:1}}>✓</span>}
      </span>
      <span style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"0.95rem",color:checked?"#9B845A":"#5A4535",textDecoration:(checked&&przekreslenie)?"line-through":"none",transition:"all 0.2s"}}>{item}</span>
    </div>
  );
}


const BRAMY_CONFIG = {
  jasnosc:     { ikona: "🌕", nazwa: "Brama Jasności",    klucz: "odpowiedzJasnosc" },
  odwaga:      { ikona: "🔥", nazwa: "Brama Odwagi",      klucz: "odpowiedzOdwaga" },
  zrozumienie: { ikona: "🌿", nazwa: "Brama Zrozumienia", klucz: "odpowiedzZrozumienie" },
};

function ModalPostaci({ postac, aktywnaB, onZamknij, onZmienPoziom, onZapis }) {
  const [poziom, setPoziom]           = useState(postac.poziom);
  const [slowoPrzed, setSlowoPrzed]   = useState(postac.mojeSlowoPrzed || "");
  const [slowoZabiera, setSlowoZabiera] = useState(postac.mojeSlowoZabiera || "");
  const [odpJasnosc, setOdpJasnosc]   = useState(postac.odpowiedzJasnosc || "");
  const [odpOdwaga, setOdpOdwaga]     = useState(postac.odpowiedzOdwaga || "");
  const [odpZrozumienie, setOdpZrozumienie] = useState(postac.odpowiedzZrozumienie || "");
  const [zakladka, setZakladka]       = useState("legenda");
  const pal = PALETA[postac.paletaIdx];
  const maLegendę = postac.legenda && !postac.legenda.startsWith("Ta postać czeka");

  useEffect(() => {
    setPoziom(postac.poziom);
    setSlowoPrzed(postac.mojeSlowoPrzed || "");
    setSlowoZabiera(postac.mojeSlowoZabiera || "");
    setOdpJasnosc(postac.odpowiedzJasnosc || "");
    setOdpOdwaga(postac.odpowiedzOdwaga || "");
    setOdpZrozumienie(postac.odpowiedzZrozumienie || "");
    setZakladka("legenda");
  }, [postac.id]);

  const zmien = (l) => { setPoziom(l); onZmienPoziom(postac.id, l); };

  const zapisz = () => {
    onZapis(postac.id, {
      mojeSlowoPrzed: slowoPrzed,
      mojeSlowoZabiera: slowoZabiera,
      odpowiedzJasnosc: odpJasnosc,
      odpowiedzOdwaga: odpOdwaga,
      odpowiedzZrozumienie: odpZrozumienie,
    });
    onZamknij();
  };

  const odpMap = { jasnosc: [odpJasnosc, setOdpJasnosc], odwaga: [odpOdwaga, setOdpOdwaga], zrozumienie: [odpZrozumienie, setOdpZrozumienie] };

  const ZAKLADKI = maLegendę
    ? [{ k:"legenda", l:"Legenda" }, { k:"zycie", l:"W życiu" }, { k:"cwiczenia", l:"Ćwiczenia" }]
    : [{ k:"legenda", l:"Postać" }];

  const aktBrama = aktywnaB && BRAMY_CONFIG[aktywnaB] ? aktywnaB : null;

  // Przycisk Dalej — przechodzi do następnej zakładki, scrolluje do góry modalu
  const idxAkt = ZAKLADKI.findIndex(z => z.k === zakladka);
  const nastZakladka = ZAKLADKI[idxAkt + 1] || null;
  const modalRef = useRef(null);
  const goNext = () => {
    if (nastZakladka) {
      setZakladka(nastZakladka.k);
      if (modalRef.current) modalRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div onClick={e=>e.target===e.currentTarget&&onZamknij()} style={{position:"fixed",inset:0,background:"rgba(18,12,8,0.75)",backdropFilter:"blur(14px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:"1rem"}}>
      <div ref={modalRef} style={{background:"linear-gradient(148deg,#F8F2E9 0%,#EDE4D3 100%)",border:"1px solid rgba(201,168,76,0.22)",maxWidth:540,width:"100%",maxHeight:"92vh",overflowY:"auto",position:"relative",boxShadow:"0 24px 64px rgba(40,25,10,0.25)"}}>
        <div style={{height:4,background:`linear-gradient(90deg,${pal.l1},${pal.l2},${pal.l3})`}}/>
        <div style={{padding:"1.8rem 2rem 0"}}>
          <button onClick={onZamknij} style={{position:"absolute",top:"1.4rem",right:"1.4rem",background:"none",border:"none",cursor:"pointer",color:"#8B7355",fontSize:"1.1rem",opacity:0.55}}>✕</button>
          <div style={{fontSize:"0.56rem",letterSpacing:"0.24em",color:pal.l3,textTransform:"uppercase",marginBottom:"0.35rem"}}>{postac.rod}</div>
          <h2 style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.9rem",color:"#3D2E1E",margin:"0 0 0.15rem",fontWeight:400}}>{postac.nazwa}</h2>
          <div style={{fontSize:"0.62rem",letterSpacing:"0.22em",color:"#C9A84C",textTransform:"uppercase",marginBottom:"0.8rem"}}>{postac.slowo_mocy}</div>
          <div style={{display:"flex",gap:3,marginBottom:"1.2rem"}}>
            {[1,2,3].map(l=>(
              <div key={l} style={{height:3,flex:1,borderRadius:2,background:poziom>=l?(l===1?pal.l1:l===2?pal.l2:pal.l3):"rgba(180,165,150,0.2)",transition:"background 0.4s"}}/>
            ))}
          </div>
          <div style={{display:"flex",gap:"0.3rem",marginBottom:"1.4rem",flexWrap:"wrap"}}>
            {ZAKLADKI.map(z=>(
              <button key={z.k} onClick={()=>setZakladka(z.k)} style={{padding:"0.32rem 0.85rem",background:zakladka===z.k?`${pal.l2}30`:"transparent",border:`1px solid ${zakladka===z.k?pal.l2:"rgba(139,115,85,0.2)"}`,cursor:"pointer",fontSize:"0.55rem",letterSpacing:"0.14em",color:zakladka===z.k?pal.l3:"#9B845A",textTransform:"uppercase",transition:"all 0.22s"}}>{z.l}</button>
            ))}
          </div>
        </div>

        <div style={{padding:"0 2rem 2rem"}}>
          {zakladka === "legenda" && (
            <div>
              {maLegendę ? (
                <div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.02rem",color:"#5A4535",lineHeight:1.85,fontStyle:"italic",whiteSpace:"pre-line"}}>{postac.legenda}</div>
              ) : (
                <div style={{textAlign:"center",padding:"2rem 0",color:"#9B845A",fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1rem",fontStyle:"italic",opacity:0.7}}>
                  <div style={{fontSize:"2rem",marginBottom:"1rem",opacity:0.4}}>◈</div>
                  Ta postać czeka na swoje przebudzenie.
                </div>
              )}
              {maLegendę && nastZakladka && (
                <button onClick={goNext} style={{marginTop:"1.8rem",width:"100%",padding:"0.65rem",background:"transparent",border:`1px solid ${pal.l2}`,cursor:"pointer",fontSize:"0.55rem",letterSpacing:"0.22em",color:pal.l3,textTransform:"uppercase"}}>
                  {nastZakladka.l} →
                </button>
              )}
            </div>
          )}

          {zakladka === "zycie" && maLegendę && (
            <div>
              <div style={{fontSize:"0.58rem",letterSpacing:"0.2em",color:pal.l3,textTransform:"uppercase",marginBottom:"1rem"}}>Jak ta energia objawia się w Twoim życiu</div>
              {postac.jak_objawia_sie.map((item, i) => (
                <div key={i} style={{display:"flex",gap:"0.8rem",marginBottom:"0.9rem",alignItems:"flex-start"}}>
                  <span style={{color:pal.l2,fontSize:"0.7rem",marginTop:"0.2rem",flexShrink:0}}>◦</span>
                  <p style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1rem",color:"#5A4535",margin:0,lineHeight:1.7}}>{item}</p>
                </div>
              ))}
              {nastZakladka && (
                <button onClick={goNext} style={{marginTop:"1.8rem",width:"100%",padding:"0.65rem",background:"transparent",border:`1px solid ${pal.l2}`,cursor:"pointer",fontSize:"0.55rem",letterSpacing:"0.22em",color:pal.l3,textTransform:"uppercase"}}>
                  {nastZakladka.l} →
                </button>
              )}
            </div>
          )}

          {zakladka === "cwiczenia" && maLegendę && (
            <div>
              {aktBrama && (() => {
                const b = BRAMY_CONFIG[aktBrama];
                const [odp, setOdp] = odpMap[aktBrama];
                const hasOdp = odp && odp.trim().length > 0;
                return (
                  <div style={{marginBottom:"2rem"}}>
                    <div style={{fontSize:"0.55rem",letterSpacing:"0.22em",color:pal.l3,textTransform:"uppercase",marginBottom:"1rem"}}>Twoja brama na dziś</div>
                    <div style={{padding:"1.2rem 1.3rem",background:`${pal.l1}50`,border:`1px solid ${pal.l2}`,marginBottom:"1rem"}}>
                      <div style={{fontSize:"0.56rem",letterSpacing:"0.18em",color:pal.l3,textTransform:"uppercase",marginBottom:"0.55rem"}}>{b.ikona} {b.nazwa}</div>
                      <p style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.08rem",color:"#3D2E1E",margin:0,lineHeight:1.72}}>{postac.bramy[aktBrama]}</p>
                    </div>
                    <div style={{fontSize:"0.56rem",letterSpacing:"0.18em",color:"#9B845A",textTransform:"uppercase",marginBottom:"0.5rem"}}>Moja refleksja</div>
                    <textarea value={odp} onChange={e => setOdp(e.target.value)} placeholder="Zapisz swoją odpowiedź..." style={{width:"100%",minHeight:110,background:"rgba(255,255,255,0.55)",border:`1px solid ${hasOdp ? pal.l2 : "rgba(139,115,85,0.2)"}`,padding:"0.85rem",fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"0.97rem",color:"#4A3828",resize:"vertical",outline:"none",boxSizing:"border-box",lineHeight:1.7,transition:"border-color 0.3s"}}/>
                    <div style={{width:"38px",height:1,background:`${pal.l2}60`,margin:"1.5rem 0"}}/>
                  </div>
                );
              })()}

              <div style={{width:"38px",height:1,background:"rgba(201,168,76,0.3)",margin:"0 0 1.8rem"}}/>

              <div style={{marginBottom:"1.8rem"}}>
                <div style={{fontSize:"0.58rem",letterSpacing:"0.2em",color:pal.l3,textTransform:"uppercase",marginBottom:"0.8rem"}}>🌑 To zostawiam</div>
                {postac.to_zostawiam.map((item,i)=>(
                  <CheckItem key={i} item={item} kolor={pal} przekreslenie={true}/>
                ))}
                <div style={{marginTop:"0.85rem",display:"flex",alignItems:"center",gap:"0.6rem"}}>
                  <span style={{fontSize:"0.58rem",letterSpacing:"0.15em",color:"#9B845A",textTransform:"uppercase",whiteSpace:"nowrap"}}>Moje słowo:</span>
                  <input value={slowoPrzed} onChange={e=>setSlowoPrzed(e.target.value)} placeholder="___________" style={{border:"none",borderBottom:`1px solid ${pal.l2}`,background:"transparent",fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1rem",color:"#3D2E1E",outline:"none",width:160,padding:"0.1rem 0.2rem"}}/>
                </div>
              </div>

              <div style={{marginBottom:"1.8rem"}}>
                <div style={{fontSize:"0.58rem",letterSpacing:"0.2em",color:pal.l3,textTransform:"uppercase",marginBottom:"0.8rem"}}>🌿 Z tej energii zabieram</div>
                {postac.zabieram.map((item,i)=>(
                  <CheckItem key={i} item={item} kolor={pal} przekreslenie={false}/>
                ))}
                <div style={{marginTop:"0.85rem",display:"flex",alignItems:"center",gap:"0.6rem"}}>
                  <span style={{fontSize:"0.58rem",letterSpacing:"0.15em",color:"#9B845A",textTransform:"uppercase",whiteSpace:"nowrap"}}>Moje słowo:</span>
                  <input value={slowoZabiera} onChange={e=>setSlowoZabiera(e.target.value)} placeholder="___________" style={{border:"none",borderBottom:`1px solid ${pal.l2}`,background:"transparent",fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1rem",color:"#3D2E1E",outline:"none",width:160,padding:"0.1rem 0.2rem"}}/>
                </div>
              </div>

              <div style={{marginBottom:"1.5rem"}}>
                <div style={{fontSize:"0.58rem",letterSpacing:"0.2em",color:pal.l3,textTransform:"uppercase",marginBottom:"0.8rem"}}>Skala integracji</div>
                <div style={{display:"flex",flexDirection:"column",gap:"0.5rem"}}>
                  {postac.skala.map((opis,i)=>(
                    <div key={i} onClick={()=>zmien(i+1)} style={{display:"flex",gap:"0.8rem",alignItems:"flex-start",padding:"0.7rem 0.9rem",background:poziom===i+1?`${pal.l2}25`:"rgba(255,255,255,0.35)",border:`1px solid ${poziom===i+1?pal.l2:"rgba(139,115,85,0.18)"}`,cursor:"pointer",transition:"all 0.25s"}}>
                      <span style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.1rem",color:pal.l2,fontWeight:400,flexShrink:0,lineHeight:1}}>{i+1}</span>
                      <span style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"0.92rem",color:"#5A4535",lineHeight:1.55}}>{opis}</span>
                    </div>
                  ))}
                </div>
                <button onClick={()=>zmien(0)} style={{marginTop:"0.6rem",background:"transparent",border:"none",cursor:"pointer",fontSize:"0.52rem",letterSpacing:"0.15em",color:"#B0A090",textTransform:"uppercase"}}>wyzeruj poziom</button>
              </div>

              <button onClick={zapisz} style={{width:"100%",background:`${pal.l1}60`,border:`1px solid ${pal.l2}`,padding:"0.75rem",cursor:"pointer",fontSize:"0.58rem",letterSpacing:"0.22em",color:pal.l3,textTransform:"uppercase",marginTop:"0.5rem"}}>
                Zapisz i wróć do mandali
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// LISTA KAFELKÓW
// ═══════════════════════════════════════════════════════════════
function ListaPostaci({ postacie, dziennaId, onClickPostac }) {
  const [filtr, setFiltr] = useState("wszystkie");
  const RODY = ["wszystkie","Ród Uwikłania","Ród Ognia","Ród Tożsamości","Ród Przejścia","Ród Mgły","Ród Integracji"];
  const widoczne = filtr === "wszystkie" ? postacie : postacie.filter(p => p.rod === filtr);

  return (
    <div style={{width:"100%",maxWidth:560,marginTop:"2.5rem"}}>
      <div style={{fontSize:"0.56rem",letterSpacing:"0.28em",color:"#9B845A",textTransform:"uppercase",marginBottom:"1rem",textAlign:"center"}}>Mapa postaci</div>
      <div style={{display:"flex",gap:"0.35rem",marginBottom:"1rem",flexWrap:"wrap"}}>
        {RODY.map(r=>(
          <button key={r} onClick={()=>setFiltr(r)} style={{padding:"0.3rem 0.75rem",background:filtr===r?"rgba(201,168,76,0.15)":"transparent",border:`1px solid ${filtr===r?"rgba(201,168,76,0.45)":"rgba(139,115,85,0.18)"}`,cursor:"pointer",fontSize:"0.52rem",letterSpacing:"0.12em",color:filtr===r?"#9B845A":"#B0A090",textTransform:"uppercase",transition:"all 0.22s"}}>{r==="wszystkie"?"wszystkie":r.replace("Ród ","")}</button>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:"0.4rem"}}>
        {widoczne.map(p=>{
          const pal=PALETA[p.paletaIdx];
          const isDz=p.id===dziennaId;
          const maLeg=p.legenda&&!p.legenda.startsWith("Ta postać");
          return (
            <div key={p.id} onClick={()=>onClickPostac(p)} style={{padding:"0.62rem 0.72rem",background:isDz?"rgba(201,168,76,0.07)":"rgba(255,255,255,0.32)",border:`1px solid ${isDz?"rgba(201,168,76,0.35)":"rgba(139,115,85,0.13)"}`,borderLeft:`2.5px solid ${p.poziom>0?pal.l2:"rgba(180,165,150,0.25)"}`,cursor:"pointer",transition:"all 0.22s",opacity:maLeg?1:0.65}}
              onMouseEnter={e=>{e.currentTarget.style.background="rgba(201,168,76,0.06)"}}
              onMouseLeave={e=>{e.currentTarget.style.background=isDz?"rgba(201,168,76,0.07)":"rgba(255,255,255,0.32)"}}
            >
              <div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"0.83rem",color:"#3D2E1E",marginBottom:"0.28rem",lineHeight:1.3}}>{p.nazwa}</div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <span style={{fontSize:"0.5rem",letterSpacing:"0.08em",color:"#9B845A",textTransform:"uppercase"}}>{p.rod.replace("Ród ","")}</span>
                <span style={{display:"flex",gap:2,alignItems:"center"}}>
                  {p.poziom===0&&<span style={{width:5,height:5,borderRadius:"50%",border:`1px solid ${pal.l2}`,opacity:0.35,display:"inline-block"}}/>}
                  {p.poziom===1&&<span style={{width:5,height:5,borderRadius:"50%",background:pal.l1,display:"inline-block"}}/>}
                  {p.poziom===2&&<>{[0,1].map(j=><span key={j} style={{width:5,height:5,borderRadius:"50%",background:pal.l2,display:"inline-block"}}/>)}</>}
                  {p.poziom===3&&<span style={{fontSize:10,color:"#C9A84C"}}>✦</span>}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MINI MANDALA
// ═══════════════════════════════════════════════════════════════
function MiniMandala() {
  const mkPath = (rIn, rOut, a1, a2) => {
    const gap = 0.7, a1g = a1+gap, a2g = a2-gap;
    const xy = (r,a) => [50+r*Math.cos((a-90)*Math.PI/180), 50+r*Math.sin((a-90)*Math.PI/180)];
    const [x1,y1]=xy(rIn,a1g),[x2,y2]=xy(rIn,a2g),[x3,y3]=xy(rOut,a2g),[x4,y4]=xy(rOut,a1g);
    return `M${x1} ${y1} A${rIn} ${rIn} 0 0 1 ${x2} ${y2} L${x3} ${y3} A${rOut} ${rOut} 0 0 0 ${x4} ${y4}Z`;
  };
  return (
    <svg viewBox="0 0 100 100" style={{width:68,marginBottom:"1.8rem",opacity:0.65}}>
      {Array.from({length:12},(_,i)=>{
        const pal=PALETA[i%8], a1=i*30, a2=a1+28;
        return (<g key={i}>
          <path d={mkPath(16,28,a1,a2)} fill={pal.l1} fillOpacity={0.55} stroke="#C9A84C" strokeWidth={0.3} strokeOpacity={0.3}/>
          <path d={mkPath(28,40,a1,a2)} fill={pal.l2} fillOpacity={0.3}  stroke="#C9A84C" strokeWidth={0.3} strokeOpacity={0.2}/>
        </g>);
      })}
      <circle cx={50} cy={50} r={14} fill="#F2EBE0" stroke="#C9A84C" strokeWidth={0.5} strokeOpacity={0.35}/>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════
// EKRAN IMIĘ
// ═══════════════════════════════════════════════════════════════
function EkranImie({ onDalej }) {
  const [imie, setImie] = useState("");
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem"}}>
      <div style={{textAlign:"center",maxWidth:380,width:"100%"}}>
        <MiniMandala />
        <div style={{fontSize:"0.6rem",letterSpacing:"0.42em",color:"#C9A84C",textTransform:"uppercase",marginBottom:"1.6rem"}}>Mandala Przemiany</div>
        <h1 style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"2.7rem",color:"#3D2E1E",margin:"0 0 0.3rem",fontWeight:300,lineHeight:1.18}}>Witaj<br/>w drodze</h1>
        <div style={{width:38,height:1,background:"rgba(201,168,76,0.42)",margin:"1.3rem auto"}}/>
        <p style={{fontFamily:"'Cormorant Garamond',Georgia,serif",color:"#7A6050",fontSize:"1rem",fontStyle:"italic",lineHeight:1.78,marginBottom:"2rem"}}>
          Mandala to mapa. 36 postaci czeka na odkrycie.<br/>Każda zna część Twojej historii.
        </p>
        <div style={{fontSize:"0.58rem",letterSpacing:"0.22em",color:"#9B845A",textTransform:"uppercase",marginBottom:"0.55rem"}}>Jak mam się do Ciebie zwracać?</div>
        <input value={imie} onChange={e=>setImie(e.target.value)} onKeyDown={e=>e.key==="Enter"&&imie.trim()&&onDalej(imie.trim())} placeholder="Twoje imię..." style={{width:"100%",padding:"0.82rem 1rem",background:"rgba(255,255,255,0.52)",border:"1px solid rgba(139,115,85,0.26)",fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.05rem",color:"#3D2E1E",textAlign:"center",outline:"none",boxSizing:"border-box"}}/>
        <button onClick={()=>imie.trim()&&onDalej(imie.trim())} disabled={!imie.trim()} style={{marginTop:"0.9rem",width:"100%",padding:"0.82rem",background:imie.trim()?"rgba(201,168,76,0.12)":"transparent",border:"1px solid rgba(201,168,76,0.36)",cursor:imie.trim()?"pointer":"default",fontSize:"0.58rem",letterSpacing:"0.3em",color:imie.trim()?"#9B845A":"#C0B0A0",textTransform:"uppercase",transition:"all 0.32s"}}>Wejdź</button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// EKRAN BRAMY
// ═══════════════════════════════════════════════════════════════
const BRAMY_WYBORU = [
  { klucz:"jasnosc",     ikona:"🌕", nazwa:"Brama Jasności",    opis:"Chcę zobaczyć coś wyraźniej — wzorzec, sytuację, schemat.", kolor:PALETA[2] },
  { klucz:"odwaga",      ikona:"🔥", nazwa:"Brama Odwagi",      opis:"Chcę podjąć decyzję, przełamać coś, zrobić krok.",          kolor:PALETA[3] },
  { klucz:"zrozumienie", ikona:"🌿", nazwa:"Brama Zrozumienia", opis:"Chcę dotknąć emocji, zrozumieć skąd coś pochodzi.",         kolor:PALETA[1] },
];

function EkranBramy({ imie, onDalej }) {
  const [wybrana, setWybrana] = useState(null);
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem"}}>
      <div style={{textAlign:"center",maxWidth:420,width:"100%"}}>
        <MiniMandala />
        <div style={{fontSize:"0.56rem",letterSpacing:"0.38em",color:"#C9A84C",textTransform:"uppercase",marginBottom:"0.5rem"}}>◈ Mandala Przemiany ◈</div>
        <h2 style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.9rem",color:"#3D2E1E",margin:"0 0 0.2rem",fontWeight:300,lineHeight:1.25}}>Czego dziś potrzebujesz,</h2>
        <h2 style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.9rem",color:"#C9A84C",margin:"0 0 1.8rem",fontWeight:400,fontStyle:"italic",lineHeight:1.25}}>{imie}?</h2>

        <div style={{display:"flex",flexDirection:"column",gap:"0.75rem",marginBottom:"2rem"}}>
          {BRAMY_WYBORU.map(b => {
            const pal = b.kolor;
            const selected = wybrana === b.klucz;
            return (
              <button key={b.klucz} onClick={()=>setWybrana(b.klucz)} style={{padding:"1.1rem 1.4rem",background:selected?`${pal.l1}90`:"rgba(255,255,255,0.38)",border:`1.5px solid ${selected?pal.l2:"rgba(139,115,85,0.2)"}`,cursor:"pointer",textAlign:"left",transition:"all 0.28s",position:"relative"}}>
                {selected && <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:pal.l2}}/>}
                <div style={{display:"flex",alignItems:"flex-start",gap:"0.9rem"}}>
                  <span style={{fontSize:"1.1rem",lineHeight:1,marginTop:"0.15rem",flexShrink:0}}>{b.ikona}</span>
                  <div>
                    <div style={{fontSize:"0.58rem",letterSpacing:"0.2em",color:selected?pal.l3:"#9B845A",textTransform:"uppercase",marginBottom:"0.3rem",transition:"color 0.28s"}}>{b.nazwa}</div>
                    <div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"0.97rem",color:"#5A4535",lineHeight:1.55,fontStyle:"italic"}}>{b.opis}</div>
                  </div>
                </div>
              </button>
            );
          })}

          <button onClick={()=>onDalej(null, true)} style={{padding:"1.1rem 1.4rem",background:"rgba(255,255,255,0.38)",border:"1.5px solid rgba(139,115,85,0.2)",cursor:"pointer",textAlign:"left",transition:"all 0.28s"}}
            onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.58)"}}
            onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.38)"}}>
            <div style={{display:"flex",alignItems:"flex-start",gap:"0.9rem"}}>
              <span style={{fontSize:"1.1rem",lineHeight:1,marginTop:"0.15rem",flexShrink:0}}>🎲</span>
              <div>
                <div style={{fontSize:"0.58rem",letterSpacing:"0.2em",color:"#9B845A",textTransform:"uppercase",marginBottom:"0.3rem"}}>Zdaj się na los</div>
                <div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"0.97rem",color:"#5A4535",lineHeight:1.55,fontStyle:"italic"}}>Nie wiem czego potrzebuję — niech mandala wybierze za mnie.</div>
              </div>
            </div>
          </button>
        </div>

        <button onClick={()=>wybrana && onDalej(wybrana, true)} disabled={!wybrana} style={{width:"100%",padding:"0.85rem",background:wybrana?"rgba(201,168,76,0.12)":"transparent",border:"1px solid rgba(201,168,76,0.36)",cursor:wybrana?"pointer":"default",fontSize:"0.58rem",letterSpacing:"0.3em",color:wybrana?"#9B845A":"#C0B0A0",textTransform:"uppercase",transition:"all 0.32s",marginBottom:"1rem"}}>
          {wybrana ? "✦ Losuj postać" : "Wybierz bramę aby losować"}
        </button>
        <button onClick={()=>onDalej(null, false)} style={{background:"none",border:"none",cursor:"pointer",fontSize:"0.52rem",letterSpacing:"0.15em",color:"#C0B0A0",textTransform:"uppercase"}}>
          wejdź do mandali bez losowania
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// GŁÓWNA APLIKACJA
// ═══════════════════════════════════════════════════════════════
export default function MandalaApp() {
  const [imie, setImie]         = useState(()=>LS.get("mandala_v3_imie")||"");
  const [aktywnaB, setAktywnaB] = useState(()=>LS.get("mandala_v3_brama_dzis")||null);
  const [postacie, setPostacie] = useState(initPostacie);
  const [modal, setModal]       = useState(null);
  const [ekran, setEkran]       = useState(() => {
    const savedImie = LS.get("mandala_v3_imie");
    if (!savedImie) return "imie";
    const today = new Date().toDateString();
    const savedData = LS.get("mandala_v3_brama_data");
    return savedData === today ? "mandala" : "brama";
  });

  const dziennaId     = postacie[Math.floor(Date.now()/86400000)%36].id;
  const dziennaPostac = postacie.find(p=>p.id===dziennaId);
  const allDone       = postacie.every(p=>p.poziom===3);
  const ukonczone     = postacie.filter(p=>p.poziom===3).length;
  const aktywne       = postacie.filter(p=>p.poziom>0).length;

  const handleImie = (n) => { LS.set("mandala_v3_imie",n); setImie(n); setEkran("brama"); };

  const handleBrama = (brama, losuj = false) => {
    const today = new Date().toDateString();
    LS.set("mandala_v3_brama_dzis", brama);
    LS.set("mandala_v3_brama_data", today);
    setAktywnaB(brama);
    setEkran("mandala");
    if (losuj) {
      setTimeout(() => { setModal(postacie[Math.floor(Math.random()*36)]); }, 80);
    }
  };

  const zmienPoziom = (id: string,lvl: number) => setPostacie(prev=>{
    const nowe=prev.map(p=>p.id===id?{...p,poziom:lvl}:p);
    savePostacie(nowe); return nowe;
  });

  const zapisDane = (id,dane) => setPostacie(prev=>{
    const nowe=prev.map(p=>p.id===id?{...p,...dane}:p);
    savePostacie(nowe); return nowe;
  });

  const openPostac = (p) => setModal(postacie.find(x=>x.id===p.id));

  useEffect(()=>{
    if(modal) setModal(prev => prev ? postacie.find(p=>p.id===prev.id) : null);
  },[postacie]);

  if (ekran === "imie")  return <Shell><EkranImie  onDalej={handleImie}/></Shell>;
  if (ekran === "brama") return <Shell><EkranBramy imie={imie} onDalej={handleBrama}/></Shell>;

  const bramaCfg = aktywnaB ? BRAMY_WYBORU.find(b=>b.klucz===aktywnaB) : null;

  return (
    <Shell>
      <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",padding:"2rem 1rem 5rem"}}>
        <header style={{textAlign:"center",marginBottom:"1.8rem",width:"100%",maxWidth:560}}>
          <div style={{fontSize:"0.56rem",letterSpacing:"0.42em",color:"#C9A84C",textTransform:"uppercase",marginBottom:"0.3rem"}}>◈ Mandala Przemiany ◈</div>
          <div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"0.9rem",color:"#7A6050",fontStyle:"italic"}}>{imie}</div>
          <div style={{marginTop:"0.8rem"}}>
            {bramaCfg ? (
              <button onClick={()=>{ LS.set("mandala_v3_brama_data",null); setEkran("brama"); }} style={{display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.38rem 1rem",background:`${bramaCfg.kolor.l1}60`,border:`1px solid ${bramaCfg.kolor.l2}`,cursor:"pointer",transition:"all 0.22s"}}>
                <span style={{fontSize:"0.85rem",lineHeight:1}}>{bramaCfg.ikona}</span>
                <span style={{fontSize:"0.52rem",letterSpacing:"0.18em",color:bramaCfg.kolor.l3,textTransform:"uppercase"}}>{bramaCfg.nazwa}</span>
                <span style={{fontSize:"0.48rem",letterSpacing:"0.12em",color:"#B0A090",textTransform:"uppercase",borderLeft:"1px solid rgba(139,115,85,0.25)",paddingLeft:"0.5rem"}}>zmień</span>
              </button>
            ) : (
              <button onClick={()=>setEkran("brama")} style={{display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.38rem 1rem",background:"rgba(255,255,255,0.35)",border:"1px solid rgba(139,115,85,0.25)",cursor:"pointer"}}>
                <span style={{fontSize:"0.85rem",opacity:0.5}}>◈</span>
                <span style={{fontSize:"0.52rem",letterSpacing:"0.18em",color:"#9B845A",textTransform:"uppercase"}}>Wybierz bramę dnia</span>
              </button>
            )}
          </div>
        </header>

        <div style={{width:"100%",maxWidth:560}}>
          <Mandala postacie={postacie} dziennaId={dziennaId} onClickPostac={openPostac}/>
        </div>

        <div style={{marginTop:"1.5rem",marginBottom:"1.2rem",padding:"1.1rem 2rem",background:"rgba(255,255,255,0.32)",border:"1px solid rgba(201,168,76,0.18)",textAlign:"center",maxWidth:340,width:"100%"}}>
          <div style={{fontSize:"0.52rem",letterSpacing:"0.28em",color:"#9B845A",textTransform:"uppercase",marginBottom:"0.35rem"}}>Postać dnia</div>
          <div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.28rem",color:"#3D2E1E",marginBottom:"0.2rem"}}>{dziennaPostac?.nazwa}</div>
          <div style={{fontSize:"0.6rem",letterSpacing:"0.22em",color:"#C9A84C",textTransform:"uppercase",marginBottom:"0.75rem"}}>{dziennaPostac?.slowo_mocy}</div>
          <button onClick={()=>openPostac(dziennaPostac)} style={{background:"transparent",border:"1px solid rgba(201,168,76,0.32)",padding:"0.38rem 1.1rem",cursor:"pointer",fontSize:"0.52rem",letterSpacing:"0.2em",color:"#9B845A",textTransform:"uppercase"}}>Otwórz</button>
        </div>

        <div style={{display:"flex",gap:"1rem",alignItems:"center",flexWrap:"wrap",justifyContent:"center",marginBottom:"1rem"}}>
          <span style={{fontSize:"0.55rem",letterSpacing:"0.14em",color:"#B0A090",textTransform:"uppercase"}}>W drodze: {aktywne} · Pełne: {ukonczone}/36</span>
          <button onClick={()=>openPostac(postacie[Math.floor(Math.random()*36)])} style={{background:"rgba(201,168,76,0.1)",border:"1px solid rgba(201,168,76,0.35)",padding:"0.42rem 1.2rem",cursor:"pointer",fontSize:"0.55rem",letterSpacing:"0.2em",color:"#9B845A",textTransform:"uppercase"}}>Losuj postać</button>
        </div>

        <div style={{width:"100%",maxWidth:340,height:2,background:"rgba(139,115,85,0.1)",marginBottom:"0.6rem"}}>
          <div style={{height:"100%",width:`${(ukonczone/36)*100}%`,background:"rgba(201,168,76,0.6)",transition:"width 0.6s"}}/>
        </div>

        {allDone&&<div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",color:"#C9A84C",fontSize:"1rem",fontStyle:"italic",textAlign:"center",marginBottom:"1rem"}}>Zobaczyłaś swój wzorzec. Teraz tworzysz go świadomie.</div>}

        <ListaPostaci postacie={postacie} dziennaId={dziennaId} onClickPostac={openPostac}/>
      </div>

      {modal && (
        <ModalPostaci postac={modal} aktywnaB={aktywnaB} onZamknij={()=>setModal(null)} onZmienPoziom={zmienPoziom} onZapis={zapisDane}/>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');
        *{box-sizing:border-box;}body{margin:0;}
        input::placeholder,textarea::placeholder{color:rgba(90,68,52,0.38);}
        button{transition:all 0.2s;}button:hover{opacity:0.8;}
        ::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-thumb{background:rgba(139,115,85,0.25);border-radius:2px;}
      `}</style>
    </Shell>
  );
}

function Shell({children}){
  return <div style={{minHeight:"100vh",background:"linear-gradient(152deg,#F7F2EA 0%,#EDE5D3 55%,#E5D9C3 100%)"}}>{children}</div>;
}
