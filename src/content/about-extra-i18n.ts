// Extra, more detailed content for the "About us" tabs (appended to about-i18n.ts content).
import type { AboutLocale, AboutTab } from './about-i18n';

export type ExtraKey = 'wosp' | 'scale' | 'support' | 'world' | 'staffs';

export interface AboutCta {
  title: string;
  text: string;
  join: string;
  donate: string;
  news: string;
}

export interface AboutExtraLocale {
  tabs: Record<ExtraKey, Partial<AboutTab>>;
  cta: AboutCta;
  labels: { facts: string; faq: string; chartNote: string; photo: string };
}

const pl: AboutExtraLocale = {
  labels: { facts: 'Czy wiesz, że…', faq: 'Najczęstsze pytania', photo: 'Zdjęcie', chartNote: 'Wybrane Finały, kwoty ostateczne (mln zł).' },
  cta: {
    title: 'Zagraj z nami',
    text: 'Sztab WOŚP Barcelona to ludzie tacy jak Ty. Możesz dołączyć jako wolontariusz, pomóc jednorazowo, zostać sponsorem albo po prostu wesprzeć zbiórkę.',
    join: 'Dołącz do sztabu',
    donate: 'Wesprzyj zbiórkę',
    news: 'Czytaj aktualności',
  },
  tabs: {
    wosp: {
      sections: [
        {
          title: 'Tradycje, które znają wszyscy',
          paragraphs: [
            'Czerwone serduszko WOŚP to jeden z najłatwiej rozpoznawalnych symboli w Polsce. Naklejane na koszulki, plecaki, samochody i drzwi mieszkań, przez kilka tygodni w roku jest po prostu wszędzie. Podobnie jak puszka — zaplombowana, z numerem i oficjalnym identyfikatorem wolontariusza.',
            'Finał ma też swój stały rytm. Cały dzień to koncerty, licytacje i zbiórki, a wieczorem odbywa się „Światełko do nieba” — pokaz fajerwerków w setkach miejscowości jednocześnie, który symbolicznie zamyka dzień. A latem czas na podziękowania: festiwal Pol’and’Rock, na który wstęp jest bezpłatny, a wolontariusze są jego najważniejszymi gośćmi.',
          ],
        },
        {
          title: 'Nie tylko sprzęt: programy WOŚP',
          paragraphs: [
            'Fundacja przez lata prowadziła także programy ogólnopolskie. Jednym z najbardziej znanych jest program badań przesiewowych słuchu noworodków, dzięki któremu możliwe jest wczesne wykrycie wad słuchu u najmłodszych dzieci. Ważną rolę odgrywa również edukacja: program „Ratujemy i uczymy ratować” uczy udzielania pierwszej pomocy, także w szkołach.',
            'Dzięki temu WOŚP to nie tylko zakup urządzeń, ale też próba zmiany tego, jak w Polsce myśli się o zdrowiu — od profilaktyki, przez szybką reakcję, aż po leczenie i rehabilitację.',
          ],
        },
        {
          title: 'Przejrzystość: skąd wiadomo, że pieniądze trafiają na cel',
          paragraphs: [
            'Puszki są zaplombowane i otwierane dopiero w sztabie, w obecności komisji. Wolontariusz ma identyfikator, a sztab — zarejestrowany numer. Fundacja ma status organizacji pożytku publicznego, co oznacza publiczne sprawozdania i kontrolę.',
            'Po zakupie sprzęt jest przekazywany szpitalom oficjalnie, a urządzenia oznaczone są serduszkiem — więc każdy może sprawdzić, gdzie pracują i do czego służą. Szpital, który otrzymuje sprzęt, zobowiązuje się leczyć pacjentów bezpłatnie w ramach publicznej służby zdrowia.',
          ],
        },
      ],
      facts: [
        'Pierwszy Finał odbył się 3 stycznia 1993 roku, a dziś odbywa się w setkach miejscowości w Polsce i na świecie jednocześnie.',
        'Puszki wolontariuszy są zaplombowane — otwiera się je dopiero w sztabie, w obecności komisji.',
        'Festiwal Pol’and’Rock (dawniej Przystanek Woodstock) ma od początku wstęp wolny — to podziękowanie dla wolontariuszy i sympatyków.',
      ],
      faq: [
        { q: 'Czy WOŚP leczy pacjentów?', a: 'Nie. Fundacja kupuje sprzęt medyczny i przekazuje go szpitalom, które leczą pacjentów bezpłatnie. Samo leczenie prowadzą szpitale.' },
        { q: 'Skąd mam wiedzieć, że wolontariusz jest prawdziwy?', a: 'Każdy wolontariusz ma oficjalny identyfikator z numerem sztabu oraz zaplombowaną puszkę z numerem. W razie wątpliwości można poprosić o pokazanie identyfikatora lub wpłacić online przez oficjalną stronę.' },
        { q: 'Czy mogę pomóc poza styczniem?', a: 'Tak. Fundacja przyjmuje wpłaty przez cały rok, a licytacje i e-skarbonki działają także poza Finałem. Sztab Barcelona również organizuje wydarzenia w ciągu sezonu.' },
        { q: 'Dlaczego co roku jest inny cel?', a: 'Dzięki temu pomoc może dotrzeć do różnych dziedzin medycyny: od kardiologii dziecięcej, przez okulistykę, aż po geriatrię. Cel wybiera się tam, gdzie największe są braki sprzętowe.' },
      ],
    },
    scale: {
      sections: [
        {
          title: 'Skąd się bierze wynik',
          paragraphs: [
            'Wynik Finału składa się z wielu strumieni: wpłat do puszek, zbiórek internetowych i e-skarbonek, licytacji, darowizn od firm i osób prywatnych oraz dochodów z koncertów i wydarzeń towarzyszących. Wielka część pieniędzy wpływa jeszcze po Finale, bo licytacje trwają do końca stycznia, a niektóre do lutego.',
            'Ta różnorodność jest siłą WOŚP: akcja nie zależy od jednego źródła, a każdy może dorzucić swoją cegiełkę — od grosza w puszce po dużą darowiznę firmy.',
          ],
        },
        {
          title: 'Wolontariusze: prawdziwy silnik',
          paragraphs: [
            'Około 120 tysięcy osób, które w jeden dzień wychodzą na ulice, to więcej niż mieszkańców niejednego polskiego miasta. Wielu z nich to uczniowie, studenci, harcerze, ale także całe rodziny, kluby sportowe i firmy.',
            'Dla wielu osób Finał to pierwsze w życiu doświadczenie wolontariatu. Uczy odpowiedzialności, współpracy i tego, że zwykłe osoby naprawdę mogą zmienić rzeczywistość.',
          ],
        },
        {
          title: 'Dlaczego WOŚP jest tak widoczne',
          paragraphs: [
            'Za rozpoznawalnością stoi spójny przekaz: jedno hasło na rok, jedno serduszko i jedna data. Do tego dochodzą artyści, sportowcy, media lokalne i ogólnopolskie oraz tysiące mniejszych inicjatyw, które w tym samym czasie robią własne wydarzenia — koncerty w remizach, biegi, turnieje, kiermasze szkolne.',
            'Efekt jest taki, że w styczniu o WOŚP rozmawia się w domach, szkołach, pracy i w internecie. To rzadki przykład akcji, która łączy ludzi o bardzo różnych poglądach — choć, jak wspomnieliśmy, nie wszyscy ją lubią.',
          ],
        },
      ],
      chart: {
        title: 'Rekordy z roku na rok',
        unit: 'mln zł',
        items: [
          { label: '1993', value: 2.4 },
          { label: '2000', value: 25.2 },
          { label: '2024', value: 281.9 },
          { label: '2025', value: 289.1 },
          { label: '2026', value: 263.5 },
        ],
      },
      facts: [
        'W 34. Finale zarejestrowano 1 681 sztabów — w Polsce i za granicą.',
        'Mniej więcej tyle osób, ile liczy duże polskie miasto, w jeden dzień wychodzi na ulice jako wolontariusze.',
        'Ostateczny wynik Finału zawsze jest znacznie wyższy niż kwota z wieczora Finału — różnicę robią licytacje i wpłaty online.',
      ],
      faq: [
        { q: 'Dlaczego wynik rośnie po Finale?', a: 'Bo po zakończeniu zbiórki do wyniku dolicza się licytacje internetowe, wpłaty online oraz dochody z wydarzeń towarzyszących. Dlatego kwotę ostateczną ogłasza się dopiero po kilku tygodniach.' },
        { q: 'Kto sprawdza rozliczenia WOŚP?', a: 'Fundacja ma status organizacji pożytku publicznego, więc składa publiczne sprawozdania, a jej finanse podlegają badaniu i kontroli. Dane są dostępne na stronie fundacji.' },
        { q: 'Czy to największa taka akcja w Polsce?', a: 'Tak — jest to największa w Polsce coroczna zbiórka charytatywna oparta na wolontariacie, zarówno pod względem wyniku, jak i liczby uczestników.' },
      ],
    },
    support: {
      sections: [
        {
          title: 'Co się dzieje ze sprzętem po zakupie',
          paragraphs: [
            'Po zakupie urządzenia przekazywane są szpitalom w formie darowizny. Szpital zobowiązuje się wykorzystywać je do leczenia pacjentów w ramach publicznej opieki zdrowotnej — bezpłatnie. Urządzenia są oznaczane serduszkiem, żeby wiadomo było, skąd pochodzą.',
            'Dzięki temu sprzęt nie zostaje „na papierze”: pracuje na oddziałach, na których pacjenci naprawdę go potrzebują. Wiele urządzeń służy po kilkanaście lat.',
          ],
        },
        {
          title: 'Dlaczego pomoc wciąż jest potrzebna',
          paragraphs: [
            'Po pierwsze: sprzęt się starzeje. Urządzenie, które pracuje od lat, w pewnym momencie trzeba wymienić, a zakup nowego jest wielkim wydatkiem dla szpitala. Po drugie: medycyna rozwija się szybko, a nowe technologie bywają drogie.',
            'Po trzecie: społeczeństwo się starzeje, więc rośnie liczba pacjentów wymagających opieki geriatrycznej. Po czwarte: nierówności regionalne — małe szpitale powiatowe mają znacznie mniejsze możliwości niż wielkie kliniki. Po piąte: kolejki do specjalistów i zabiegów pokazują, że potrzeby wciąż przewyższają możliwości.',
          ],
        },
        {
          title: 'Co to znaczy w praktyce',
          paragraphs: [
            'Wyobraź sobie oddział noworodkowy w małym mieście. Brakuje inkubatora, bo stary już nie działa, a nowy kosztuje fortunę. Dziecko trzeba przewieźć do szpitala oddalonego o kilkadziesiąt kilometrów. Tak wygląda codzienność tam, gdzie nie ma środków.',
            'Takich miejsc są w Polsce setki i właśnie tam sprzęt z serduszkiem zmienia najwięcej. Dlatego kolejny Finał — 35. — zagramy właśnie dla noworodków.',
          ],
        },
      ],
      compare: {
        title: 'Jak wygląda skala pomocy na tle całego systemu',
        big: 'Roczny budżet NFZ — ponad 200 mld zł',
        small: 'Rekordowy Finał WOŚP — 289 mln zł',
        note: 'Rekordowy Finał to około jedna tysięczna rocznych wydatków publicznego systemu — czyli znacznie mniej niż 1%. WOŚP uzupełnia system w konkretnych miejscach, ale nie zastępuje go.',
      },
      facts: [
        'WOŚP kupuje sprzęt dla szpitali publicznych — wszędzie tam, gdzie leczy się bezpłatnie.',
        'Cele Finałów obejmowały m.in. kardiochirurgię dziecięcą, onkologię, neonatologię, okulistykę, laryngologię, pulmonologię i geriatrię.',
        'Przy 35. Finale hasło brzmi „Dzisiaj?! Zdrowie noworodka najważniejsze!”.',
      ],
      faq: [
        { q: 'Czy WOŚP zastępuje państwo?', a: 'Nie. WOŚP uzupełnia publiczny system ochrony zdrowia w wąskich obszarach — przede wszystkim w zakupie nowoczesnego sprzętu. Leczenie i organizację opieki nadal zapewnia państwo.' },
        { q: 'Kto decyduje, gdzie trafi sprzęt?', a: 'Fundacja we współpracy z konsultantami medycznymi i placówkami ochrony zdrowia, według zapotrzebowania i spełnienia warunków (m.in. bezpłatne leczenie).' },
        { q: 'Czy WOŚP kupuje też leki?', a: 'Nie, głównym zakresem działania jest zakup urządzeń medycznych. Fundacja prowadzi też programy profilaktyczne i edukacyjne.' },
        { q: 'Co będzie celem kolejnego Finału?', a: '35. Finał — 31 stycznia 2027 — zagramy dla noworodków: zebrane środki trafią na sprzęt dla oddziałów noworodkowych, od sali porodowej po transport wcześniaków.' },
      ],
    },
    world: {
      sections: [
        {
          title: 'Jak wygląda Finał poza Polską',
          paragraphs: [
            'Poza krajem nie ma standardowego scenariusza: każdy sztab dopasowuje akcję do lokalnych możliwości. Gdzieś jest to koncert w polskim klubie, gdzie indziej kiermasz w polskiej szkole, zbiórka w parafii, wspólne gotowanie albo bieg charytatywny.',
            'Wspólną cechą jest jedno: ludzie, którzy na co dzień mieszkają daleko od Polski, zbierają się, żeby pomóc dzieciom i seniorom w kraju. Dla wielu to szczególnie ważne, bo to ich sposób na „oddanie czegoś” krajowi i bliskim.',
          ],
        },
        {
          title: 'Dlaczego Polonia gra',
          paragraphs: [
            'Powody są bardzo osobiste. Ktoś ma w Polsce rodziców, rodzeństwo albo dzieci. Ktoś sam kiedyś leżał w szpitalu, w którym stał sprzęt z serduszkiem. Ktoś chce, żeby jego dzieci, urodzone za granicą, poznały polskie tradycje i wartości — a Finał to świetna lekcja solidarności.',
            'Za granicą WOŚP daje też coś, czego często brakuje: poczucie wspólnoty. W dużym mieście, gdzie łatwo być anonimowym, wspólna zbiórka tworzy małą polską wioskę.',
          ],
        },
        {
          title: 'Polonia w Katalonii',
          paragraphs: [
            'W Barcelonie i Katalonii mieszka wielotysięczna społeczność polska: pracownicy, studenci, rodziny, przedsiębiorcy. Polskie szkoły sobotnie, restauracje, firmy i stowarzyszenia tworzą sieć, w której łatwo się znaleźć — a sztab WOŚP jest jednym z jej najbardziej widocznych elementów.',
            'Nasz Finał to też okazja, żeby pokazać Katalończykom i innym mieszkańcom miasta, że Polacy to nie tylko pracownicy i turyści, ale także społeczność, która potrafi się zmobilizować.',
          ],
        },
      ],
      facts: [
        'Sztaby zagraniczne wchodzą w skład wspólnego wyniku Finału — każde euro, dolar czy frank jest przeliczane na złotówki.',
        'W 33. Finale WOŚP grała w 23 krajach, od Europy po Amerykę Północną i Azję.',
        'Dla wielu uczestników sztabu za granicą Finał to pierwsza okazja do udziału w polskim wydarzeniu poza własnym domem.',
      ],
      faq: [
        { q: 'Czy trzeba mówić po polsku, żeby pomóc?', a: 'Nie. Wolontariuszem lub darczyńcą może być każdy, kto chce pomóc. W Barcelonie często gościmy też Katalończyków, Hiszpanów i osoby z innych krajów.' },
        { q: 'Jak założyć sztab za granicą?', a: 'Wystarczy zgłosić się do fundacji — przez stronę wosp.org.pl — i zebrać grupę chętnych. Fundacja pomoże w formalnościach, wyjaśni zasady rozliczania i dostarczy materiały.' },
        { q: 'Czy pieniądze z zagranicy trafiają do Polski?', a: 'Tak, środki trafiają do fundacji i są zaliczane do wspólnego wyniku. Dzięki temu pomagają szpitalom w Polsce.' },
      ],
    },
    staffs: {
      sections: [
        {
          title: 'Jak działa sztab od środka',
          paragraphs: [
            'Za każdym sztabem stoi grupa osób z podziałem ról: szef sztabu, który odpowiada za całość i kontakt z fundacją, skarbnik (rozliczenia), koordynator wolontariuszy, osoby od logistyki, programu artystycznego, promocji i mediów społecznościowych oraz wsparcie lokalnych partnerów.',
            'To wszystko działa dzięki wolontariatowi, w wolnym czasie, często po pracy. Dlatego sztaby, nawet małe, potrafią zrobić tyle, że z zewnątrz trudno uwierzyć.',
          ],
        },
        {
          title: 'Jak założyć sztab',
          paragraphs: [
            'Wystarczy zgłosić się do fundacji (formularz na stronie wosp.org.pl), podać dane szefa sztabu i miejscowość. Fundacja przekazuje informacje, materiały i wsparcie organizacyjne. Potem wystarczy zebrać zespół, zaplanować wydarzenia i w dniu Finału pomagać.',
            'Nie trzeba mieć doświadczenia, wystarczy zapał. Wiele sztabów — także w Barcelonie — zaczynało od kilku osób, które chciały po prostu „zagrać razem z Orkiestrą”.',
          ],
        },
        {
          title: 'Rok sztabu w Barcelonie',
          paragraphs: [
            'Sezon zaczyna się w grudniu: zbieramy zespół, szukamy sponsorów, ustalamy program, organizujemy spotkania i wydarzenia dla dzieci. Styczeń to czas Finału, a po nim jeszcze kilka tygodni licytacji internetowych i rozliczeń.',
            'Potem, zwykle w lutym, sztab zostaje rozwiązany — i tak co roku powstaje nowy. Dzięki temu każdy może dołączyć na jeden sezon, a ci, którym się spodoba, wracają kolejny raz.',
          ],
        },
      ],
      facts: [
        'Sztab WOŚP Barcelona nie ma własnych pieniędzy — działa dzięki sponsorom i wolontariuszom.',
        'Nasze wydarzenia towarzyszące obejmują m.in. zabawy mikołajkowe i andrzejkowe dla dzieci.',
        'Na naszym Finale pojawiają się artyści z Polski, a goście mogą skosztować polskiej kuchni.',
      ],
      faq: [
        { q: 'Ilu wolontariuszy potrzeba do sztabu?', a: 'Wystarczy kilka osób, żeby zacząć. W większych sztabach pracują setki wolontariuszy, ale w mniejszych wystarczy kilkunastoosobowy zespół z zapałem.' },
        { q: 'Czy sztab Barcelona zbiera na własny cel?', a: 'Nie. Zbieramy na cel ogłoszony przez fundację na dany rok — tak jak wszystkie sztaby w Polsce i na świecie.' },
        { q: 'Jak dołączyć do sztabu w Barcelonie?', a: 'Wystarczy napisać przez formularz kontaktowy albo na nasze media społecznościowe. Przyjmujemy każdą pomoc, także jednorazową.' },
        { q: 'Czy mogę pomóc, mieszkając poza Barceloną?', a: 'Tak. Możesz wpłacić online, wziąć udział w licytacjach na Allegro albo po prostu podzielić się informacją o naszym Finale. Możesz też dorzucić coś od siebie: zbieramy fanty na loterie i aukcje na Allegro. Jeśli tworzysz rękodzieło — obrazy, zakładki do książek, kubki — albo masz wyjątkowe zdolności, możesz podarować coś, co trafi na naszą licytację. Wystarczy też usługa lub przeżycie: obiad i wspólne poznawanie miejscowości, w której mieszkasz, wspólna wycieczka w góry, korepetycje czy wróżby z kart tarota. Zrobimy wszystko, co w naszej mocy, żeby Twój dar dobrze wypromować, a każda złotówka z aukcji wpłynie na cel 35. Finału WOŚP. Napisz do nas przez formularz kontaktowy.' },
      ],
    },
  },
};

const en: AboutExtraLocale = {
  labels: { facts: 'Did you know…', faq: 'Frequently asked questions', photo: 'Photo', chartNote: 'Selected Finales, final amounts (PLN million).' },
  cta: {
    title: 'Play with us',
    text: 'The WOŚP Barcelona staff is made of people like you. You can join as a volunteer, help once, become a sponsor, or simply support the collection.',
    join: 'Join the staff',
    donate: 'Support the collection',
    news: 'Read the news',
  },
  tabs: {
    wosp: {
      sections: [
        {
          title: 'Traditions everyone knows',
          paragraphs: [
            'The red WOŚP heart is one of the most recognisable symbols in Poland. Stuck on T-shirts, backpacks, cars and apartment doors, for a few weeks a year it is simply everywhere. So is the collection tin — sealed, numbered, and carried with the volunteer’s official ID.',
            'The Finale also has a steady rhythm. The whole day is concerts, auctions and collections, and in the evening comes the “Light to the Sky” — a fireworks show in hundreds of towns at once that symbolically closes the day. And in the summer comes the thank-you: the Pol’and’Rock festival, which has free admission and where volunteers are the most important guests.',
          ],
        },
        {
          title: 'Not just equipment: WOŚP programmes',
          paragraphs: [
            'Over the years the foundation has also run nationwide programmes. One of the best known is the newborn hearing screening programme, which allows hearing defects to be detected early in the youngest children. Education also plays a big role: the “We save and teach how to save” programme teaches first aid, including in schools.',
            'This makes WOŚP not only about buying devices but also an attempt to change how health is thought about in Poland — from prevention, through quick response, to treatment and rehabilitation.',
          ],
        },
        {
          title: 'Transparency: how do we know the money goes where it should',
          paragraphs: [
            'The tins are sealed and opened only in the staff, in the presence of a committee. Volunteers carry ID, and each staff has a registered number. The foundation has public benefit organisation status, which means public reports and oversight.',
            'After purchase, equipment is officially handed over to hospitals and marked with the heart — so anyone can check where it works and what it is for. A hospital receiving equipment undertakes to treat patients free of charge within the public health service.',
          ],
        },
      ],
      facts: [
        'The first Finale took place on 3 January 1993, and today it is held in hundreds of places in Poland and around the world at once.',
        'Volunteers’ tins are sealed — they are opened only in the staff, in the presence of a committee.',
        'The Pol’and’Rock festival (formerly Przystanek Woodstock) has had free admission from the start — a thank-you to volunteers and supporters.',
      ],
      faq: [
        { q: 'Does WOŚP treat patients?', a: 'No. The foundation buys medical equipment and hands it to hospitals that treat patients free of charge. The treatment itself is provided by the hospitals.' },
        { q: 'How do I know a volunteer is genuine?', a: 'Every volunteer has an official ID with the staff number and a sealed, numbered tin. If in doubt, you can ask to see the ID or donate online through the official website.' },
        { q: 'Can I help outside January?', a: 'Yes. The foundation accepts donations all year round, and auctions and e-piggy banks also run outside the Finale. The Barcelona staff also organises events throughout the season.' },
        { q: 'Why is there a different goal every year?', a: 'This lets help reach different fields of medicine: from paediatric cardiology through ophthalmology to geriatrics. The goal is chosen where equipment shortages are greatest.' },
      ],
    },
    scale: {
      sections: [
        {
          title: 'Where the result comes from',
          paragraphs: [
            'The Finale’s result is made of many streams: payments into tins, online collections and e-piggy banks, auctions, donations from companies and individuals, and income from concerts and accompanying events. A large part of the money comes in after the Finale, because auctions run to the end of January and some into February.',
            'This diversity is WOŚP’s strength: the action does not depend on a single source, and anyone can add their brick — from a coin in the tin to a large company donation.',
          ],
        },
        {
          title: 'Volunteers: the real engine',
          paragraphs: [
            'Around 120,000 people who take to the streets in a single day is more than the population of many Polish cities. Many of them are pupils, students and scouts, but also whole families, sports clubs and companies.',
            'For many people the Finale is their first volunteering experience. It teaches responsibility, cooperation and that ordinary people can truly change reality.',
          ],
        },
        {
          title: 'Why WOŚP is so visible',
          paragraphs: [
            'Behind the recognition is a consistent message: one slogan a year, one heart and one date. Add artists, athletes, local and national media and thousands of smaller initiatives that run their own events at the same time — concerts in fire stations, runs, tournaments, school fairs.',
            'The result is that in January people talk about WOŚP at home, at school, at work and online. It is a rare example of an action that unites people with very different views — although, as mentioned, not everyone likes it.',
          ],
        },
      ],
      chart: {
        title: 'Records year after year',
        unit: 'PLN m',
        items: [
          { label: '1993', value: 2.4 },
          { label: '2000', value: 25.2 },
          { label: '2024', value: 281.9 },
          { label: '2025', value: 289.1 },
          { label: '2026', value: 263.5 },
        ],
      },
      facts: [
        'In the 34th Finale 1,681 staffs were registered — in Poland and abroad.',
        'Roughly as many people as live in a large Polish city take to the streets as volunteers in a single day.',
        'The final result of a Finale is always much higher than the figure from the Finale evening — auctions and online payments make the difference.',
      ],
      faq: [
        { q: 'Why does the result grow after the Finale?', a: 'Because after the collection ends, online auctions, online payments and income from accompanying events are added. That is why the final amount is announced only after a few weeks.' },
        { q: 'Who checks WOŚP’s accounts?', a: 'The foundation has public benefit organisation status, so it files public reports, and its finances are audited and inspected. The data is available on the foundation’s website.' },
        { q: 'Is it the biggest such action in Poland?', a: 'Yes — it is the largest annual volunteer-based charity collection in Poland, in both result and number of participants.' },
      ],
    },
    support: {
      sections: [
        {
          title: 'What happens to the equipment after purchase',
          paragraphs: [
            'After purchase, devices are handed to hospitals as donations. The hospital undertakes to use them to treat patients within public healthcare — free of charge. Devices are marked with the heart so it is clear where they come from.',
            'This way the equipment does not stay “on paper”: it works on wards where patients truly need it. Many devices serve for more than a decade.',
          ],
        },
        {
          title: 'Why help is still needed',
          paragraphs: [
            'First: equipment ages. A device that has worked for years eventually has to be replaced, and buying a new one is a huge expense for a hospital. Second: medicine develops fast, and new technologies can be expensive.',
            'Third: society is ageing, so the number of patients needing geriatric care is growing. Fourth: regional inequality — small district hospitals have far fewer options than large clinics. Fifth: queues to specialists and procedures show that needs still exceed capacity.',
          ],
        },
        {
          title: 'What this means in practice',
          paragraphs: [
            'Imagine a neonatal ward in a small town. An incubator is missing because the old one no longer works and a new one costs a fortune. A baby has to be transported to a hospital dozens of kilometres away. That is everyday life where funds are lacking.',
            'There are hundreds of such places in Poland, and that is where equipment with the heart changes the most. That is why the next Finale — the 35th — we play for newborns.',
          ],
        },
      ],
      compare: {
        title: 'The scale of help compared with the whole system',
        big: 'Annual National Health Fund budget — over PLN 200 bn',
        small: 'Record WOŚP Finale — PLN 289 m',
        note: 'A record Finale is about one thousandth of the annual spending of the public system — far less than 1%. WOŚP fills gaps in specific places but does not replace the system.',
      },
      facts: [
        'WOŚP buys equipment for public hospitals — wherever patients are treated free of charge.',
        'Finale goals have included paediatric cardiac surgery, oncology, neonatology, ophthalmology, laryngology, pulmonology and geriatrics.',
        'For the 35th Finale the slogan is “Today?! Newborn health comes first!”.',
      ],
      faq: [
        { q: 'Does WOŚP replace the state?', a: 'No. WOŚP complements the public healthcare system in narrow areas — above all in buying modern equipment. Treatment and organising care are still provided by the state.' },
        { q: 'Who decides where the equipment goes?', a: 'The foundation, together with medical consultants and healthcare facilities, according to need and meeting conditions (including free treatment).' },
        { q: 'Does WOŚP also buy medicines?', a: 'No, the main scope is buying medical devices. The foundation also runs prevention and education programmes.' },
        { q: 'What will the next Finale’s goal be?', a: 'For the 35th Finale — 31 January 2027 — we play for newborns: funds will go to equipment for neonatal wards, from the delivery room to premature-baby transport.' },
      ],
    },
    world: {
      sections: [
        {
          title: 'What the Finale looks like outside Poland',
          paragraphs: [
            'Abroad there is no standard scenario: every staff adapts the action to local possibilities. Somewhere it is a concert in a Polish club, elsewhere a fair at a Polish school, a collection in a parish, a cook-together or a charity run.',
            'What they share is one thing: people who live far from Poland every day come together to help children and seniors back home. For many that is especially important, because it is their way of “giving something back” to their country and loved ones.',
          ],
        },
        {
          title: 'Why the diaspora plays',
          paragraphs: [
            'The reasons are very personal. Someone has parents, siblings or children in Poland. Someone once lay in a hospital where equipment with the heart stood. Someone wants their children, born abroad, to learn Polish traditions and values — and the Finale is a great lesson in solidarity.',
            'Abroad WOŚP also gives something that is often missing: a sense of community. In a big city where it is easy to stay anonymous, a shared collection creates a small Polish village.',
          ],
        },
        {
          title: 'Polonia in Catalonia',
          paragraphs: [
            'Barcelona and Catalonia are home to a Polish community of several thousand people: workers, students, families, entrepreneurs. Polish Saturday schools, restaurants, companies and associations form a network that is easy to find your way into — and the WOŚP staff is one of its most visible elements.',
            'Our Finale is also a chance to show Catalans and other residents of the city that Poles are not just workers and tourists, but also a community that can mobilise.',
          ],
        },
      ],
      facts: [
        'Staffs abroad count towards the Finale’s common result — every euro, dollar or franc is converted into złoty.',
        'In the 33rd Finale WOŚP played in 23 countries, from Europe to North America and Asia.',
        'For many participants in a staff abroad, the Finale is their first chance to take part in a Polish event outside their own home.',
      ],
      faq: [
        { q: 'Do I need to speak Polish to help?', a: 'No. Anyone who wants to help can be a volunteer or a donor. In Barcelona we often host Catalans, Spaniards and people from other countries.' },
        { q: 'How do I set up a staff abroad?', a: 'Just register with the foundation — through wosp.org.pl — and gather a group of people. The foundation helps with formalities, explains the accounting rules and provides materials.' },
        { q: 'Does money from abroad reach Poland?', a: 'Yes, funds go to the foundation and count towards the common result. This way they help hospitals in Poland.' },
      ],
    },
    staffs: {
      sections: [
        {
          title: 'How a staff works from the inside',
          paragraphs: [
            'Behind every staff is a group of people with defined roles: the head of the staff, who is responsible for the whole and for contact with the foundation, a treasurer (accounts), a volunteer coordinator, people for logistics, the artistic programme, promotion and social media, plus support from local partners.',
            'All of this runs on volunteering, in free time, often after work. That is why staffs, even small ones, can do so much that it is hard to believe from the outside.',
          ],
        },
        {
          title: 'How to set up a staff',
          paragraphs: [
            'You just register with the foundation (form on wosp.org.pl), giving the head of the staff and the town. The foundation provides information, materials and organisational support. Then you only need to gather a team, plan events and help on Finale day.',
            'You do not need experience, just enthusiasm. Many staffs — including in Barcelona — started with a few people who simply wanted to “play with the Orchestra”.',
          ],
        },
        {
          title: 'A year of the staff in Barcelona',
          paragraphs: [
            'The season begins in December: we gather the team, look for sponsors, set the programme, and organise meetings and events for children. January is Finale time, followed by a few more weeks of online auctions and accounting.',
            'Then, usually in February, the staff is dissolved — and a new one is formed every year. That way anyone can join for one season, and those who like it come back.',
          ],
        },
      ],
      facts: [
        'The WOŚP Barcelona staff has no money of its own — it runs on sponsors and volunteers.',
        'Our accompanying events include St Nicholas and St Andrew’s Eve parties for children.',
        'At our Finale artists from Poland appear, and guests can taste Polish food.',
      ],
      faq: [
        { q: 'How many volunteers does a staff need?', a: 'A few people are enough to start. Larger staffs have hundreds of volunteers, but smaller ones can manage with a keen team of a dozen or so.' },
        { q: 'Does the Barcelona staff collect for its own goal?', a: 'No. We collect for the goal announced by the foundation for that year — like all staffs in Poland and around the world.' },
        { q: 'How do I join the staff in Barcelona?', a: 'Just write through the contact form or our social media. We welcome any help, including one-off.' },
        { q: 'Can I help if I live outside Barcelona?', a: 'Yes. You can donate online, take part in the Allegro auctions, or simply share information about our Finale. You can also contribute something of your own: we collect items for raffles and Allegro auctions. If you make handmade things — paintings, bookmarks, mugs — or have a special talent, you can donate something for our auction. A service or an experience works too: a lunch and a tour of the place where you live, a shared hiking trip, tutoring, or tarot readings. We will do everything we can to promote your gift well, and every złoty from the auctions will go to the goal of the 35th WOŚP Finale. Write to us through the contact form.' },
      ],
    },
  },
};

const es: AboutExtraLocale = {
  labels: { facts: '¿Sabías que…?', faq: 'Preguntas frecuentes', photo: 'Foto', chartNote: 'Finales seleccionadas, importes definitivos (millones de zlotys).' },
  cta: {
    title: 'Toca con nosotros',
    text: 'El cuartel WOŚP Barcelona está formado por personas como tú. Puedes unirte como voluntario, ayudar una vez, ser patrocinador o simplemente apoyar la recaudación.',
    join: 'Únete al cuartel',
    donate: 'Apoya la recaudación',
    news: 'Leer las noticias',
  },
  tabs: {
    wosp: {
      sections: [
        {
          title: 'Tradiciones que todos conocen',
          paragraphs: [
            'El corazón rojo de WOŚP es uno de los símbolos más reconocibles de Polonia. Pegado en camisetas, mochilas, coches y puertas de casas, durante unas semanas al año está simplemente en todas partes. Igual que la hucha: precintada, numerada y con la identificación oficial del voluntario.',
            'La Final también tiene su ritmo fijo. Todo el día hay conciertos, subastas y recaudaciones, y por la noche llega la «Luz al cielo»: un espectáculo de fuegos artificiales en cientos de localidades a la vez que cierra simbólicamente el día. Y en verano llega el agradecimiento: el festival Pol’and’Rock, de entrada gratuita, donde los voluntarios son los invitados más importantes.',
          ],
        },
        {
          title: 'No solo equipamiento: programas de WOŚP',
          paragraphs: [
            'A lo largo de los años la fundación también ha llevado a cabo programas de alcance nacional. Uno de los más conocidos es el programa de cribado auditivo neonatal, que permite detectar a tiempo defectos de audición en los más pequeños. La educación también tiene un papel importante: el programa «Salvamos y enseñamos a salvar» enseña primeros auxilios, también en las escuelas.',
            'Así WOŚP no es solo comprar aparatos, sino también un intento de cambiar cómo se piensa en la salud en Polonia: desde la prevención, pasando por la reacción rápida, hasta el tratamiento y la rehabilitación.',
          ],
        },
        {
          title: 'Transparencia: cómo sabemos que el dinero va donde debe',
          paragraphs: [
            'Las huchas están precintadas y solo se abren en el cuartel, ante una comisión. Los voluntarios llevan identificación y cada cuartel tiene un número registrado. La fundación tiene la condición de organización de utilidad pública, lo que implica informes públicos y control.',
            'Tras la compra, el equipamiento se entrega oficialmente a los hospitales y se marca con el corazón, de modo que cualquiera puede comprobar dónde trabaja y para qué sirve. El hospital que lo recibe se compromete a atender a los pacientes gratuitamente dentro del sistema público de salud.',
          ],
        },
      ],
      facts: [
        'La primera Final se celebró el 3 de enero de 1993 y hoy se celebra en cientos de lugares de Polonia y del mundo a la vez.',
        'Las huchas de los voluntarios están precintadas: solo se abren en el cuartel, ante una comisión.',
        'El festival Pol’and’Rock (antes Przystanek Woodstock) tiene entrada gratuita desde el principio: es un agradecimiento a voluntarios y simpatizantes.',
      ],
      faq: [
        { q: '¿WOŚP trata pacientes?', a: 'No. La fundación compra equipamiento médico y lo entrega a hospitales que atienden gratuitamente. El tratamiento lo prestan los hospitales.' },
        { q: '¿Cómo sé que un voluntario es auténtico?', a: 'Cada voluntario lleva una identificación oficial con el número del cuartel y una hucha precintada y numerada. En caso de duda se puede pedir que muestre la identificación o donar en línea en la web oficial.' },
        { q: '¿Puedo ayudar fuera de enero?', a: 'Sí. La fundación acepta donaciones todo el año, y las subastas y huchas electrónicas funcionan también fuera de la Final. El cuartel de Barcelona organiza además eventos durante toda la temporada.' },
        { q: '¿Por qué cada año hay un objetivo distinto?', a: 'Así la ayuda puede llegar a distintos campos de la medicina: desde la cardiología infantil, pasando por la oftalmología, hasta la geriatría. El objetivo se elige donde más faltan equipos.' },
      ],
    },
    scale: {
      sections: [
        {
          title: 'De dónde sale el resultado',
          paragraphs: [
            'El resultado de la Final se compone de muchas fuentes: dinero de las huchas, recaudaciones en línea y huchas electrónicas, subastas, donaciones de empresas y particulares e ingresos de conciertos y eventos paralelos. Gran parte del dinero llega después de la Final, porque las subastas duran hasta finales de enero y algunas hasta febrero.',
            'Esta diversidad es la fuerza de WOŚP: la acción no depende de una sola fuente y cualquiera puede aportar su granito de arena, desde una moneda en la hucha hasta una gran donación de empresa.',
          ],
        },
        {
          title: 'Voluntarios: el verdadero motor',
          paragraphs: [
            'Unas 120.000 personas que salen a la calle en un solo día son más que los habitantes de muchas ciudades polacas. Muchos son alumnos, estudiantes y scouts, pero también familias enteras, clubes deportivos y empresas.',
            'Para mucha gente la Final es su primera experiencia de voluntariado. Enseña responsabilidad, cooperación y que la gente corriente puede realmente cambiar la realidad.',
          ],
        },
        {
          title: 'Por qué WOŚP es tan visible',
          paragraphs: [
            'Tras el reconocimiento hay un mensaje coherente: un lema al año, un corazón y una fecha. A ello se suman artistas, deportistas, medios locales y nacionales y miles de iniciativas menores que hacen sus propios eventos al mismo tiempo: conciertos en parques de bomberos, carreras, torneos, mercadillos escolares.',
            'El resultado es que en enero se habla de WOŚP en casa, en la escuela, en el trabajo y en internet. Es un raro ejemplo de acción que une a personas con ideas muy distintas, aunque, como hemos dicho, no a todo el mundo le gusta.',
          ],
        },
      ],
      chart: {
        title: 'Récords año tras año',
        unit: 'M zł',
        items: [
          { label: '1993', value: 2.4 },
          { label: '2000', value: 25.2 },
          { label: '2024', value: 281.9 },
          { label: '2025', value: 289.1 },
          { label: '2026', value: 263.5 },
        ],
      },
      facts: [
        'En la 34.ª Final se registraron 1.681 cuarteles, en Polonia y en el extranjero.',
        'Aproximadamente tantas personas como habitantes tiene una gran ciudad polaca salen a la calle como voluntarias en un solo día.',
        'El resultado definitivo de una Final siempre es mucho mayor que la cifra de la noche de la Final: la diferencia la marcan las subastas y los pagos en línea.',
      ],
      faq: [
        { q: '¿Por qué crece el resultado después de la Final?', a: 'Porque al terminar la recaudación se suman las subastas en línea, los pagos en línea y los ingresos de eventos paralelos. Por eso el importe definitivo se anuncia pasadas unas semanas.' },
        { q: '¿Quién revisa las cuentas de WOŚP?', a: 'La fundación tiene la condición de organización de utilidad pública, por lo que presenta informes públicos y sus finanzas se auditan y controlan. Los datos están en la web de la fundación.' },
        { q: '¿Es la mayor acción de este tipo en Polonia?', a: 'Sí: es la mayor recaudación benéfica anual basada en el voluntariado de Polonia, tanto por resultado como por número de participantes.' },
      ],
    },
    support: {
      sections: [
        {
          title: 'Qué pasa con el equipamiento tras la compra',
          paragraphs: [
            'Tras la compra, los aparatos se entregan a los hospitales como donación. El hospital se compromete a usarlos para tratar pacientes dentro de la sanidad pública, gratuitamente. Los aparatos se marcan con el corazón para que se sepa de dónde vienen.',
            'Así el equipamiento no se queda «en el papel»: trabaja en plantas donde los pacientes realmente lo necesitan. Muchos aparatos sirven más de diez años.',
          ],
        },
        {
          title: 'Por qué la ayuda sigue siendo necesaria',
          paragraphs: [
            'Primero: el equipamiento envejece. Un aparato que lleva años trabajando tarde o temprano hay que sustituirlo, y comprar uno nuevo es un gran gasto para un hospital. Segundo: la medicina avanza rápido y las nuevas tecnologías pueden ser caras.',
            'Tercero: la sociedad envejece, por lo que crece el número de pacientes que necesitan atención geriátrica. Cuarto: las desigualdades regionales: los pequeños hospitales comarcales tienen muchas menos posibilidades que las grandes clínicas. Quinto: las listas de espera para especialistas e intervenciones muestran que las necesidades siguen superando la capacidad.',
          ],
        },
        {
          title: 'Qué significa en la práctica',
          paragraphs: [
            'Imagina una planta de neonatos en una ciudad pequeña. Falta una incubadora porque la vieja ya no funciona y una nueva cuesta una fortuna. Hay que trasladar al bebé a un hospital a decenas de kilómetros. Así es el día a día donde faltan fondos.',
            'Hay cientos de lugares así en Polonia y es allí donde el equipamiento con el corazón cambia más cosas. Por eso la próxima Final, la 35.ª, tocamos por los recién nacidos.',
          ],
        },
      ],
      compare: {
        title: 'La escala de la ayuda frente al conjunto del sistema',
        big: 'Presupuesto anual del Fondo Nacional de Salud: más de 200.000 M zł',
        small: 'Final récord de WOŚP: 289 M zł',
        note: 'Una Final récord es aproximadamente una milésima del gasto anual del sistema público, mucho menos del 1 %. WOŚP cubre huecos en lugares concretos, pero no sustituye al sistema.',
      },
      facts: [
        'WOŚP compra equipamiento para hospitales públicos: allí donde se atiende gratuitamente.',
        'Los objetivos de las Finales han incluido cirugía cardíaca infantil, oncología, neonatología, oftalmología, laringología, neumología y geriatría.',
        'En la 35.ª Final el lema es «¿Hoy?! ¡La salud del recién nacido es lo más importante!».',
      ],
      faq: [
        { q: '¿WOŚP sustituye al Estado?', a: 'No. WOŚP complementa el sistema público de salud en áreas concretas, sobre todo en la compra de equipamiento moderno. El tratamiento y la organización de la atención siguen a cargo del Estado.' },
        { q: '¿Quién decide adónde va el equipamiento?', a: 'La fundación junto con consultores médicos y centros sanitarios, según la necesidad y el cumplimiento de condiciones (entre ellas, tratamiento gratuito).' },
        { q: '¿WOŚP también compra medicamentos?', a: 'No, el ámbito principal es la compra de aparatos médicos. La fundación también lleva programas de prevención y educación.' },
        { q: '¿Cuál será el objetivo de la próxima Final?', a: 'En la 35.ª Final, el 31 de enero de 2027, tocamos por los recién nacidos: los fondos irán a equipamiento para plantas neonatales, desde la sala de partos hasta el transporte de prematuros.' },
      ],
    },
    world: {
      sections: [
        {
          title: 'Cómo es la Final fuera de Polonia',
          paragraphs: [
            'En el extranjero no hay un guion estándar: cada cuartel adapta la acción a sus posibilidades locales. En un sitio es un concierto en un club polaco, en otro un mercadillo en una escuela polaca, una recaudación en una parroquia, una cena compartida o una carrera benéfica.',
            'Lo común es una cosa: personas que viven lejos de Polonia se reúnen para ayudar a niños y mayores en su país. Para muchos es especialmente importante porque es su forma de «devolver algo» a su país y a sus seres queridos.',
          ],
        },
        {
          title: 'Por qué toca la diáspora',
          paragraphs: [
            'Las razones son muy personales. Alguien tiene en Polonia a sus padres, hermanos o hijos. Alguien estuvo ingresado en un hospital donde había equipamiento con el corazón. Alguien quiere que sus hijos, nacidos en el extranjero, conozcan las tradiciones y valores polacos, y la Final es una gran lección de solidaridad.',
            'En el extranjero WOŚP da además algo que a menudo falta: sentido de comunidad. En una gran ciudad donde es fácil ser anónimo, una recaudación compartida crea un pequeño pueblo polaco.',
          ],
        },
        {
          title: 'La comunidad polaca en Cataluña',
          paragraphs: [
            'En Barcelona y Cataluña vive una comunidad polaca de varios miles de personas: trabajadores, estudiantes, familias, empresarios. Las escuelas polacas de sábado, restaurantes, empresas y asociaciones forman una red en la que es fácil integrarse, y el cuartel de WOŚP es uno de sus elementos más visibles.',
            'Nuestra Final es también una oportunidad de mostrar a los catalanes y a otros vecinos de la ciudad que los polacos no son solo trabajadores y turistas, sino también una comunidad capaz de movilizarse.',
          ],
        },
      ],
      facts: [
        'Los cuarteles en el extranjero cuentan para el resultado común de la Final: cada euro, dólar o franco se convierte en zlotys.',
        'En la 33.ª Final WOŚP tocó en 23 países, desde Europa hasta Norteamérica y Asia.',
        'Para muchos participantes de un cuartel en el extranjero, la Final es su primera ocasión de participar en un evento polaco fuera de su casa.',
      ],
      faq: [
        { q: '¿Hace falta hablar polaco para ayudar?', a: 'No. Puede ser voluntario o donante cualquiera que quiera ayudar. En Barcelona recibimos a menudo a catalanes, españoles y personas de otros países.' },
        { q: '¿Cómo se crea un cuartel en el extranjero?', a: 'Basta con inscribirse en la fundación —en wosp.org.pl— y reunir a un grupo de personas. La fundación ayuda con los trámites, explica las normas de rendición de cuentas y proporciona materiales.' },
        { q: '¿El dinero del extranjero llega a Polonia?', a: 'Sí, los fondos van a la fundación y cuentan para el resultado común. Así ayudan a los hospitales de Polonia.' },
      ],
    },
    staffs: {
      sections: [
        {
          title: 'Cómo funciona un cuartel por dentro',
          paragraphs: [
            'Detrás de cada cuartel hay un grupo de personas con roles definidos: el jefe del cuartel, responsable del conjunto y del contacto con la fundación, un tesorero (cuentas), un coordinador de voluntarios, personas de logística, programa artístico, promoción y redes sociales, además del apoyo de socios locales.',
            'Todo funciona con voluntariado, en tiempo libre, a menudo después del trabajo. Por eso los cuarteles, incluso pequeños, pueden hacer tanto que desde fuera cuesta creerlo.',
          ],
        },
        {
          title: 'Cómo crear un cuartel',
          paragraphs: [
            'Basta con inscribirse en la fundación (formulario en wosp.org.pl), indicando al jefe del cuartel y la localidad. La fundación facilita información, materiales y apoyo organizativo. Después solo hay que reunir un equipo, planificar eventos y ayudar el día de la Final.',
            'No hace falta experiencia, solo entusiasmo. Muchos cuarteles, también el de Barcelona, empezaron con unas pocas personas que simplemente querían «tocar con la Orquesta».',
          ],
        },
        {
          title: 'Un año del cuartel en Barcelona',
          paragraphs: [
            'La temporada empieza en diciembre: reunimos al equipo, buscamos patrocinadores, fijamos el programa y organizamos reuniones y eventos para niños. Enero es el momento de la Final, seguido de unas semanas más de subastas en línea y cuentas.',
            'Después, normalmente en febrero, el cuartel se disuelve, y cada año se forma uno nuevo. Así cualquiera puede unirse durante una temporada y quien lo disfruta vuelve.',
          ],
        },
      ],
      facts: [
        'El cuartel WOŚP Barcelona no tiene dinero propio: funciona gracias a patrocinadores y voluntarios.',
        'Nuestros eventos paralelos incluyen fiestas de San Nicolás y de la Víspera de San Andrés para niños.',
        'En nuestra Final actúan artistas de Polonia y los invitados pueden probar la cocina polaca.',
      ],
      faq: [
        { q: '¿Cuántos voluntarios necesita un cuartel?', a: 'Basta con unas pocas personas para empezar. Los cuarteles más grandes tienen cientos de voluntarios, pero los pequeños pueden funcionar con un equipo entusiasta de una docena.' },
        { q: '¿El cuartel de Barcelona recauda para un objetivo propio?', a: 'No. Recaudamos para el objetivo anunciado por la fundación para ese año, como todos los cuarteles de Polonia y del mundo.' },
        { q: '¿Cómo me uno al cuartel de Barcelona?', a: 'Basta con escribir por el formulario de contacto o por nuestras redes sociales. Aceptamos cualquier ayuda, también puntual.' },
        { q: '¿Puedo ayudar si vivo fuera de Barcelona?', a: 'Sí. Puedes donar en línea, participar en las subastas de Allegro o simplemente difundir información sobre nuestra Final. También puedes aportar algo tuyo: recogemos objetos para sorteos y subastas en Allegro. Si haces artesanía (cuadros, marcapáginas, tazas) o tienes un talento especial, puedes donar algo para nuestra subasta. También sirve un servicio o una experiencia: una comida y una visita por el lugar donde vives, una excursión conjunta a la montaña, clases particulares o lecturas de tarot. Haremos todo lo posible por promocionar bien tu aportación, y cada zloty de las subastas irá al objetivo de la 35.ª Final de WOŚP. Escríbenos por el formulario de contacto.' },
      ],
    },
  },
};

const ca: AboutExtraLocale = {
  labels: { facts: 'Sabies que…?', faq: 'Preguntes freqüents', photo: 'Foto', chartNote: 'Finals seleccionades, imports definitius (milions de zlotys).' },
  cta: {
    title: 'Toca amb nosaltres',
    text: 'El quarter WOŚP Barcelona està format per persones com tu. Pots unir-te com a voluntari, ajudar una vegada, ser patrocinador o simplement donar suport a la recaptació.',
    join: 'Uneix-te al quarter',
    donate: 'Dona suport a la recaptació',
    news: 'Llegeix les notícies',
  },
  tabs: {
    wosp: {
      sections: [
        {
          title: 'Tradicions que tothom coneix',
          paragraphs: [
            'El cor vermell de WOŚP és un dels símbols més reconeixibles de Polònia. Enganxat a samarretes, motxilles, cotxes i portes de cases, unes setmanes a l’any és senzillament a tot arreu. Igual que la guardiola: precintada, numerada i amb la identificació oficial del voluntari.',
            'La Final també té el seu ritme fix. Tot el dia hi ha concerts, subhastes i recaptacions, i al vespre arriba la «Llum al cel»: un espectacle de focs artificials en centenars de localitats alhora que tanca simbòlicament el dia. I a l’estiu arriba l’agraïment: el festival Pol’and’Rock, d’entrada gratuïta, on els voluntaris són els convidats més importants.',
          ],
        },
        {
          title: 'No només equipament: programes de WOŚP',
          paragraphs: [
            'Al llarg dels anys la fundació també ha dut a terme programes d’abast nacional. Un dels més coneguts és el programa de cribratge auditiu neonatal, que permet detectar a temps defectes d’audició en els més petits. L’educació també hi té un paper important: el programa «Salvem i ensenyem a salvar» ensenya primers auxilis, també a les escoles.',
            'Així WOŚP no és només comprar aparells, sinó també un intent de canviar com es pensa en la salut a Polònia: des de la prevenció, passant per la reacció ràpida, fins al tractament i la rehabilitació.',
          ],
        },
        {
          title: 'Transparència: com sabem que els diners van allà on han d’anar',
          paragraphs: [
            'Les guardioles estan precintades i només s’obren al quarter, davant d’una comissió. Els voluntaris porten identificació i cada quarter té un número registrat. La fundació té la condició d’organització d’utilitat pública, cosa que implica informes públics i control.',
            'Després de la compra, l’equipament es lliura oficialment als hospitals i es marca amb el cor, de manera que qualsevol pot comprovar on treballa i per a què serveix. L’hospital que el rep es compromet a atendre els pacients gratuïtament dins del sistema públic de salut.',
          ],
        },
      ],
      facts: [
        'La primera Final es va celebrar el 3 de gener de 1993 i avui se celebra en centenars de llocs de Polònia i del món alhora.',
        'Les guardioles dels voluntaris estan precintades: només s’obren al quarter, davant d’una comissió.',
        'El festival Pol’and’Rock (abans Przystanek Woodstock) té entrada gratuïta des del principi: és un agraïment a voluntaris i simpatitzants.',
      ],
      faq: [
        { q: 'WOŚP tracta pacients?', a: 'No. La fundació compra equipament mèdic i el lliura a hospitals que atenen gratuïtament. El tractament el presten els hospitals.' },
        { q: 'Com sé que un voluntari és autèntic?', a: 'Cada voluntari porta una identificació oficial amb el número del quarter i una guardiola precintada i numerada. En cas de dubte es pot demanar que mostri la identificació o donar en línia al web oficial.' },
        { q: 'Puc ajudar fora de gener?', a: 'Sí. La fundació accepta donacions tot l’any, i les subhastes i guardioles electròniques funcionen també fora de la Final. El quarter de Barcelona organitza a més esdeveniments durant tota la temporada.' },
        { q: 'Per què cada any hi ha un objectiu diferent?', a: 'Així l’ajuda pot arribar a diferents camps de la medicina: des de la cardiologia infantil, passant per l’oftalmologia, fins a la geriatria. L’objectiu es tria on més falten equips.' },
      ],
    },
    scale: {
      sections: [
        {
          title: 'D’on surt el resultat',
          paragraphs: [
            'El resultat de la Final es compon de moltes fonts: diners de les guardioles, recaptacions en línia i guardioles electròniques, subhastes, donacions d’empreses i particulars i ingressos de concerts i esdeveniments paral·lels. Una gran part dels diners arriba després de la Final, perquè les subhastes duren fins a finals de gener i algunes fins al febrer.',
            'Aquesta diversitat és la força de WOŚP: l’acció no depèn d’una sola font i qualsevol pot aportar el seu gra de sorra, des d’una moneda a la guardiola fins a una gran donació d’empresa.',
          ],
        },
        {
          title: 'Voluntaris: el veritable motor',
          paragraphs: [
            'Unes 120.000 persones que surten al carrer en un sol dia són més que els habitants de moltes ciutats poloneses. Molts són alumnes, estudiants i escoltes, però també famílies senceres, clubs esportius i empreses.',
            'Per a molta gent la Final és la seva primera experiència de voluntariat. Ensenya responsabilitat, cooperació i que la gent corrent pot realment canviar la realitat.',
          ],
        },
        {
          title: 'Per què WOŚP és tan visible',
          paragraphs: [
            'Darrere del reconeixement hi ha un missatge coherent: un lema a l’any, un cor i una data. A això s’hi sumen artistes, esportistes, mitjans locals i nacionals i milers d’iniciatives menors que fan els seus propis esdeveniments alhora: concerts en parcs de bombers, curses, tornejos, mercats escolars.',
            'El resultat és que al gener es parla de WOŚP a casa, a l’escola, a la feina i a internet. És un exemple estrany d’acció que uneix persones amb idees molt diferents, tot i que, com hem dit, no a tothom li agrada.',
          ],
        },
      ],
      chart: {
        title: 'Rècords any rere any',
        unit: 'M zł',
        items: [
          { label: '1993', value: 2.4 },
          { label: '2000', value: 25.2 },
          { label: '2024', value: 281.9 },
          { label: '2025', value: 289.1 },
          { label: '2026', value: 263.5 },
        ],
      },
      facts: [
        'A la 34a Final es van registrar 1.681 quarters, a Polònia i a l’estranger.',
        'Aproximadament tantes persones com habitants té una gran ciutat polonesa surten al carrer com a voluntàries en un sol dia.',
        'El resultat definitiu d’una Final sempre és molt més gran que la xifra del vespre de la Final: la diferència la marquen les subhastes i els pagaments en línia.',
      ],
      faq: [
        { q: 'Per què creix el resultat després de la Final?', a: 'Perquè en acabar la recaptació se sumen les subhastes en línia, els pagaments en línia i els ingressos d’esdeveniments paral·lels. Per això l’import definitiu s’anuncia passades unes setmanes.' },
        { q: 'Qui revisa els comptes de WOŚP?', a: 'La fundació té la condició d’organització d’utilitat pública, per la qual cosa presenta informes públics i les seves finances s’auditen i controlen. Les dades són al web de la fundació.' },
        { q: 'És la major acció d’aquest tipus a Polònia?', a: 'Sí: és la major recaptació benèfica anual basada en el voluntariat de Polònia, tant pel resultat com pel nombre de participants.' },
      ],
    },
    support: {
      sections: [
        {
          title: 'Què passa amb l’equipament després de la compra',
          paragraphs: [
            'Després de la compra, els aparells es lliuren als hospitals com a donació. L’hospital es compromet a usar-los per tractar pacients dins de la sanitat pública, gratuïtament. Els aparells es marquen amb el cor perquè se sàpiga d’on vénen.',
            'Així l’equipament no es queda «al paper»: treballa en plantes on els pacients realment el necessiten. Molts aparells serveixen més de deu anys.',
          ],
        },
        {
          title: 'Per què l’ajuda continua sent necessària',
          paragraphs: [
            'Primer: l’equipament envelleix. Un aparell que fa anys que treballa tard o d’hora cal substituir-lo, i comprar-ne un de nou és una gran despesa per a un hospital. Segon: la medicina avança de pressa i les noves tecnologies poden ser cares.',
            'Tercer: la societat envelleix, per la qual cosa creix el nombre de pacients que necessiten atenció geriàtrica. Quart: les desigualtats regionals: els petits hospitals comarcals tenen moltes menys possibilitats que les grans clíniques. Cinquè: les llistes d’espera per a especialistes i intervencions mostren que les necessitats continuen superant la capacitat.',
          ],
        },
        {
          title: 'Què significa a la pràctica',
          paragraphs: [
            'Imagina una planta de neonats en una ciutat petita. Falta una incubadora perquè la vella ja no funciona i una de nova costa una fortuna. Cal traslladar el nadó a un hospital a desenes de quilòmetres. Així és el dia a dia on falten fons.',
            'Hi ha centenars de llocs així a Polònia i és allà on l’equipament amb el cor canvia més coses. Per això la propera Final, la 35a, toquem pels nounats.',
          ],
        },
      ],
      compare: {
        title: 'L’escala de l’ajuda davant del conjunt del sistema',
        big: 'Pressupost anual del Fons Nacional de Salut: més de 200.000 M zł',
        small: 'Final rècord de WOŚP: 289 M zł',
        note: 'Una Final rècord és aproximadament una mil·lèsima de la despesa anual del sistema públic, molt menys de l’1 %. WOŚP cobreix buits en llocs concrets, però no substitueix el sistema.',
      },
      facts: [
        'WOŚP compra equipament per a hospitals públics: allà on s’atén gratuïtament.',
        'Els objectius de les Finals han inclòs cirurgia cardíaca infantil, oncologia, neonatologia, oftalmologia, laringologia, pneumologia i geriatria.',
        'A la 35a Final el lema és «Avui?! La salut del nounat és el més important!».',
      ],
      faq: [
        { q: 'WOŚP substitueix l’Estat?', a: 'No. WOŚP complementa el sistema públic de salut en àrees concretes, sobretot en la compra d’equipament modern. El tractament i l’organització de l’atenció continuen a càrrec de l’Estat.' },
        { q: 'Qui decideix on va l’equipament?', a: 'La fundació juntament amb consultors mèdics i centres sanitaris, segons la necessitat i el compliment de condicions (entre elles, tractament gratuït).' },
        { q: 'WOŚP també compra medicaments?', a: 'No, l’àmbit principal és la compra d’aparells mèdics. La fundació també du programes de prevenció i educació.' },
        { q: 'Quin serà l’objectiu de la propera Final?', a: 'A la 35a Final, el 31 de gener de 2027, toquem pels nounats: els fons aniran a equipament per a plantes neonatals, des de la sala de parts fins al transport de prematurs.' },
      ],
    },
    world: {
      sections: [
        {
          title: 'Com és la Final fora de Polònia',
          paragraphs: [
            'A l’estranger no hi ha un guió estàndard: cada quarter adapta l’acció a les seves possibilitats locals. En un lloc és un concert en un club polonès, en un altre un mercat en una escola polonesa, una recaptació en una parròquia, un sopar compartit o una cursa benèfica.',
            'El que tenen en comú és una cosa: persones que viuen lluny de Polònia es reuneixen per ajudar nens i gent gran al seu país. Per a molts és especialment important perquè és la seva manera de «tornar alguna cosa» al seu país i als seus éssers estimats.',
          ],
        },
        {
          title: 'Per què toca la diàspora',
          paragraphs: [
            'Les raons són molt personals. Algú té a Polònia els pares, germans o fills. Algú va estar ingressat en un hospital on hi havia equipament amb el cor. Algú vol que els seus fills, nascuts a l’estranger, coneguin les tradicions i valors polonesos, i la Final és una gran lliçó de solidaritat.',
            'A l’estranger WOŚP dona també una cosa que sovint falta: sentit de comunitat. En una gran ciutat on és fàcil ser anònim, una recaptació compartida crea un petit poble polonès.',
          ],
        },
        {
          title: 'La comunitat polonesa a Catalunya',
          paragraphs: [
            'A Barcelona i Catalunya viu una comunitat polonesa de diversos milers de persones: treballadors, estudiants, famílies, empresaris. Les escoles poloneses de dissabte, restaurants, empreses i associacions formen una xarxa en què és fàcil integrar-se, i el quarter de WOŚP és un dels seus elements més visibles.',
            'La nostra Final és també una oportunitat de mostrar als catalans i a altres veïns de la ciutat que els polonesos no som només treballadors i turistes, sinó també una comunitat capaç de mobilitzar-se.',
          ],
        },
      ],
      facts: [
        'Els quarters a l’estranger compten per al resultat comú de la Final: cada euro, dòlar o franc es converteix en zlotys.',
        'A la 33a Final WOŚP va tocar en 23 països, des d’Europa fins a Amèrica del Nord i Àsia.',
        'Per a molts participants d’un quarter a l’estranger, la Final és la seva primera ocasió de participar en un esdeveniment polonès fora de casa seva.',
      ],
      faq: [
        { q: 'Cal parlar polonès per ajudar?', a: 'No. Pot ser voluntari o donant qualsevol que vulgui ajudar. A Barcelona sovint acollim catalans, espanyols i persones d’altres països.' },
        { q: 'Com es crea un quarter a l’estranger?', a: 'N’hi ha prou d’inscriure’s a la fundació —a wosp.org.pl— i reunir un grup de persones. La fundació ajuda amb els tràmits, explica les normes de rendició de comptes i proporciona materials.' },
        { q: 'Els diners de l’estranger arriben a Polònia?', a: 'Sí, els fons van a la fundació i compten per al resultat comú. Així ajuden els hospitals de Polònia.' },
      ],
    },
    staffs: {
      sections: [
        {
          title: 'Com funciona un quarter per dins',
          paragraphs: [
            'Darrere de cada quarter hi ha un grup de persones amb rols definits: el cap del quarter, responsable del conjunt i del contacte amb la fundació, un tresorer (comptes), un coordinador de voluntaris, persones de logística, programa artístic, promoció i xarxes socials, a més del suport de socis locals.',
            'Tot funciona amb voluntariat, en temps lliure, sovint després de la feina. Per això els quarters, fins i tot petits, poden fer tant que des de fora costa de creure.',
          ],
        },
        {
          title: 'Com crear un quarter',
          paragraphs: [
            'N’hi ha prou d’inscriure’s a la fundació (formulari a wosp.org.pl), indicant el cap del quarter i la localitat. La fundació facilita informació, materials i suport organitzatiu. Després només cal reunir un equip, planificar esdeveniments i ajudar el dia de la Final.',
            'No cal experiència, només entusiasme. Molts quarters, també el de Barcelona, van començar amb unes poques persones que simplement volien «tocar amb l’Orquestra».',
          ],
        },
        {
          title: 'Un any del quarter a Barcelona',
          paragraphs: [
            'La temporada comença al desembre: reunim l’equip, busquem patrocinadors, fixem el programa i organitzem reunions i esdeveniments per a nens. Gener és el moment de la Final, seguit d’unes setmanes més de subhastes en línia i comptes.',
            'Després, normalment al febrer, el quarter es dissol, i cada any se’n forma un de nou. Així qualsevol pot unir-se durant una temporada i qui ho gaudeix torna.',
          ],
        },
      ],
      facts: [
        'El quarter WOŚP Barcelona no té diners propis: funciona gràcies a patrocinadors i voluntaris.',
        'Els nostres esdeveniments paral·lels inclouen festes de Sant Nicolau i de la Vigília de Sant Andreu per a nens.',
        'A la nostra Final actuen artistes de Polònia i els convidats poden tastar la cuina polonesa.',
      ],
      faq: [
        { q: 'Quants voluntaris necessita un quarter?', a: 'N’hi ha prou amb unes poques persones per començar. Els quarters més grans tenen centenars de voluntaris, però els petits poden funcionar amb un equip entusiasta d’una dotzena.' },
        { q: 'El quarter de Barcelona recull per a un objectiu propi?', a: 'No. Recollim per a l’objectiu anunciat per la fundació per a aquell any, com tots els quarters de Polònia i del món.' },
        { q: 'Com m’uneixo al quarter de Barcelona?', a: 'N’hi ha prou d’escriure pel formulari de contacte o per les nostres xarxes socials. Acceptem qualsevol ajuda, també puntual.' },
        { q: 'Puc ajudar si visc fora de Barcelona?', a: 'Sí. Pots donar en línia, participar en les subhastes d’Allegro o simplement difondre informació sobre la nostra Final. També pots aportar alguna cosa teva: recollim objectes per a sortejos i subhastes a Allegro. Si fas artesania (quadres, punts de llibre, tasses) o tens un talent especial, pots donar alguna cosa per a la nostra subhasta. També serveix un servei o una experiència: un dinar i una visita pel lloc on vius, una excursió conjunta a la muntanya, classes particulars o lectures de tarot. Farem tot el possible per promocionar bé la teva aportació, i cada zloty de les subhastes anirà a l’objectiu de la 35a Final de WOŚP. Escriu-nos pel formulari de contacte.' },
      ],
    },
  },
};

const extras: Record<AboutLocale, AboutExtraLocale> = { pl, en, es, ca };

export function getAboutExtra(locale: string): AboutExtraLocale {
  return extras[locale as AboutLocale] ?? extras.pl;
}
