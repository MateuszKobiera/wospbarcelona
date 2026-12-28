import { getAboutExtra } from './about-extra-i18n';

// Content for the tabs of the "About us" page (4 languages).
// Figures: WOŚP Foundation communiqués and press coverage of the 33rd/34th Finale (2025/2026).

export type AboutLocale = 'pl' | 'en' | 'es' | 'ca';

export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutSection {
  title: string;
  paragraphs: string[];
}

export interface AboutTimelineItem {
  year: string;
  text: string;
}

export interface AboutTab {
  title: string;
  intro: string;
  stats?: AboutStat[];
  sections: AboutSection[];
  timeline?: { title: string; items: AboutTimelineItem[] };
  callout?: AboutSection;
  sourceNote?: string;
  facts?: string[];
  faq?: { q: string; a: string }[];
  chart?: { title: string; unit: string; items: { label: string; value: number }[] };
  compare?: { title: string; big: string; small: string; note: string };
}

import { getAboutTabLabels, type AboutTabKey } from './about-tabs';
export type { AboutTabKey };

type AboutBase = Omit<AboutContent, 'tabs'>;

export interface AboutContent {
  tabs: Record<AboutTabKey, string>;
  tabContent: Record<Exclude<AboutTabKey, 'barcelona'>, AboutTab>;
}

const pl: AboutBase = {
  tabContent: {
    wosp: {
      title: 'Wielka Orkiestra Świątecznej Pomocy',
      intro:
        'Największa w Polsce organizacja charytatywna, która od ponad trzech dekad kupuje sprzęt medyczny dla szpitali — i przy okazji co roku w styczniu zamienia ulice w jedno wielkie święto.',
      sections: [
        {
          title: 'Skąd się wzięła',
          paragraphs: [
            'Pierwszy Finał odbył się 3 stycznia 1993 roku. Pomysłodawcą był Jerzy Owsiak — dziennikarz radiowy i telewizyjny, współtwórca audycji muzycznych i festiwali. Zbiórkę zorganizowano wspólnie z ówczesną Telewizją Polską, a jej celem był sprzęt dla dziecięcej kardiochirurgii. Nikt nie zakładał, że akcja stanie się coroczną tradycją.',
            'Z jednej zbiórki wyrosła Fundacja Wielka Orkiestra Świątecznej Pomocy, która działa nieprzerwanie od 1993 roku. Dziś Finał to coroczne wydarzenie, w którym uczestniczą miliony ludzi — od wolontariuszy z puszkami, przez darczyńców, po artystów i licytujących.',
          ],
        },
        {
          title: 'Kim jest WOŚP',
          paragraphs: [
            'To fundacja — organizacja pozarządowa działająca w Polsce — której zadaniem jest zbieranie pieniędzy na ratowanie zdrowia i życia dzieci oraz na godną opiekę medyczną nad seniorami. Fundacja sama nie leczy: kupuje urządzenia i przekazuje je szpitalom, które leczą pacjentów bezpłatnie.',
            'Założycielem i wieloletnim szefem fundacji jest Jerzy Owsiak. W grudniu 2026 roku ogłosił, że rezygnuje z kierowania fundacją; fundacja zapewniła, że przygotowania do 35. Finału trwają bez zmian, a sam Owsiak ma pomagać w ich organizacji.',
          ],
        },
        {
          title: 'Jak to działa w praktyce',
          paragraphs: [
            'Kilka miesięcy przed Finałem fundacja ogłasza cel medyczny na dany rok. W dniu Finału (zwykle w niedzielę w styczniu) wolontariusze z puszkami wychodzą na ulice, a równolegle trwają koncerty, licytacje, internetowe zbiórki i e-skarbonki. Wieczorem kończy się „Światełkiem do nieba”.',
            'Pieniądze z puszek są liczone w sztabach, w obecności komisji. Sprzęt kupuje fundacja — zwykle w przetargach — i trafia on do szpitali w całej Polsce, oznaczony czerwonym serduszkiem. Rozliczenia publikowane są na stronie fundacji, a każda zebrana złotówka ma być wydana na cel ogłoszony przed Finałem.',
            'Po Finale przychodzi czas podziękowań: od 1995 roku wolontariusze i sympatycy spotykają się na festiwalu, który dziś nazywa się Pol’and’Rock.',
          ],
        },
      ],
      timeline: {
        title: 'Najważniejsze momenty',
        items: [
          { year: '1993', text: 'Pierwszy Finał — zbiórka na sprzęt dla dziecięcej kardiochirurgii.' },
          { year: '1995', text: 'Pierwszy festiwal dla wolontariuszy (Przystanek Woodstock, dziś Pol’and’Rock). W tym roku zbiórka idzie na onkologię.' },
          { year: '2000', text: 'Finał na rzecz dzieci z chorobami nerek — zebrano ponad 25 mln zł.' },
          { year: '2013', text: 'Do dzieci dołączają seniorzy: „ratowanie życia dzieci i godna opieka medyczna seniorów”.' },
          { year: '2025', text: '33. Finał — rekordowe 289 mln zł.' },
          { year: '2026', text: '34. Finał pod hasłem „Zdrowe brzuszki naszych dzieci” (gastroenterologia dziecięca): ponad 263 mln zł.' },
          { year: '2027', text: '35. Finał, 31 stycznia — gramy dla noworodków.' },
        ],
      },
    },
    scale: {
      title: 'Jak wielka jest to organizacja',
      intro:
        'WOŚP to nie tylko jeden dzień w roku. To największa w Polsce — i jedna z największych na świecie — akcja charytatywna oparta na wolontariacie.',
      stats: [
        { value: '≈ 2,8 mld zł', label: 'zebrane przez 34 Finały' },
        { value: '> 82 500', label: 'urządzeń medycznych kupionych dla szpitali' },
        { value: '1 681', label: 'sztabów w 34. Finale (Polska i świat)' },
        { value: '≈ 120 tys.', label: 'wolontariuszy w jednym Finale' },
      ],
      sections: [
        {
          title: 'Rekordy z roku na rok',
          paragraphs: [
            'Pierwszy Finał w 1993 roku zebrał niewiele ponad 2 miliony złotych (po denominacji). Dziś jedna zbiórka przynosi ćwierć miliarda: 33. Finał (2025) zakończył się wynikiem 289 068 047,77 zł — rekordowym w historii — a 34. Finał (2026) kwotą 263 477 929,83 zł.',
            'Ostateczne wyniki ogłaszane są dopiero po kilku tygodniach, bo liczą się też licytacje, wpłaty internetowe i dochody z wydarzeń towarzyszących. Dlatego liczba z wieczoru Finału zawsze jest niższa od tej ogłaszanej wiosną.',
          ],
        },
        {
          title: 'Medialna skala',
          paragraphs: [
            'Finał jest co roku jednym z najbardziej widocznych wydarzeń stycznia: całodzienne transmisje telewizyjne i internetowe, relacje z setek miast, koncerty, a do tego niezliczone akcje w mediach społecznościowych, szkołach, firmach i klubach sportowych. Hasło i serduszko WOŚP rozpoznaje w Polsce praktycznie każdy.',
            'Licytacje na Allegro, gdzie na aukcje trafiają przedmioty od sportowców, aktorów, muzyków, polityków i zwykłych ludzi, od lat należą do największych charytatywnych aukcji internetowych w kraju. Dzięki nim WOŚP ma stałą obecność w sieci przez cały rok — i dociera także do ludzi, którzy nigdy nie wyjdą na ulicę z puszką.',
            'Ta rozpoznawalność ma swoją cenę: fundacja i jej założyciel regularnie są też obiektem politycznych ataków i hejtu. Z drugiej strony właśnie dlatego rozliczenia WOŚP są jednymi z najbardziej szczegółowych wśród polskich organizacji pozarządowych.',
          ],
        },
      ],
      sourceNote: 'Dane: komunikaty Fundacji WOŚP i relacje medialne z 33. oraz 34. Finału (2025, 2026).',
    },
    support: {
      title: 'Co wspiera WOŚP',
      intro:
        'Każdy Finał ma jeden konkretny cel medyczny. Przez lata zmieniał się od chorób serca, przez onkologię i neonatologię, aż po diagnostykę i opiekę nad seniorami.',
      sections: [
        {
          title: 'Jak wybierany jest cel',
          paragraphs: [
            'Cel zwykle wybierany jest w konsultacji z lekarzami i konsultantami krajowymi: tam, gdzie brakuje nowoczesnego sprzętu i gdzie kilka urządzeń potrafi zmienić los całego oddziału. Fundacja kupuje wyłącznie sprzęt, który spełnia surowe standardy jakości, a przekazuje go szpitalom leczącym w ramach publicznej służby zdrowia.',
            'Sprzęt trafia do oddziałów małych szpitali powiatowych i wielkich klinik uniwersyteckich — od inkubatorów, respiratorów i kardiomonitorów po aparaty USG, tomografy i sprzęt do endoskopii.',
          ],
        },
        {
          title: 'Ile to jest, a ile potrzeba',
          paragraphs: [
            'Prawie 2,8 miliarda złotych zebranych przez 34 lata to ogromna kwota — ale na tle całego systemu ochrony zdrowia jest to ułamek. Roczny budżet Narodowego Funduszu Zdrowia to ponad 200 miliardów złotych, więc nawet rekordowy Finał to znacznie mniej niż 1% tego, co system wydaje w ciągu jednego roku.',
            'WOŚP nie zastępuje państwa — uzupełnia je w wąskich, konkretnych miejscach. Dlatego potrzeby nadal są ogromne: sprzęt starzeje się i trzeba go wymieniać, nowe technologie wchodzą do medycyny szybciej, niż szpitale mają na nie pieniądze, a kolejki do specjalistów i długie oczekiwanie na zabiegi pokazują, że system wciąż nie nadąża.',
            'Dlatego Finał co roku zaczyna się od zera. Każda złotówka jest ważna, a każdy Finał pokazuje, że wspólnie można zmienić więcej, niż się wydaje.',
          ],
        },
      ],
      timeline: {
        title: 'Wybrane cele kolejnych Finałów',
        items: [
          { year: '1993', text: 'Choroby serca u dzieci (kardiochirurgia dziecięca).' },
          { year: '1994', text: 'Szpitale noworodkowe.' },
          { year: '1995', text: 'Kliniki onkologiczne.' },
          { year: '2000', text: 'Dzieci z chorobami nerek.' },
          { year: '2002', text: 'Dzieci z wadami wrodzonymi.' },
          { year: '2013', text: 'Ratowanie życia dzieci i godna opieka medyczna seniorów.' },
          { year: '2020', text: 'Dziecięca medycyna zabiegowa.' },
          { year: '2022', text: 'Okulistyka dziecięca.' },
          { year: '2024', text: 'Płuca po pandemii — diagnostyka i leczenie chorób płuc.' },
          { year: '2026', text: 'Zdrowe brzuszki naszych dzieci — gastroenterologia dziecięca.' },
          { year: '2027', text: 'Zdrowie noworodków — sprzęt dla oddziałów noworodkowych, od sali porodowej po transport wcześniaków.' },
        ],
      },
      callout: {
        title: 'Dlaczego to wciąż ma sens',
        paragraphs: [
          'Za każdym urządzeniem stoi konkretny pacjent: wcześniak w inkubatorze, dziecko na badaniu, senior na oddziale geriatrycznym. Sprzęt z serduszkiem WOŚP pracuje w szpitalach od lat — tam, gdzie jego zakup z regularnego budżetu zająłby znacznie dłużej.',
        ],
      },
    },
    world: {
      title: 'WOŚP za granicą i Polonia',
      intro:
        'Finał nie kończy się na granicy Polski. Wszędzie tam, gdzie mieszkają Polacy, można zagrać razem z Orkiestrą — i spotkać się z rodakami.',
      stats: [
        { value: '88', label: 'sztabów zagranicznych w 34. Finale' },
        { value: '93', label: 'sztabów zagranicznych w 33. Finale' },
        { value: '23', label: 'kraje, w których zagrano w 33. Finale' },
      ],
      sections: [
        {
          title: 'Sztaby poza Polską',
          paragraphs: [
            'Sztaby zagraniczne działają na wszystkich kontynentach — od Oslo i Zurychu po Toronto i Tokio. Organizuje je Polonia: osoby, które mieszkają i pracują za granicą, ale chcą pomagać w kraju pochodzenia.',
            'Zbiórki zagraniczne mają ten sam cel medyczny co krajowe, a środki trafiają na konto fundacji i są zaliczane do wspólnego wyniku. Zwykle wyglądają inaczej niż w Polsce: zamiast ulic z wolontariuszami są koncerty, kiermasze, gale, licytacje w polskich restauracjach, szkołach i parafiach.',
          ],
        },
        {
          title: 'Integracja Polaków i Polonii',
          paragraphs: [
            'Dla wielu osób poza Polską Finał to jedna z niewielu okazji, by spotkać innych Polaków poza codziennym kręgiem pracy i rodziny: nowo przybyłych, studentów, osoby od lat mieszkające za granicą i ich dzieci urodzone w nowym kraju.',
            'Wspólna organizacja Finału buduje sieć znajomości, która działa potem przez cały rok — od pomocy w znalezieniu pracy i mieszkania po przyjaźnie i wspólne święta. Polskie szkoły sobotnie, firmy, restauracje i stowarzyszenia znajdują w sztabie wspólny punkt zaczepienia.',
            'Sztaby zagraniczne pokazują też lokalnym społecznościom polską kulturę, kuchnię, muzykę i zwyczaje. To dobry sposób, by sąsiedzi i znajomi zobaczyli Polaków od strony, której nie widać na co dzień — jako ludzi, którzy potrafią zmobilizować się dla innych.',
          ],
        },
      ],
      callout: {
        title: 'Poza granicami, ale nie poza Polską',
        paragraphs: [
          'Zagraniczne sztaby nie tylko zbierają pieniądze — przypominają, że poza granicami kraju też mieszka duża, aktywna wspólnota, której zależy na zdrowiu polskich dzieci i seniorów.',
        ],
      },
      sourceNote: 'Dane: Fundacja WOŚP; liczba krajów dla 34. Finału nie została jeszcze podana w jednym, potwierdzonym zestawieniu.',
    },
    staffs: {
      title: 'Sztaby: duże i małe',
      intro:
        'Finał WOŚP odbywa się nie w jednym miejscu, lecz w ponad tysiącu sześciuset sztabach jednocześnie. Każdy z nich jest lokalną, wolontariacką grupą.',
      stats: [
        { value: '1 681', label: 'sztabów w 34. Finale' },
        { value: '≈ 1 590', label: 'w Polsce' },
        { value: '88', label: 'za granicą' },
        { value: '12 408 €', label: 'wynik Barcelony w 34. Finale' },
      ],
      sections: [
        {
          title: 'Czym jest sztab',
          paragraphs: [
            'Sztab to lokalna grupa wolontariuszy, która organizuje Finał w swoim mieście lub gminie. Zakłada go ktoś, kto zgłosi się do fundacji, a fundacja zapewnia identyfikatory, puszki, zasady rozliczenia i wsparcie organizacyjne. Sztab nie ma własnych pieniędzy — zbiera je dla WOŚP.',
            'Zdecydowana większość sztabów działa przez kilka tygodni w roku, w okolicach Finału. Potem się rozwiązuje, a w następnym sezonie tworzy się na nowo.',
          ],
        },
        {
          title: 'Wielkie i małe',
          paragraphs: [
            'Największe sztaby — w dużych miastach, takich jak Warszawa, Kraków, Wrocław czy Gdańsk — to złożone organizacje z setkami wolontariuszy, scenami koncertowymi, transmisjami i wynikami liczonymi w setkach tysięcy, a czasem w milionach złotych.',
            'Obok nich działają setki małych sztabów: w szkołach, wsiach, małych miasteczkach, w klubach, a także w jednej firmie czy jednej parafii. Czasem to kilka–kilkanaście osób. Razem zbierają znaczną część wyniku i sprawiają, że WOŚP jest obecna wszędzie.',
          ],
        },
        {
          title: 'Gdzie na tej mapie jest Barcelona',
          paragraphs: [
            'Sztab WOŚP Barcelona należy do tych mniejszych. Tworzy nas niewielka grupa wolontariuszy, a w dniu Finału pomagają nam także znajomi, rodziny i przyjaciele. W 34. Finale zebraliśmy 12 408 €, w 33. — 13 881,91 € (razem z wydarzeniami towarzyszącymi i licytacjami).',
            'Na tle ponad 263 milionów złotych to oczywiście ułamek promila — ale mówimy o grupie osób, które mieszkają w Barcelonie, pracują, studiują i w wolnym czasie organizują wielkie wydarzenie charytatywne. I robimy to nieprzerwanie od ponad 10 lat.',
            'Jak na sztab zagraniczny jesteśmy też aktywni przez dłuższy czas niż sam Finał: licytacje internetowe, spotkania wolontariuszy, wydarzenia dla dzieci (Mikołajki, Andrzejki), koncerty i relacje z całego sezonu, który u nas trwa od grudnia do końca stycznia.',
          ],
        },
      ],
      callout: {
        title: 'Mały sztab, duże znaczenie',
        paragraphs: [
          'Dla Polonii w Barcelonie nasz Finał jest czymś więcej niż zbiórką — jest wspólnym świętem. Każdy nowy wolontariusz, sponsor czy osoba, która wrzuci coś do puszki, sprawia, że ten sztab trwa.',
        ],
      },
    },
  },
};

const en: AboutBase = {
  tabContent: {
    wosp: {
      title: 'The Great Orchestra of Christmas Charity',
      intro:
        "Poland's largest charity, which for over three decades has been buying medical equipment for hospitals — and every January turns the streets into one big celebration.",
      sections: [
        {
          title: 'Where it came from',
          paragraphs: [
            'The first Finale took place on 3 January 1993. The idea came from Jerzy Owsiak, a radio and television journalist and co-creator of music programmes and festivals. The collection was organised together with Polish Television at the time, and its goal was equipment for children’s cardiac surgery. Nobody expected it to become an annual tradition.',
            'From that single collection grew the Great Orchestra of Christmas Charity Foundation, which has operated continuously since 1993. Today the Finale is a yearly event involving millions of people — from volunteers with collection tins, through donors, to artists and auction bidders.',
          ],
        },
        {
          title: 'Who WOŚP is',
          paragraphs: [
            'It is a foundation — a non-governmental organisation based in Poland — whose task is to raise money to save the health and lives of children and to provide dignified medical care for seniors. The foundation does not treat patients itself: it buys equipment and donates it to hospitals that treat patients free of charge.',
            'The founder and long-time head of the foundation is Jerzy Owsiak. In December 2026 he announced that he is stepping down from leading the foundation; the foundation said preparations for the 35th Finale are continuing as planned and that Owsiak will help organise them.',
          ],
        },
        {
          title: 'How it works in practice',
          paragraphs: [
            'A few months before the Finale, the foundation announces the medical goal for the year. On Finale day (usually a Sunday in January) volunteers with collection tins take to the streets, while concerts, auctions, online collections and e-piggy banks run in parallel. The evening ends with the “Light to the Sky” fireworks.',
            'The money from the tins is counted in the staffs in the presence of a committee. The foundation buys the equipment — usually through tenders — and it goes to hospitals across Poland, marked with the red heart. Accounts are published on the foundation’s website, and every złoty collected is meant to be spent on the goal announced before the Finale.',
            'After the Finale comes time for thanks: since 1995 volunteers and supporters have met at a festival that is now called Pol’and’Rock.',
          ],
        },
      ],
      timeline: {
        title: 'Key moments',
        items: [
          { year: '1993', text: 'First Finale — a collection for children’s cardiac surgery equipment.' },
          { year: '1995', text: 'First festival for volunteers (Przystanek Woodstock, today Pol’and’Rock). That year the collection goes to oncology.' },
          { year: '2000', text: 'Finale for children with kidney disease — over PLN 25 million raised.' },
          { year: '2013', text: 'Seniors join children: “saving children’s lives and dignified medical care for seniors”.' },
          { year: '2025', text: '33rd Finale — a record PLN 289 million.' },
          { year: '2026', text: '34th Finale under the motto “Healthy tummies of our children” (paediatric gastroenterology): over PLN 263 million.' },
          { year: '2027', text: '35th Finale, 31 January — we play for newborns.' },
        ],
      },
    },
    scale: {
      title: 'How big is the organisation',
      intro:
        'WOŚP is not just one day a year. It is the largest — and one of the largest in the world — volunteer-based charity events in Poland.',
      stats: [
        { value: '≈ PLN 2.8 bn', label: 'raised over 34 Finales' },
        { value: '> 82,500', label: 'medical devices bought for hospitals' },
        { value: '1,681', label: 'staffs in the 34th Finale (Poland and the world)' },
        { value: '≈ 120,000', label: 'volunteers in a single Finale' },
      ],
      sections: [
        {
          title: 'Records year after year',
          paragraphs: [
            'The first Finale in 1993 raised just over PLN 2 million (after redenomination). Today a single collection brings in a quarter of a billion: the 33rd Finale (2025) ended with PLN 289,068,047.77 — a record — and the 34th Finale (2026) with PLN 263,477,929.83.',
            'Final results are announced only after a few weeks, because auctions, online payments and income from accompanying events also count. That is why the figure announced on the evening of the Finale is always lower than the one published in spring.',
          ],
        },
        {
          title: 'Media reach',
          paragraphs: [
            'Every year the Finale is one of the most visible events of January: all-day television and online broadcasts, reports from hundreds of cities, concerts, and countless actions on social media, in schools, companies and sports clubs. Practically everyone in Poland recognises the WOŚP slogan and the heart.',
            'The Allegro auctions, where athletes, actors, musicians, politicians and ordinary people put up items, have for years been among the biggest charity online auctions in the country. They give WOŚP a constant online presence all year round — and reach people who would never go out with a collection tin.',
            'This recognition comes at a price: the foundation and its founder are also regularly targeted by political attacks and online hate. On the other hand, that is exactly why WOŚP’s accounts are among the most detailed of any Polish non-governmental organisation.',
          ],
        },
      ],
      sourceNote: 'Data: WOŚP Foundation communiqués and media coverage of the 33rd and 34th Finales (2025, 2026).',
    },
    support: {
      title: 'What WOŚP supports',
      intro:
        'Every Finale has one specific medical goal. Over the years it has ranged from heart disease through oncology and neonatology to diagnostics and senior care.',
      sections: [
        {
          title: 'How the goal is chosen',
          paragraphs: [
            'The goal is usually chosen in consultation with doctors and national consultants: where modern equipment is lacking and where a few devices can change the fate of a whole ward. The foundation buys only equipment that meets strict quality standards and donates it to hospitals that treat patients within the public health service.',
            'The equipment goes to wards in small district hospitals and large university clinics — from incubators, ventilators and cardiac monitors to ultrasound machines, CT scanners and endoscopy equipment.',
          ],
        },
        {
          title: 'How much it is, and how much is needed',
          paragraphs: [
            'Almost PLN 2.8 billion raised over 34 years is a huge sum — but against the whole healthcare system it is a fraction. The annual budget of the National Health Fund is over PLN 200 billion, so even a record Finale is far less than 1% of what the system spends in a single year.',
            'WOŚP does not replace the state — it fills narrow, specific gaps. That is why needs remain enormous: equipment ages and has to be replaced, new technologies enter medicine faster than hospitals have money for them, and queues for specialists and long waits for procedures show that the system still cannot keep up.',
            'That is why every year the Finale starts from zero. Every złoty counts, and every Finale shows that together we can change more than it seems.',
          ],
        },
      ],
      timeline: {
        title: 'Selected goals of successive Finales',
        items: [
          { year: '1993', text: 'Heart disease in children (paediatric cardiac surgery).' },
          { year: '1994', text: 'Neonatal hospitals.' },
          { year: '1995', text: 'Oncology clinics.' },
          { year: '2000', text: 'Children with kidney disease.' },
          { year: '2002', text: 'Children with congenital defects.' },
          { year: '2013', text: 'Saving children’s lives and dignified medical care for seniors.' },
          { year: '2020', text: 'Paediatric surgical medicine.' },
          { year: '2022', text: 'Paediatric ophthalmology.' },
          { year: '2024', text: 'Lungs after the pandemic — diagnosis and treatment of lung disease.' },
          { year: '2026', text: 'Healthy tummies of our children — paediatric gastroenterology.' },
          { year: '2027', text: 'Newborn health — equipment for neonatal wards, from the delivery room to premature-baby transport.' },
        ],
      },
      callout: {
        title: 'Why it still matters',
        paragraphs: [
          'Behind every device is a real patient: a premature baby in an incubator, a child at an examination, a senior on a geriatric ward. Equipment with the WOŚP heart has worked in hospitals for years — where buying it from the regular budget would have taken far longer.',
        ],
      },
    },
    world: {
      title: 'WOŚP abroad and Polonia',
      intro:
        'The Finale does not end at the Polish border. Wherever Poles live, you can play together with the Orchestra — and meet your compatriots.',
      stats: [
        { value: '88', label: 'staffs abroad in the 34th Finale' },
        { value: '93', label: 'staffs abroad in the 33rd Finale' },
        { value: '23', label: 'countries where the 33rd Finale was played' },
      ],
      sections: [
        {
          title: 'Staffs outside Poland',
          paragraphs: [
            'Staffs abroad operate on every continent — from Oslo and Zurich to Toronto and Tokyo. They are organised by the Polish diaspora: people who live and work abroad but want to help in their country of origin.',
            'Collections abroad have the same medical goal as in Poland, and the funds go to the foundation’s account and count towards the common result. They usually look different from those in Poland: instead of streets with volunteers there are concerts, fairs, galas and auctions in Polish restaurants, schools and parishes.',
          ],
        },
        {
          title: 'Integrating Poles and the diaspora',
          paragraphs: [
            'For many people outside Poland the Finale is one of the few chances to meet other Poles beyond their everyday circle of work and family: newcomers, students, people who have lived abroad for years and their children born in the new country.',
            'Organising the Finale together builds a network of acquaintances that then works all year round — from help finding a job and a flat to friendships and shared holidays. Polish Saturday schools, companies, restaurants and associations find a common point of contact in the staff.',
            'Staffs abroad also show local communities Polish culture, food, music and customs. It is a good way for neighbours and friends to see Poles from a side not visible every day — as people who can mobilise for others.',
          ],
        },
      ],
      callout: {
        title: 'Outside the border, but not outside Poland',
        paragraphs: [
          'Staffs abroad do not only raise money — they remind us that outside the country there is also a large, active community that cares about the health of Polish children and seniors.',
        ],
      },
      sourceNote: 'Data: WOŚP Foundation; the number of countries for the 34th Finale has not yet been published in a single confirmed summary.',
    },
    staffs: {
      title: 'Staffs: large and small',
      intro:
        'The WOŚP Finale does not take place in a single location, but in over sixteen hundred staffs at once. Each one is a local volunteer group.',
      stats: [
        { value: '1,681', label: 'staffs in the 34th Finale' },
        { value: '≈ 1,590', label: 'in Poland' },
        { value: '88', label: 'abroad' },
        { value: '€12,408', label: 'Barcelona’s result in the 34th Finale' },
      ],
      sections: [
        {
          title: 'What a staff is',
          paragraphs: [
            'A staff is a local group of volunteers who organise the Finale in their city or municipality. It is set up by someone who registers with the foundation, and the foundation provides ID badges, collection tins, accounting rules and organisational support. A staff has no money of its own — it collects it for WOŚP.',
            'The vast majority of staffs work for a few weeks a year around the Finale. Then they disband and form again the following season.',
          ],
        },
        {
          title: 'Big and small',
          paragraphs: [
            'The biggest staffs — in large cities such as Warsaw, Kraków, Wrocław or Gdańsk — are complex organisations with hundreds of volunteers, concert stages, broadcasts and results counted in hundreds of thousands, sometimes millions, of złoty.',
            'Alongside them operate hundreds of small staffs: in schools, villages, small towns, clubs, and even in a single company or parish. Sometimes just a handful of people. Together they collect a significant part of the result and make WOŚP present everywhere.',
          ],
        },
        {
          title: 'Where Barcelona sits on this map',
          paragraphs: [
            'The WOŚP Barcelona staff is among the smaller ones. We are a small group of volunteers, and on Finale day friends, families and acquaintances help us too. In the 34th Finale we raised €12,408, in the 33rd — €13,881.91 (including accompanying events and auctions).',
            'Against more than PLN 263 million that is of course a tiny fraction — but we are talking about people who live, work and study in Barcelona and organise a big charity event in their free time. And we have been doing it continuously for over 10 years.',
            'For a staff abroad we are also active for longer than the Finale itself: online auctions, volunteer meetings, events for children (St Nicholas, St Andrew’s Eve), concerts and reports from the whole season, which for us runs from December to the end of January.',
          ],
        },
      ],
      callout: {
        title: 'A small staff, a big meaning',
        paragraphs: [
          'For the Polish community in Barcelona our Finale is more than a collection — it is a shared celebration. Every new volunteer, sponsor or person who drops something into the tin keeps this staff going.',
        ],
      },
    },
  },
};

const es: AboutBase = {
  tabContent: {
    wosp: {
      title: 'La Gran Orquesta de la Ayuda Navideña',
      intro:
        'La mayor organización benéfica de Polonia, que desde hace más de tres décadas compra equipamiento médico para hospitales — y cada enero convierte las calles en una gran fiesta.',
      sections: [
        {
          title: 'De dónde viene',
          paragraphs: [
            'La primera Final tuvo lugar el 3 de enero de 1993. La idea fue de Jerzy Owsiak, periodista de radio y televisión y cocreador de programas musicales y festivales. La recaudación se organizó junto con la Televisión Polaca de entonces y su objetivo era equipamiento para cirugía cardíaca infantil. Nadie esperaba que se convirtiera en una tradición anual.',
            'De aquella recaudación nació la Fundación Gran Orquesta de la Ayuda Navideña, que funciona sin interrupción desde 1993. Hoy la Final es un evento anual en el que participan millones de personas: desde voluntarios con huchas, pasando por donantes, hasta artistas y pujadores en subastas.',
          ],
        },
        {
          title: 'Quién es WOŚP',
          paragraphs: [
            'Es una fundación — una organización no gubernamental con sede en Polonia — cuya tarea es recaudar dinero para salvar la salud y la vida de los niños y garantizar una atención médica digna a las personas mayores. La fundación no trata a pacientes: compra aparatos y los dona a hospitales que atienden gratuitamente.',
            'El fundador y durante muchos años director de la fundación es Jerzy Owsiak. En diciembre de 2026 anunció que deja de dirigirla; la fundación aseguró que los preparativos de la 35.ª Final continúan según lo previsto y que el propio Owsiak ayudará a organizarlos.',
          ],
        },
        {
          title: 'Cómo funciona en la práctica',
          paragraphs: [
            'Unos meses antes de la Final, la fundación anuncia el objetivo médico del año. El día de la Final (normalmente un domingo de enero) los voluntarios salen a la calle con huchas, mientras en paralelo hay conciertos, subastas, recaudaciones en línea y huchas electrónicas. La noche termina con la «Luz al cielo».',
            'El dinero de las huchas se cuenta en los cuarteles ante una comisión. La fundación compra el equipamiento — normalmente mediante concursos — y llega a hospitales de toda Polonia con el corazón rojo. Las cuentas se publican en la web de la fundación y cada zloty recaudado debe gastarse en el objetivo anunciado antes de la Final.',
            'Tras la Final llega el momento de dar las gracias: desde 1995 voluntarios y simpatizantes se reúnen en un festival que hoy se llama Pol’and’Rock.',
          ],
        },
      ],
      timeline: {
        title: 'Momentos clave',
        items: [
          { year: '1993', text: 'Primera Final — recaudación para equipamiento de cirugía cardíaca infantil.' },
          { year: '1995', text: 'Primer festival para voluntarios (Przystanek Woodstock, hoy Pol’and’Rock). Ese año se recauda para oncología.' },
          { year: '2000', text: 'Final para niños con enfermedades renales — se recaudan más de 25 millones de zlotys.' },
          { year: '2013', text: 'A los niños se suman las personas mayores: «salvar la vida de los niños y atención médica digna a los mayores».' },
          { year: '2025', text: '33.ª Final — récord de 289 millones de zlotys.' },
          { year: '2026', text: '34.ª Final bajo el lema «Barriguitas sanas de nuestros niños» (gastroenterología infantil): más de 263 millones de zlotys.' },
          { year: '2027', text: '35.ª Final, 31 de enero — tocamos por los recién nacidos.' },
        ],
      },
    },
    scale: {
      title: 'Qué tamaño tiene la organización',
      intro:
        'WOŚP no es solo un día al año. Es la mayor — y una de las mayores del mundo — acción benéfica basada en el voluntariado de Polonia.',
      stats: [
        { value: '≈ 2.800 M zł', label: 'recaudados en 34 Finales' },
        { value: '> 82.500', label: 'aparatos médicos comprados para hospitales' },
        { value: '1.681', label: 'cuarteles en la 34.ª Final (Polonia y el mundo)' },
        { value: '≈ 120.000', label: 'voluntarios en una sola Final' },
      ],
      sections: [
        {
          title: 'Récords año tras año',
          paragraphs: [
            'La primera Final, en 1993, recaudó algo más de 2 millones de zlotys (tras la redenominación). Hoy una sola recaudación aporta un cuarto de millardo: la 33.ª Final (2025) terminó con 289.068.047,77 zł — récord histórico — y la 34.ª (2026) con 263.477.929,83 zł.',
            'Los resultados definitivos se anuncian pasadas unas semanas, porque cuentan también las subastas, los pagos en línea y los ingresos de eventos paralelos. Por eso la cifra de la noche de la Final siempre es menor que la que se publica en primavera.',
          ],
        },
        {
          title: 'Alcance mediático',
          paragraphs: [
            'Cada año la Final es uno de los eventos más visibles de enero: emisiones de televisión e internet durante todo el día, reportajes desde cientos de ciudades, conciertos y un sinfín de acciones en redes sociales, escuelas, empresas y clubes deportivos. En Polonia prácticamente todo el mundo reconoce el lema y el corazón de WOŚP.',
            'Las subastas en Allegro, donde deportistas, actores, músicos, políticos y gente corriente ponen objetos a la venta, llevan años entre las mayores subastas benéficas en línea del país. Gracias a ellas WOŚP está presente en la red todo el año — y llega a personas que nunca saldrían a la calle con una hucha.',
            'Esta notoriedad tiene un precio: la fundación y su fundador son también blanco habitual de ataques políticos y odio en línea. Por otro lado, precisamente por eso las cuentas de WOŚP están entre las más detalladas de las organizaciones no gubernamentales polacas.',
          ],
        },
      ],
      sourceNote: 'Datos: comunicados de la Fundación WOŚP y cobertura mediática de la 33.ª y 34.ª Final (2025, 2026).',
    },
    support: {
      title: 'Qué apoya WOŚP',
      intro:
        'Cada Final tiene un objetivo médico concreto. A lo largo de los años ha ido desde las enfermedades del corazón, pasando por la oncología y la neonatología, hasta el diagnóstico y el cuidado de las personas mayores.',
      sections: [
        {
          title: 'Cómo se elige el objetivo',
          paragraphs: [
            'El objetivo se elige normalmente en consulta con médicos y consultores nacionales: donde falta equipamiento moderno y donde unos pocos aparatos pueden cambiar el destino de toda una planta. La fundación compra solo equipamiento que cumple estrictos estándares de calidad y lo dona a hospitales que atienden dentro del sistema público de salud.',
            'El equipamiento llega a las plantas de pequeños hospitales comarcales y de grandes clínicas universitarias: desde incubadoras, respiradores y monitores cardíacos hasta ecógrafos, tomógrafos y equipos de endoscopia.',
          ],
        },
        {
          title: 'Cuánto es y cuánto se necesita',
          paragraphs: [
            'Casi 2.800 millones de zlotys recaudados en 34 años es una suma enorme, pero frente al conjunto del sistema sanitario es una fracción. El presupuesto anual del Fondo Nacional de Salud supera los 200.000 millones de zlotys, así que incluso una Final récord es mucho menos del 1 % de lo que el sistema gasta en un solo año.',
            'WOŚP no sustituye al Estado: lo complementa en huecos estrechos y concretos. Por eso las necesidades siguen siendo enormes: el equipamiento envejece y hay que renovarlo, las nuevas tecnologías llegan a la medicina más rápido de lo que los hospitales pueden pagarlas, y las listas de espera para especialistas e intervenciones demuestran que el sistema aún no da abasto.',
            'Por eso cada año la Final empieza desde cero. Cada zloty cuenta y cada Final demuestra que juntos se puede cambiar más de lo que parece.',
          ],
        },
      ],
      timeline: {
        title: 'Objetivos seleccionados de las sucesivas Finales',
        items: [
          { year: '1993', text: 'Enfermedades del corazón en niños (cirugía cardíaca infantil).' },
          { year: '1994', text: 'Hospitales neonatales.' },
          { year: '1995', text: 'Clínicas oncológicas.' },
          { year: '2000', text: 'Niños con enfermedades renales.' },
          { year: '2002', text: 'Niños con malformaciones congénitas.' },
          { year: '2013', text: 'Salvar la vida de los niños y atención médica digna a los mayores.' },
          { year: '2020', text: 'Medicina quirúrgica infantil.' },
          { year: '2022', text: 'Oftalmología infantil.' },
          { year: '2024', text: 'Pulmones tras la pandemia: diagnóstico y tratamiento de enfermedades pulmonares.' },
          { year: '2026', text: 'Barriguitas sanas de nuestros niños — gastroenterología infantil.' },
          { year: '2027', text: 'Salud de los recién nacidos — equipamiento para plantas neonatales, desde la sala de partos hasta el transporte de prematuros.' },
        ],
      },
      callout: {
        title: 'Por qué sigue teniendo sentido',
        paragraphs: [
          'Detrás de cada aparato hay un paciente real: un prematuro en una incubadora, un niño en una exploración, una persona mayor en una planta de geriatría. El equipamiento con el corazón de WOŚP trabaja desde hace años en hospitales — donde comprarlo con el presupuesto ordinario habría tardado mucho más.',
        ],
      },
    },
    world: {
      title: 'WOŚP en el extranjero y la Polonia',
      intro:
        'La Final no termina en la frontera polaca. Allí donde viven polacos se puede tocar junto con la Orquesta — y encontrarse con compatriotas.',
      stats: [
        { value: '88', label: 'cuarteles en el extranjero en la 34.ª Final' },
        { value: '93', label: 'cuarteles en el extranjero en la 33.ª Final' },
        { value: '23', label: 'países en los que se tocó en la 33.ª Final' },
      ],
      sections: [
        {
          title: 'Cuarteles fuera de Polonia',
          paragraphs: [
            'Los cuarteles en el extranjero funcionan en todos los continentes: desde Oslo y Zúrich hasta Toronto y Tokio. Los organiza la diáspora polaca: personas que viven y trabajan fuera pero quieren ayudar en su país de origen.',
            'Las recaudaciones en el extranjero tienen el mismo objetivo médico que las de Polonia, y los fondos van a la cuenta de la fundación y cuentan para el resultado común. Suelen ser distintas: en lugar de calles con voluntarios hay conciertos, mercadillos, galas y subastas en restaurantes, escuelas y parroquias polacas.',
          ],
        },
        {
          title: 'Integración de polacos y de la diáspora',
          paragraphs: [
            'Para mucha gente fuera de Polonia la Final es una de las pocas ocasiones de conocer a otros polacos fuera de su círculo cotidiano de trabajo y familia: recién llegados, estudiantes, personas que llevan años en el extranjero y sus hijos nacidos en el nuevo país.',
            'Organizar juntos la Final crea una red de conocidos que luego funciona todo el año: desde ayuda para encontrar trabajo y piso hasta amistades y fiestas compartidas. Las escuelas polacas de sábado, empresas, restaurantes y asociaciones encuentran en el cuartel un punto de encuentro.',
            'Los cuarteles en el extranjero también muestran a las comunidades locales la cultura, la cocina, la música y las costumbres polacas. Es una buena manera de que vecinos y amigos vean a los polacos desde un lado que no se ve a diario: como personas capaces de movilizarse por los demás.',
          ],
        },
      ],
      callout: {
        title: 'Fuera de la frontera, pero no fuera de Polonia',
        paragraphs: [
          'Los cuarteles en el extranjero no solo recaudan dinero: recuerdan que fuera del país también vive una comunidad grande y activa a la que le importa la salud de los niños y los mayores polacos.',
        ],
      },
      sourceNote: 'Datos: Fundación WOŚP; el número de países de la 34.ª Final aún no se ha publicado en un resumen único y confirmado.',
    },
    staffs: {
      title: 'Cuarteles: grandes y pequeños',
      intro:
        'La Final de WOŚP no se celebra en un solo lugar, sino en más de mil seiscientos cuarteles a la vez. Cada uno es un grupo local de voluntarios.',
      stats: [
        { value: '1.681', label: 'cuarteles en la 34.ª Final' },
        { value: '≈ 1.590', label: 'en Polonia' },
        { value: '88', label: 'en el extranjero' },
        { value: '12.408 €', label: 'resultado de Barcelona en la 34.ª Final' },
      ],
      sections: [
        {
          title: 'Qué es un cuartel',
          paragraphs: [
            'Un cuartel (sztab) es un grupo local de voluntarios que organiza la Final en su ciudad o municipio. Lo crea quien se inscribe en la fundación, y esta proporciona acreditaciones, huchas, normas de rendición de cuentas y apoyo organizativo. Un cuartel no tiene dinero propio: lo recauda para WOŚP.',
            'La inmensa mayoría de los cuarteles trabaja unas semanas al año en torno a la Final. Después se disuelve y se vuelve a formar la temporada siguiente.',
          ],
        },
        {
          title: 'Grandes y pequeños',
          paragraphs: [
            'Los mayores cuarteles — en grandes ciudades como Varsovia, Cracovia, Breslavia o Gdansk — son organizaciones complejas con cientos de voluntarios, escenarios de conciertos, retransmisiones y resultados de cientos de miles, a veces millones, de zlotys.',
            'A su lado funcionan cientos de cuarteles pequeños: en escuelas, pueblos, ciudades pequeñas, clubes e incluso en una sola empresa o parroquia. A veces son apenas unas pocas personas. Juntos recaudan una parte importante del resultado y hacen que WOŚP esté presente en todas partes.',
          ],
        },
        {
          title: 'Dónde está Barcelona en este mapa',
          paragraphs: [
            'El cuartel WOŚP Barcelona es de los pequeños. Somos un grupo reducido de voluntarios y el día de la Final nos ayudan también amigos, familias y conocidos. En la 34.ª Final recaudamos 12.408 €, en la 33.ª — 13.881,91 € (con eventos paralelos y subastas).',
            'Frente a más de 263 millones de zlotys es, claro, una fracción minúscula — pero hablamos de personas que viven, trabajan y estudian en Barcelona y organizan un gran evento benéfico en su tiempo libre. Y lo hacemos sin interrupción desde hace más de 10 años.',
            'Para ser un cuartel en el extranjero también estamos activos más tiempo que la propia Final: subastas en línea, reuniones de voluntarios, eventos para niños (San Nicolás, Víspera de San Andrés), conciertos y reportajes de toda la temporada, que para nosotros va de diciembre a finales de enero.',
          ],
        },
      ],
      callout: {
        title: 'Un cuartel pequeño, un gran significado',
        paragraphs: [
          'Para la comunidad polaca de Barcelona nuestra Final es más que una recaudación: es una fiesta compartida. Cada nuevo voluntario, patrocinador o persona que echa algo en la hucha hace que este cuartel siga adelante.',
        ],
      },
    },
  },
};

const ca: AboutBase = {
  tabContent: {
    wosp: {
      title: 'La Gran Orquestra de l’Ajuda Nadalenca',
      intro:
        'La major organització benèfica de Polònia, que des de fa més de tres dècades compra equipament mèdic per als hospitals — i cada gener converteix els carrers en una gran festa.',
      sections: [
        {
          title: 'D’on ve',
          paragraphs: [
            'La primera Final va tenir lloc el 3 de gener de 1993. La idea va ser de Jerzy Owsiak, periodista de ràdio i televisió i cocreador de programes musicals i festivals. La recaptació es va organitzar juntament amb la Televisió Polonesa d’aleshores i el seu objectiu era equipament per a cirurgia cardíaca infantil. Ningú no esperava que esdevingués una tradició anual.',
            'D’aquella recaptació va néixer la Fundació Gran Orquestra de l’Ajuda Nadalenca, que funciona sense interrupció des de 1993. Avui la Final és un esdeveniment anual en què participen milions de persones: des de voluntaris amb guardioles, passant per donants, fins a artistes i llicitadors.',
          ],
        },
        {
          title: 'Qui és WOŚP',
          paragraphs: [
            'És una fundació — una organització no governamental amb seu a Polònia — la tasca de la qual és recollir diners per salvar la salut i la vida dels nens i garantir una atenció mèdica digna a la gent gran. La fundació no tracta pacients: compra aparells i els dona a hospitals que atenen gratuïtament.',
            'El fundador i durant molts anys director de la fundació és Jerzy Owsiak. Al desembre de 2026 va anunciar que deixa de dirigir-la; la fundació va assegurar que els preparatius de la 35a Final continuen segons el previst i que el mateix Owsiak ajudarà a organitzar-los.',
          ],
        },
        {
          title: 'Com funciona a la pràctica',
          paragraphs: [
            'Uns mesos abans de la Final, la fundació anuncia l’objectiu mèdic de l’any. El dia de la Final (normalment un diumenge de gener) els voluntaris surten al carrer amb guardioles, mentre en paral·lel hi ha concerts, subhastes, recaptacions en línia i guardioles electròniques. El vespre acaba amb la «Llum al cel».',
            'Els diners de les guardioles es compten als quarters davant d’una comissió. La fundació compra l’equipament — normalment mitjançant concursos — i arriba a hospitals de tot Polònia amb el cor vermell. Els comptes es publiquen al web de la fundació i cada zloty recollit s’ha de gastar en l’objectiu anunciat abans de la Final.',
            'Després de la Final arriba el moment de donar les gràcies: des de 1995 voluntaris i simpatitzants es reuneixen en un festival que avui s’anomena Pol’and’Rock.',
          ],
        },
      ],
      timeline: {
        title: 'Moments clau',
        items: [
          { year: '1993', text: 'Primera Final — recaptació per a equipament de cirurgia cardíaca infantil.' },
          { year: '1995', text: 'Primer festival per a voluntaris (Przystanek Woodstock, avui Pol’and’Rock). Aquell any la recaptació va per a oncologia.' },
          { year: '2000', text: 'Final per a nens amb malalties renals — es recullen més de 25 milions de zlotys.' },
          { year: '2013', text: 'Als nens s’hi afegeix la gent gran: «salvar la vida dels nens i atenció mèdica digna a la gent gran».' },
          { year: '2025', text: '33a Final — rècord de 289 milions de zlotys.' },
          { year: '2026', text: '34a Final sota el lema «Barriguetes sanes dels nostres nens» (gastroenterologia infantil): més de 263 milions de zlotys.' },
          { year: '2027', text: '35a Final, 31 de gener — toquem pels nounats.' },
        ],
      },
    },
    scale: {
      title: 'Quina mida té l’organització',
      intro:
        'WOŚP no és només un dia a l’any. És la major — i una de les majors del món — acció benèfica basada en el voluntariat de Polònia.',
      stats: [
        { value: '≈ 2.800 M zł', label: 'recollits en 34 Finals' },
        { value: '> 82.500', label: 'aparells mèdics comprats per als hospitals' },
        { value: '1.681', label: 'quarters a la 34a Final (Polònia i el món)' },
        { value: '≈ 120.000', label: 'voluntaris en una sola Final' },
      ],
      sections: [
        {
          title: 'Rècords any rere any',
          paragraphs: [
            'La primera Final, el 1993, va recollir una mica més de 2 milions de zlotys (després de la redenominació). Avui una sola recaptació aporta un quart de miliard: la 33a Final (2025) va acabar amb 289.068.047,77 zł — rècord històric — i la 34a (2026) amb 263.477.929,83 zł.',
            'Els resultats definitius s’anuncien passades unes setmanes, perquè també compten les subhastes, els pagaments en línia i els ingressos d’esdeveniments paral·lels. Per això la xifra del vespre de la Final sempre és menor que la que es publica a la primavera.',
          ],
        },
        {
          title: 'Abast mediàtic',
          paragraphs: [
            'Cada any la Final és un dels esdeveniments més visibles de gener: emissions de televisió i internet durant tot el dia, reportatges des de centenars de ciutats, concerts i un sens fi d’accions a xarxes socials, escoles, empreses i clubs esportius. A Polònia pràcticament tothom reconeix el lema i el cor de WOŚP.',
            'Les subhastes a Allegro, on esportistes, actors, músics, polítics i gent corrent posen objectes a la venda, fa anys que són de les majors subhastes benèfiques en línia del país. Gràcies a elles WOŚP és present a la xarxa tot l’any — i arriba a persones que mai no sortirien al carrer amb una guardiola.',
            'Aquesta notorietat té un preu: la fundació i el seu fundador també són objectiu habitual d’atacs polítics i odi en línia. D’altra banda, precisament per això els comptes de WOŚP són dels més detallats entre les organitzacions no governamentals poloneses.',
          ],
        },
      ],
      sourceNote: 'Dades: comunicats de la Fundació WOŚP i cobertura mediàtica de la 33a i 34a Final (2025, 2026).',
    },
    support: {
      title: 'Què dona suport WOŚP',
      intro:
        'Cada Final té un objectiu mèdic concret. Al llarg dels anys ha anat des de les malalties del cor, passant per l’oncologia i la neonatologia, fins al diagnòstic i la cura de la gent gran.',
      sections: [
        {
          title: 'Com es tria l’objectiu',
          paragraphs: [
            'L’objectiu es tria normalment en consulta amb metges i consultors nacionals: allà on falta equipament modern i on uns quants aparells poden canviar el destí de tota una planta. La fundació només compra equipament que compleix estrictes estàndards de qualitat i el dona a hospitals que atenen dins del sistema públic de salut.',
            'L’equipament arriba a plantes de petits hospitals comarcals i de grans clíniques universitàries: des d’incubadores, respiradors i monitors cardíacs fins a ecògrafs, tomògrafs i equips d’endoscòpia.',
          ],
        },
        {
          title: 'Quant és i quant es necessita',
          paragraphs: [
            'Gairebé 2.800 milions de zlotys recollits en 34 anys és una suma enorme, però davant del conjunt del sistema sanitari és una fracció. El pressupost anual del Fons Nacional de Salut supera els 200.000 milions de zlotys, de manera que fins i tot una Final rècord és molt menys de l’1 % del que el sistema gasta en un sol any.',
            'WOŚP no substitueix l’Estat: el complementa en buits estrets i concrets. Per això les necessitats continuen sent enormes: l’equipament envelleix i cal renovar-lo, les noves tecnologies arriben a la medicina més de pressa del que els hospitals les poden pagar, i les llistes d’espera per a especialistes i intervencions demostren que el sistema encara no dona l’abast.',
            'Per això cada any la Final comença de zero. Cada zloty compta i cada Final demostra que junts es pot canviar més del que sembla.',
          ],
        },
      ],
      timeline: {
        title: 'Objectius seleccionats de les successives Finals',
        items: [
          { year: '1993', text: 'Malalties del cor en nens (cirurgia cardíaca infantil).' },
          { year: '1994', text: 'Hospitals neonatals.' },
          { year: '1995', text: 'Clíniques oncològiques.' },
          { year: '2000', text: 'Nens amb malalties renals.' },
          { year: '2002', text: 'Nens amb malformacions congènites.' },
          { year: '2013', text: 'Salvar la vida dels nens i atenció mèdica digna a la gent gran.' },
          { year: '2020', text: 'Medicina quirúrgica infantil.' },
          { year: '2022', text: 'Oftalmologia infantil.' },
          { year: '2024', text: 'Pulmons després de la pandèmia: diagnòstic i tractament de malalties pulmonars.' },
          { year: '2026', text: 'Barriguetes sanes dels nostres nens — gastroenterologia infantil.' },
          { year: '2027', text: 'Salut dels nounats — equipament per a plantes neonatals, des de la sala de parts fins al transport de prematurs.' },
        ],
      },
      callout: {
        title: 'Per què continua tenint sentit',
        paragraphs: [
          'Darrere de cada aparell hi ha un pacient real: un prematur en una incubadora, un nen en una exploració, una persona gran en una planta de geriatria. L’equipament amb el cor de WOŚP treballa des de fa anys als hospitals — on comprar-lo amb el pressupost ordinari hauria trigat molt més.',
        ],
      },
    },
    world: {
      title: 'WOŚP a l’estranger i la Polònia',
      intro:
        'La Final no acaba a la frontera polonesa. Allà on viuen polonesos es pot tocar amb l’Orquestra — i trobar-se amb compatriotes.',
      stats: [
        { value: '88', label: 'quarters a l’estranger a la 34a Final' },
        { value: '93', label: 'quarters a l’estranger a la 33a Final' },
        { value: '23', label: 'països en què es va tocar a la 33a Final' },
      ],
      sections: [
        {
          title: 'Quarters fora de Polònia',
          paragraphs: [
            'Els quarters a l’estranger funcionen a tots els continents: des d’Oslo i Zuric fins a Toronto i Tòquio. Els organitza la diàspora polonesa: persones que viuen i treballen fora però volen ajudar al seu país d’origen.',
            'Les recaptacions a l’estranger tenen el mateix objectiu mèdic que les de Polònia, i els fons van al compte de la fundació i compten per al resultat comú. Solen ser diferents: en lloc de carrers amb voluntaris hi ha concerts, mercats, gales i subhastes en restaurants, escoles i parròquies poloneses.',
          ],
        },
        {
          title: 'Integració de polonesos i de la diàspora',
          paragraphs: [
            'Per a molta gent fora de Polònia la Final és una de les poques ocasions de conèixer altres polonesos fora del seu cercle quotidià de feina i família: nouvinguts, estudiants, persones que fa anys que són a l’estranger i els seus fills nascuts al nou país.',
            'Organitzar junts la Final crea una xarxa de coneguts que després funciona tot l’any: des d’ajuda per trobar feina i pis fins a amistats i festes compartides. Les escoles poloneses de dissabte, empreses, restaurants i associacions troben al quarter un punt de trobada.',
            'Els quarters a l’estranger també mostren a les comunitats locals la cultura, la cuina, la música i els costums polonesos. És una bona manera que veïns i amics vegin els polonesos des d’un costat que no es veu cada dia: com a persones capaces de mobilitzar-se pels altres.',
          ],
        },
      ],
      callout: {
        title: 'Fora de la frontera, però no fora de Polònia',
        paragraphs: [
          'Els quarters a l’estranger no només recullen diners: recorden que fora del país també viu una comunitat gran i activa a la qual li importa la salut dels nens i la gent gran polonesos.',
        ],
      },
      sourceNote: 'Dades: Fundació WOŚP; el nombre de països de la 34a Final encara no s’ha publicat en un resum únic i confirmat.',
    },
    staffs: {
      title: 'Quarters: grans i petits',
      intro:
        'La Final de WOŚP no se celebra en un sol lloc, sinó en més de mil sis-cents quarters alhora. Cadascun és un grup local de voluntaris.',
      stats: [
        { value: '1.681', label: 'quarters a la 34a Final' },
        { value: '≈ 1.590', label: 'a Polònia' },
        { value: '88', label: 'a l’estranger' },
        { value: '12.408 €', label: 'resultat de Barcelona a la 34a Final' },
      ],
      sections: [
        {
          title: 'Què és un quarter',
          paragraphs: [
            'Un quarter (sztab) és un grup local de voluntaris que organitza la Final a la seva ciutat o municipi. El crea qui s’inscriu a la fundació, i aquesta proporciona acreditacions, guardioles, normes de rendició de comptes i suport organitzatiu. Un quarter no té diners propis: els recull per a WOŚP.',
            'La immensa majoria dels quarters treballa unes setmanes a l’any al voltant de la Final. Després es dissol i es torna a formar la temporada següent.',
          ],
        },
        {
          title: 'Grans i petits',
          paragraphs: [
            'Els quarters més grans — en grans ciutats com Varsòvia, Cracòvia, Breslau o Gdansk — són organitzacions complexes amb centenars de voluntaris, escenaris de concerts, retransmissions i resultats de centenars de milers, de vegades milions, de zlotys.',
            'Al seu costat funcionen centenars de quarters petits: en escoles, pobles, ciutats petites, clubs i fins i tot en una sola empresa o parròquia. De vegades són només unes poques persones. Junts recullen una part important del resultat i fan que WOŚP sigui present a tot arreu.',
          ],
        },
        {
          title: 'On és Barcelona en aquest mapa',
          paragraphs: [
            'El quarter WOŚP Barcelona és dels petits. Som un grup reduït de voluntaris i el dia de la Final ens ajuden també amics, famílies i coneguts. A la 34a Final vam recollir 12.408 €, a la 33a — 13.881,91 € (amb esdeveniments paral·lels i subhastes).',
            'Davant de més de 263 milions de zlotys és, és clar, una fracció minúscula — però parlem de persones que viuen, treballen i estudien a Barcelona i organitzen un gran esdeveniment benèfic en el seu temps lliure. I ho fem sense interrupció des de fa més de 10 anys.',
            'Per ser un quarter a l’estranger també som actius més temps que la mateixa Final: subhastes en línia, reunions de voluntaris, esdeveniments per a nens (Sant Nicolau, Vigília de Sant Andreu), concerts i reportatges de tota la temporada, que per a nosaltres va de desembre a finals de gener.',
          ],
        },
      ],
      callout: {
        title: 'Un quarter petit, un gran significat',
        paragraphs: [
          'Per a la comunitat polonesa de Barcelona la nostra Final és més que una recaptació: és una festa compartida. Cada nou voluntari, patrocinador o persona que deixa alguna cosa a la guardiola fa que aquest quarter continuï.',
        ],
      },
    },
  },
};

const content: Record<AboutLocale, AboutBase> = { pl, en, es, ca };

export function getAboutContent(locale: string): AboutContent {
  const base = content[(locale as AboutLocale)] ?? content.pl;
  const extra = getAboutExtra(locale);
  const tabContent = { ...base.tabContent };
  (Object.keys(extra.tabs) as (keyof typeof extra.tabs)[]).forEach((key) => {
    const add = extra.tabs[key];
    const b = base.tabContent[key];
    tabContent[key] = { ...b, ...add, sections: [...b.sections, ...(add.sections ?? [])] };
  });
  return { ...base, tabs: getAboutTabLabels(locale), tabContent };
}
