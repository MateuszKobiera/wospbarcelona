import type { NewsImage, NewsSource } from './_shared';

const g = '/images/2027/grafiki/';

// Graphics must never be cropped, so every image is shown whole.
const im = (file: string, alt: string, caption: string, fit: 'contain' = 'contain'): NewsImage => ({ src: g + file + '.jpg', alt, caption, fit });

export const grafiki2027: NewsSource = {
    slug: 'nowa-szata-graficzna-35-finalu-wosp-2027-i-szukamy-sponsorow',
    date: '2026-12-27',
    coverImage: g + 'puszka-w-rekach.jpg',
    tags: ['35FinałWOŚP', 'Grafika2027', 'Sponsorzy', 'Firmy', 'WOŚPBarcelona'],
    sources: [
        { label: 'WOŚP – „Gramy w dzień i w nocy! Oto puszki 35. Finału WOŚP”', url: 'https://www.wosp.org.pl/aktualnosci/gramy-w-dzien-i-w-nocy-oto-puszki-35-finalu-wosp' },
        { label: 'TVN24 – Jerzy Owsiak o 35. Finale WOŚP, symbole na puszkach', url: 'https://tvn24.pl/polska/jerzy-owsiak-o-35-finale-wosp-wyjasnil-symbole-na-puszkach-st9362249' },
        { label: 'Dzień Dobry TVN – WOŚP odsłoniła logo i puszkę 35. Finału', url: 'https://dziendobry.tvn.pl/newsy/35-final-wosp-2027-jak-wyglada-nowa-puszka-st9359280' },
        { label: 'Polskie Radio 24 – WOŚP pokazała nową puszkę', url: 'https://polskieradio24.pl/polska/wosp-pokazala-puszke-na-35-final-owsiak-nowoczesna-i-bardzo-kolorowa' },
    ],
    content: {
        pl: {
            title: 'Słońce, księżyc i gwiazdy: co znaczy szata graficzna 35. Finału WOŚP? A my szukamy firm, które zagrają z nami',
            excerpt: 'Pokazujemy grafiki 35. Finału: logo, puszkę, plakat, aukcje, bieg i odliczanie. Wyjaśniamy, co według Fundacji symbolizują słońce i księżyc, i dopisujemy, co znaczą dla nas w Barcelonie. A przy okazji: wysyłamy wiadomości do wielu firm z prośbą o wsparcie Finału.',
            sections: [
                {
                    p: [
                        'Kto zajrzał w ostatnich dniach na naszą stronę, mógł zauważyć, że jest na niej wyraźnie **granatowo**. To nie przypadek: wprowadzamy oprawę graficzną **35. Finału WOŚP**, który zagramy w niedzielę **31 stycznia 2027 roku** jako sztab nr 6516. Zmieniły się kolory, logo i tło, a nad całością pracują w tych dniach nasi wolontariusze.',
                        'Poniżej pokazujemy materiały, które Fundacja WOŚP przygotowała dla sztabów w Polsce i na świecie, i próbujemy odpowiedzieć na pytanie, które dostajemy od kilku dni: **dlaczego słońce i księżyc i co one właściwie znaczą?**',
                    ],
                    image: im('logo-slonce-ksiezyc-platki', 'Logo 35. Finału WOŚP otoczone słońcem, księżycem, gwiazdami i płatkami śniegu', 'Logo sztabu 35. Finału: duże „35”, serce Orkiestry, słońce, księżyc, gwiazdy i płatki śniegu.'),
                },
                {
                    title: 'Co znaczą słońce i księżyc? Wyjaśnienie Fundacji',
                    p: [
                        'Nową szatę graficzną i puszkę 35. Finału Fundacja zaprezentowała **26 listopada 2026 roku** w zakładzie w Ostrołęce, w którym powstają puszki. Wyprodukowano ich około **230 tysięcy**. Według komunikatów Fundacji i relacji mediów (m.in. TVN, TVN24, Polskie Radio) motyw słońca i księżyca nawiązuje do hasła **„Gramy w dzień i w nocy”**.',
                        'Jerzy Owsiak tłumaczył, że sprzęt kupowany z pieniędzy Finału pracuje bez przerwy, 24 godziny na dobę, i musi być zawsze gotowy do pracy. Lekarze i pielęgniarki czuwają nad najmłodszymi pacjentami także w dzień i w nocy. Polskie Radio dodaje jeszcze jeden wymiar: Orkiestra gra na całym świecie, niezależnie od strefy czasowej.',
                        'Hasło tegorocznego Finału brzmi **„Dzisiaj?! Zdrowie noworodka najważniejsze!”**, bo zbiórka dotyczy neonatologii: sprzętu dla oddziałów, na których walczy się o najmniejszych pacjentów.',
                    ],
                    image: im('puszka-w-rekach', 'Puszka 35. Finału WOŚP ze słońcem, księżycem i napisem „Dzisiaj?! Zdrowie noworodka najważniejsze!”', 'Puszka 35. Finału. Księżyc na górze, słońce na dole, a pośrodku „35” z sercem Orkiestry.'),
                },
                {
                    title: 'Co to znaczy dla nas, w Barcelonie?',
                    p: [
                        'Poza oficjalnym wyjaśnieniem każdy z nas widzi w tych grafikach coś swojego. Poniżej nasze, **własne** odczytania, a nie oficjalne objaśnienia Fundacji.',
                    ],
                    ul: [
                        '**Słońce i księżyc to dwie strefy czasowe.** Barcelona gra godzinę później niż Warszawa, a inne sztaby w Ameryce czy Azji grają o zupełnie innej porze. Słońce i księżyc obok siebie przypominają, że Finał nigdy się nie kończy, bo gdzieś zawsze trwa.',
                        '**To także nasze wolontariackie dni i noce.** Przed Finałem sztab pracuje po godzinach, wieczorami i w weekendy, po pracy i po zajęciach na uczelni. Słońce w dzień, księżyc w nocy i serce pośrodku to dobry obraz tego, jak to wygląda od środka.',
                        '**Twarze na słońcu i księżycu.** Oba mają ludzkie rysy i patrzą w tę samą stronę. Dla nas to symbol czuwania: ktoś zawsze jest przy dziecku, które potrzebuje pomocy, i ktoś zawsze jest przy puszce na ulicy.',
                        '**Płatki śniegu to nasz styczeń.** Finał gramy zimą, a w Barcelonie zimę poznaje się raczej po szalikach niż po śniegu. Płatki w tle przypominają jednak o domu i o tym, że wielu z nas wyjechało z Polski za pracą lub studiami.',
                        '**Granat i błękit.** Ciemne tło sprawia, że żółć słońca i czerwień serca świecą najmocniej. Dla nas to kolor wieczoru po Finale, kiedy liczymy puszki i wiemy, że się udało.',
                    ],
                    image: im('serce-slonce-ksiezyc', 'Serce wypełnione słońcem i księżycem z logo 35. Finału', 'Serce ze słońcem i księżycem, z którego korzystają sztaby, także zagraniczne.'),
                },
                {
                    title: 'Logo, plakat i kolory',
                    p: [
                        'Logo sztabu tworzą duże „35” w czarno-białej ramce, napis „Finał Sztab”, rok 2027 w jasnoniebieskim kolorze i czerwone serce z napisem „wielka orkiestra świątecznej pomocy”. Występuje w wersji białej, czarnej, w barwnej rozlewce i w wersji tęczowej z podpisem „A My gramy w dzień i w nocy!”. Przygotowaliśmy je także w wersji polskiej i angielskiej, żeby było czytelne również dla osób, które nie mówią po polsku.',
                    ],
                    image: im('logo-teczowe-gramy-dzien-i-noc', 'Tęczowe logo 35. Finału z napisem „A My gramy w dzień i w nocy!”', 'Tęczowa wersja logo z hasłem „A My gramy w dzień i w nocy!”.'),
                },
                {
                    p: [
                        'Na głównym plakacie słońce i księżyc patrzą na siebie nad wielkim sercem, a pod spodem widać hasło finału i logotypy partnerów. Plakat jest przygotowany w taki sposób, żeby sztaby mogły do niego dopisać swoje dane i miejsce Finału.',
                    ],
                    image: im('plakat-35-final', 'Plakat 35. Finału WOŚP ze słońcem, księżycem i sercem', 'Główny plakat 35. Finału WOŚP.', 'contain'),
                },
                {
                    title: 'Wzory, elementy i angielskie hasła',
                    p: [
                        'Fundacja przygotowała też cały zestaw elementów do składania własnych materiałów: słońca i księżyce w kolorze i w konturze, płatki śniegu, wzory do tła i serca w kilku wariantach. Dla zagranicznych sztabów powstała angielska wersja z napisem „the great orchestra of christmas charity” i „collection centre”.',
                    ],
                    image: im('elementy-slonce-ksiezyc-platki', 'Słońce, księżyc, gwiazdy i płatki śniegu jako osobne elementy graficzne', 'Elementy graficzne 35. Finału: słońce, księżyc, gwiazdy i płatki śniegu.'),
                },
                {
                    p: [
                        'W angielskiej wersji pojawiają się hasła, które bardzo lubimy: „We keep doing our part” (robimy swoje), „Because we love to play” (bo lubimy grać), „We play night and day” (gramy w dzień i w nocy), „Love, friendship, music” (miłość, przyjaźń, muzyka) i „Today?! Newborn health comes first!” (Dzisiaj?! Zdrowie noworodka najważniejsze!). Całość ułożono w czarno-biały plakat do kolorowania, pełen pokrzykiwań w stylu „Free hugs”, „Rock’n’roll” i „Let’s play!”. Wygląda trochę jak zeszyt z notatkami wolontariusza po długim dniu.',
                    ],
                    image: im('kolorowanka-zbior', 'Czarno-biały plakat z hasłami „Free hugs”, „We keep doing our part” i grafiką księżyca i słońca', 'Czarno-biały plakat z hasłami, który można też pokolorować.'),
                },
                {
                    title: 'Kolorowanki do pobrania',
                    p: ['Czarno-białe plakaty i kolorowankę ze słońcem i księżycem możesz pobrać, wydrukować i pokolorować z dziećmi. Mamy je w kilku wersjach, także po angielsku.'],
                    cta: { label: 'Wszystkie kolorowanki do pobrania', href: '/news/kolorowanki-35-final-wosp-do-pobrania-i-wydrukowania' },
                },
                {
                    p: [
                        'Nasz ulubiony kafelek to słońce na ciepłym tle i księżyc na chłodnym, które razem tworzą parę. Pasują do siebie, jakby jedno nie istniało bez drugiego. Podobnie jest z wolontariuszami i darczyńcami: bez jednych i drugich nie byłoby Finału.',
                    ],
                    image: im('slonce-kafel', 'Słońce w kolorowej ramce z logo 35. Finału', 'Słońce z logo 35. Finału.'),
                },
                {
                    image: im('ksiezyc-kafel', 'Księżyc w kolorowej ramce z logo 35. Finału', 'Księżyc z logo 35. Finału.'),
                },
                {
                    title: 'Grafiki na bieg, aukcje, mapę i odliczanie',
                    p: [
                        'Ta sama oprawa wraca w każdym materiale Finału. **21. Bieg „Policz się z cukrzycą”** odbędzie się 17 stycznia 2027 roku, dwa tygodnie przed Finałem, i jest w tym roku utrzymany w barwach niebiesko-pomarańczowych, z logo biegu otoczonym płatkami śniegu. W Barcelonie biegamy razem z WOŚP od 2021 roku, a hasło biegu, „Biegamy w Polsce i na świecie”, pasuje do nas wyjątkowo.',
                    ],
                    image: im('bieg-koszulka', 'Pomarańczowa koszulka biegowa 21. Biegu Policz się z cukrzycą z grafiką 35. Finału', 'Koszulka biegowa z hasłem „Bieg dobrze robi”.', 'contain'),
                },
                {
                    p: [
                        'Medal biegu ma kształt kompasu i słońca z księżycem. Nie wymyślamy tu nic dodatkowego: to po prostu bardzo ładny pomysł, żeby po przebiegnięciu trasy mieć na szyi drobną pamiątkę z Finału.',
                    ],
                    image: im('bieg-medal', 'Medal 21. Biegu Policz się z cukrzycą ze słońcem i księżycem', 'Medal 21. Biegu.'),
                },
                {
                    p: [
                        'Dla fanów licytacji: w tym samym stylu powstały grafiki do **aukcji charytatywnych na Allegro**, na których sprzedaje się przedmioty na cel 35. Finału. My również zbieramy przedmioty i usługi na nasze licytacje w Barcelonie.',
                    ],
                    image: im('aukcje-allegro-trwaja', 'Grafika „Aukcje charytatywne Allegro na cel 35. Finału WOŚP trwają”', 'Grafika do aukcji Allegro na cel 35. Finału.'),
                },
                {
                    p: [
                        'Najbardziej lubimy mapę świata. Według Fundacji Orkiestra zagra w **24 krajach i na dwóch biegunach**, a na liście jest także Hiszpania, czyli my. Zobaczcie, w jak ogromnym gronie gramy.',
                    ],
                    image: im('mapa-swiata', 'Mapa świata z listą krajów, w których zagra WOŚP, w tym Hiszpania', 'Mapa „Gdzie gra WOŚP”: 24 kraje i dwa bieguny.'),
                },
                {
                    p: [
                        'Wreszcie odliczanie i rejestracja wolontariuszy: w ostatnich tygodniach Fundacja publikowała grafiki z liczbą dni do Finału, a na nas czekają jeszcze zapisy do sztabu. Jeśli chcesz zagrać z nami, wystarczy napisać.',
                    ],
                    image: im('odliczanie-30-dni', 'Grafika odliczania „Finał WOŚP zagra za 30 dni”', 'Odliczanie do 35. Finału: „Zagra za 30 dni”.'),
                },
                {
                    title: 'Wysyłamy wiadomości do wielu firm',
                    highlight: { value: 'Szukamy firm', label: 'które zagrają z nami 31 stycznia 2027 roku' },
                    p: [
                        'Finał w Barcelonie nie dzieje się sam. Trzeba wynająć i przygotować miejsce, wydrukować materiały, zorganizować stoiska i scenę, nagłośnienie, jedzenie i nagrody na licytacje. Dlatego w tych dniach **wysyłamy wiadomości do wielu firm** w Barcelonie i w całej Katalonii: polskich, hiszpańskich i międzynarodowych.',
                        'Jeżeli taka wiadomość do Ciebie jeszcze nie dotarła, a prowadzisz firmę albo masz wpływ na decyzje w swojej firmie, **napisz do nas sam**. Interesuje nas każda forma pomocy:',
                    ],
                    ul: [
                        '**wsparcie finansowe** na organizację Finału w Barcelonie,',
                        '**wsparcie rzeczowe**: jedzenie i napoje na stoiska, materiały, sprzęt, transport,',
                        '**przedmioty, vouchery i usługi na licytacje**, które co roku cieszą się ogromnym zainteresowaniem.',
                    ],
                },
                {
                    title: 'Co dostaje firma, która nas wesprze?',
                    p: [
                        'Przede wszystkim satysfakcję z tego, że jej nazwa jest związana z największą polską akcją charytatywną i z celem, który trudno przecenić. Po Finale zadbamy też o **promocję firmy**: wpis na liście sponsorów 35. Finału na naszej stronie, wzmianki w mediach społecznościowych i, jeśli firma ma ciekawą historię, osobny artykuł. Takie teksty o sponsorach należą do najchętniej czytanych na naszej stronie. Szczegóły ustalamy indywidualnie, bo każda firma pomaga inaczej.',
                        'Wystarczy krótka wiadomość na **sztab@wospbarcelona.org** albo przez formularz kontaktowy. Do Finału zostało niewiele ponad miesiąc, więc im wcześniej się odezwiesz, tym więcej uda nam się razem przygotować.',
                    ],
                    cta: { label: 'Skontaktuj się z nami', href: '/contact' },
                },
                {
                    p: [
                        'Jeżeli chcesz zobaczyć, kto już gra z nami, zajrzyj na listę sponsorów i partnerów.',
                    ],
                    cta: { label: 'Sponsorzy i współorganizatorzy 35. Finału', href: '/sponsors/35-final' },
                },
            ],
        },
        en: {
            title: 'Sun, moon and stars: what does the visual identity of the 35th WOŚP Finale mean? And we are looking for businesses to play with us',
            excerpt: 'We show the graphics of the 35th Finale: logo, collection tin, poster, auctions, run and countdown. We explain what the Foundation says the sun and moon symbolise, and add what they mean to us in Barcelona. And while we are at it: we are sending messages to many businesses asking them to support the Finale.',
            sections: [
                {
                    p: [
                        'Anyone who has visited our website in the last few days may have noticed that it is distinctly **navy blue**. That is no accident: we are introducing the visual identity of the **35th WOŚP Finale**, which we will play on Sunday **31 January 2027** as staff no. 6516. The colours, logo and background have changed, and our volunteers are working on all of it right now.',
                        'Below we show the materials that the WOŚP Foundation prepared for staffs in Poland and around the world, and we try to answer the question we have been getting for days: **why the sun and the moon, and what do they actually mean?**',
                    ],
                    image: im('logo-slonce-ksiezyc-platki', 'Logo of the 35th WOŚP Finale surrounded by sun, moon, stars and snowflakes', 'The staff logo of the 35th Finale: a big “35”, the Orchestra\'s heart, sun, moon, stars and snowflakes.'),
                },
                {
                    title: 'What do the sun and moon mean? The Foundation\'s explanation',
                    p: [
                        'The Foundation presented the new visual identity and collection tin of the 35th Finale on **26 November 2026** at the plant in Ostrołęka where the tins are made. Around **230,000** were produced. According to the Foundation\'s statements and media reports (including TVN, TVN24 and Polskie Radio), the sun-and-moon motif refers to the slogan **“We play day and night”**.',
                        'Jerzy Owsiak explained that the equipment bought with the Finale\'s money works non-stop, 24 hours a day, and must always be ready. Doctors and nurses watch over the youngest patients day and night too. Polskie Radio adds one more dimension: the Orchestra plays all over the world, regardless of time zone.',
                        'The slogan of this year\'s Finale is **“Today?! Newborn health comes first!”**, because the collection is for neonatology: equipment for wards where the smallest patients are fought for.',
                    ],
                    image: im('puszka-w-rekach', 'Collection tin of the 35th Finale with sun, moon and the slogan “Dzisiaj?! Zdrowie noworodka najważniejsze!”', 'The tin of the 35th Finale. The moon at the top, the sun below, and “35” with the Orchestra\'s heart in the middle.'),
                },
                {
                    title: 'What does it mean for us in Barcelona?',
                    p: [
                        'Beyond the official explanation, each of us sees something of our own in these graphics. Below are our **own** readings, not official explanations from the Foundation.',
                    ],
                    ul: [
                        '**Sun and moon are two time zones.** Barcelona is an hour behind Warsaw, and other staffs in the Americas or Asia play at completely different times. Sun and moon side by side remind us that the Finale never ends, because somewhere it is always going on.',
                        '**They are also our volunteer days and nights.** Before the Finale the staff works after hours, in the evenings and at weekends, after work and after classes. Sun by day, moon by night and a heart in the middle is a good picture of how it looks from the inside.',
                        '**The faces on the sun and moon.** Both have human features and look in the same direction. For us this is a symbol of watching over: someone is always with a child who needs help, and someone is always with a collection tin on the street.',
                        '**Snowflakes are our January.** We play the Finale in winter, and in Barcelona you recognise winter by scarves rather than snow. The snowflakes in the background still remind us of home and of the fact that many of us left Poland for work or study.',
                        '**Navy and blue.** The dark background makes the yellow of the sun and the red of the heart shine the most. For us it is the colour of the evening after the Finale, when we count the tins and know we made it.',
                    ],
                    image: im('serce-slonce-ksiezyc', 'Heart filled with sun and moon with the logo of the 35th Finale', 'The heart with sun and moon used by staffs, including those abroad.'),
                },
                {
                    title: 'Logo, poster and colours',
                    p: [
                        'The staff logo consists of a big “35” in a black-and-white frame, the words “Finał Sztab”, the year 2027 in light blue and a red heart reading “wielka orkiestra świątecznej pomocy”. It comes in white, black, a colourful splash and a rainbow version captioned “A My gramy w dzień i w nocy!” (“And we play day and night!”). We have prepared Polish and English versions so that it is clear for people who do not speak Polish too.',
                    ],
                    image: im('logo-teczowe-gramy-dzien-i-noc', 'Rainbow logo of the 35th Finale with the caption “A My gramy w dzień i w nocy!”', 'The rainbow version of the logo with the slogan “A My gramy w dzień i w nocy!”.'),
                },
                {
                    p: [
                        'On the main poster the sun and moon look at each other over a big heart, and below you can see the slogan of the Finale and the logos of partners. The poster is prepared so that staffs can add their own details and the location of the Finale.',
                    ],
                    image: im('plakat-35-final', 'Poster of the 35th WOŚP Finale with sun, moon and heart', 'The main poster of the 35th WOŚP Finale.', 'contain'),
                },
                {
                    title: 'Patterns, elements and English slogans',
                    p: [
                        'The Foundation also prepared a whole set of elements for putting together your own materials: suns and moons in colour and in outline, snowflakes, background patterns and hearts in several variants. For staffs abroad there is an English version reading “the great orchestra of christmas charity” and “collection centre”.',
                    ],
                    image: im('elementy-slonce-ksiezyc-platki', 'Sun, moon, stars and snowflakes as separate graphic elements', 'Graphic elements of the 35th Finale: sun, moon, stars and snowflakes.'),
                },
                {
                    p: [
                        'The English version has slogans we really like: “We keep doing our part”, “Because we love to play”, “We play night and day”, “Love, friendship, music” and “Today?! Newborn health comes first!”. Everything is arranged into a black-and-white poster you can also colour in, full of shout-outs like “Free hugs”, “Rock\'n\'roll” and “Let\'s play!”. It looks a bit like a volunteer\'s notebook after a long day.',
                    ],
                    image: im('kolorowanka-zbior', 'Black-and-white poster with slogans such as “Free hugs” and “We keep doing our part” and a moon and sun graphic', 'The black-and-white poster of slogans, which can also be coloured in.'),
                },
                {
                    title: 'Colouring pages to download',
                    p: ['You can download the black-and-white posters and the sun-and-moon colouring page, print them and colour them in with the kids. We have them in several versions, including English.'],
                    cta: { label: 'All colouring pages to download', href: '/news/kolorowanki-35-final-wosp-do-pobrania-i-wydrukowania' },
                },
                {
                    p: [
                        'Our favourite tiles are the sun on a warm background and the moon on a cool one, which together form a pair. They fit each other as if one could not exist without the other. It is the same with volunteers and donors: without either there would be no Finale.',
                    ],
                    image: im('slonce-kafel', 'Sun in a colourful frame with the logo of the 35th Finale', 'The sun with the logo of the 35th Finale.'),
                },
                {
                    image: im('ksiezyc-kafel', 'Moon in a colourful frame with the logo of the 35th Finale', 'The moon with the logo of the 35th Finale.'),
                },
                {
                    title: 'Graphics for the run, auctions, map and countdown',
                    p: [
                        'The same look returns in every Finale material. The **21st “Count yourself in with diabetes” Run** takes place on 17 January 2027, two weeks before the Finale, and this year it is in blue and orange, with the run\'s logo surrounded by snowflakes. We have been running with WOŚP in Barcelona since 2021, and the run\'s slogan, “We run in Poland and around the world”, suits us especially well.',
                    ],
                    image: im('bieg-koszulka', 'Orange running shirt of the 21st Run with the 35th Finale graphics', 'The running shirt reading “Bieg dobrze robi” (“Running does you good”).', 'contain'),
                },
                {
                    p: [
                        'The run\'s medal is shaped like a compass and a sun with a moon. We are not adding anything here: it is simply a very nice idea to have a small souvenir of the Finale around your neck after the route.',
                    ],
                    image: im('bieg-medal', 'Medal of the 21st Run with sun and moon', 'The medal of the 21st Run.'),
                },
                {
                    p: [
                        'For auction fans: graphics for the **charity auctions on Allegro**, where items are sold for the goal of the 35th Finale, were made in the same style. We are also collecting items and services for our own auctions in Barcelona.',
                    ],
                    image: im('aukcje-allegro-en', 'Graphic “The Allegro charity auctions for the 35th Grand Finale are now open”', 'Graphic for the Allegro auctions for the 35th Finale.'),
                },
                {
                    p: [
                        'Our favourite is the world map. According to the Foundation the Orchestra will play in **24 countries and at both poles**, and Spain, which means us, is on the list. See how big a group we play in.',
                    ],
                    image: im('mapa-swiata', 'World map with the list of countries where WOŚP will play, including Spain', 'The “Where WOŚP plays” map: 24 countries and two poles.'),
                },
                {
                    p: [
                        'Finally the countdown and volunteer registration: in recent weeks the Foundation has published graphics with the number of days to the Finale, and sign-ups to our staff are still open. If you want to play with us, just write.',
                    ],
                    image: im('odliczanie-30-dni', 'Countdown graphic “WOŚP Finale plays in 30 days”', 'Countdown to the 35th Finale: “Plays in 30 days”.'),
                },
                {
                    title: 'We are sending messages to many businesses',
                    highlight: { value: 'Businesses wanted', label: 'to play with us on 31 January 2027' },
                    p: [
                        'The Finale in Barcelona does not happen by itself. We need to rent and prepare a venue, print materials, organise stands and a stage, sound, food and prizes for the auctions. That is why we are **sending messages to many businesses** in Barcelona and across Catalonia these days: Polish, Spanish and international ones.',
                        'If no such message has reached you yet and you run a business or have a say in your company\'s decisions, **write to us yourself**. We are interested in every form of help:',
                    ],
                    ul: [
                        '**financial support** for organising the Finale in Barcelona,',
                        '**support in kind**: food and drink for the stands, materials, equipment, transport,',
                        '**items, vouchers and services for the auctions**, which attract huge interest every year.',
                    ],
                },
                {
                    title: 'What does a business that supports us get?',
                    p: [
                        'First of all, the satisfaction of having its name linked to the biggest Polish charity campaign and to a goal that is hard to overstate. After the Finale we will also take care of **promoting the business**: a place on the list of sponsors of the 35th Finale on our website, mentions on social media and, if the business has an interesting story, an article of its own. Such articles about sponsors are among the most read on our site. We agree the details individually, because every business helps differently.',
                        'A short message to **sztab@wospbarcelona.org** or through the contact form is enough. There is little more than a month until the Finale, so the sooner you get in touch, the more we can prepare together.',
                    ],
                    cta: { label: 'Get in touch', href: '/contact' },
                },
                {
                    p: ['If you want to see who is already playing with us, have a look at the list of sponsors and partners.'],
                    cta: { label: 'Sponsors and co-organisers of the 35th Finale', href: '/sponsors/35-final' },
                },
            ],
        },
        es: {
            title: 'Sol, luna y estrellas: ¿qué significa la imagen del 35.º Final de WOŚP? Y buscamos empresas que toquen con nosotros',
            excerpt: 'Te enseñamos los gráficos del 35.º Final: logo, hucha, cartel, subastas, carrera y cuenta atrás. Explicamos qué simbolizan el sol y la luna según la Fundación y añadimos qué significan para nosotros en Barcelona. Y de paso: enviamos mensajes a muchas empresas para pedirles apoyo al Final.',
            sections: [
                {
                    p: [
                        'Quien haya entrado en nuestra web estos días habrá notado que ahora es claramente de color **azul marino**. No es casualidad: estamos introduciendo la imagen gráfica del **35.º Final de WOŚP**, que tocaremos el domingo **31 de enero de 2027** como equipo n.º 6516. Han cambiado los colores, el logo y el fondo, y nuestros voluntarios están trabajando en todo ello ahora mismo.',
                        'Abajo mostramos los materiales que la Fundación WOŚP ha preparado para los equipos de Polonia y del mundo, e intentamos responder a la pregunta que recibimos desde hace días: **¿por qué el sol y la luna y qué significan en realidad?**',
                    ],
                    image: im('logo-slonce-ksiezyc-platki', 'Logo del 35.º Final de WOŚP rodeado de sol, luna, estrellas y copos de nieve', 'El logo del equipo del 35.º Final: un gran «35», el corazón de la Orquesta, sol, luna, estrellas y copos de nieve.'),
                },
                {
                    title: '¿Qué significan el sol y la luna? La explicación de la Fundación',
                    p: [
                        'La Fundación presentó la nueva imagen y la hucha del 35.º Final el **26 de noviembre de 2026** en la fábrica de Ostrołęka donde se fabrican. Se produjeron unas **230 000**. Según los comunicados de la Fundación y las informaciones de los medios (entre ellos TVN, TVN24 y Polskie Radio), el motivo del sol y la luna alude al lema **«Tocamos de día y de noche»**.',
                        'Jerzy Owsiak explicó que el equipamiento que se compra con el dinero del Final funciona sin parar, 24 horas al día, y debe estar siempre listo. Médicos y enfermeras velan por los pacientes más pequeños también de día y de noche. Polskie Radio añade otra dimensión: la Orquesta toca en todo el mundo, sin importar la zona horaria.',
                        'El lema del Final de este año es **«¡¿Hoy?! ¡La salud del recién nacido es lo más importante!»**, porque la colecta es para neonatología: equipos para servicios donde se lucha por los pacientes más pequeños.',
                    ],
                    image: im('puszka-w-rekach', 'Hucha del 35.º Final con sol, luna y el lema «Dzisiaj?! Zdrowie noworodka najważniejsze!»', 'La hucha del 35.º Final. La luna arriba, el sol abajo y en medio el «35» con el corazón de la Orquesta.'),
                },
                {
                    title: '¿Qué significa para nosotros, en Barcelona?',
                    p: [
                        'Además de la explicación oficial, cada uno de nosotros ve algo propio en estos gráficos. Abajo van nuestras lecturas **propias**, no explicaciones oficiales de la Fundación.',
                    ],
                    ul: [
                        '**Sol y luna son dos zonas horarias.** Barcelona va una hora por detrás de Varsovia y otros equipos en América o Asia tocan a horas totalmente distintas. El sol y la luna juntos nos recuerdan que el Final nunca termina, porque en algún lugar siempre está sucediendo.',
                        '**También son nuestros días y noches de voluntarios.** Antes del Final el equipo trabaja fuera de horas, por las tardes y los fines de semana, después del trabajo y de las clases. Sol de día, luna de noche y un corazón en medio es una buena imagen de cómo se vive desde dentro.',
                        '**Las caras del sol y la luna.** Ambos tienen rasgos humanos y miran en la misma dirección. Para nosotros es un símbolo de vigilia: siempre hay alguien junto al niño que necesita ayuda y alguien junto a la hucha en la calle.',
                        '**Los copos de nieve son nuestro enero.** Tocamos el Final en invierno y en Barcelona el invierno se reconoce más por las bufandas que por la nieve. Aun así, los copos del fondo nos recuerdan a casa y que muchos salimos de Polonia por trabajo o estudios.',
                        '**Azul marino y azul.** El fondo oscuro hace brillar más el amarillo del sol y el rojo del corazón. Para nosotros es el color de la noche después del Final, cuando contamos las huchas y sabemos que lo hemos logrado.',
                    ],
                    image: im('serce-slonce-ksiezyc', 'Corazón lleno de sol y luna con el logo del 35.º Final', 'El corazón con sol y luna que usan los equipos, también los del extranjero.'),
                },
                {
                    title: 'Logo, cartel y colores',
                    p: [
                        'El logo del equipo se compone de un gran «35» con marco blanco y negro, las palabras «Finał Sztab», el año 2027 en azul claro y un corazón rojo con el texto «wielka orkiestra świątecznej pomocy». Existe en blanco, en negro, en versión multicolor y en una versión arcoíris con la frase «A My gramy w dzień i w nocy!» («¡Y nosotros tocamos de día y de noche!»). Lo hemos preparado en versión polaca e inglesa para que también lo entienda quien no habla polaco.',
                    ],
                    image: im('logo-teczowe-gramy-dzien-i-noc', 'Logo arcoíris del 35.º Final con la frase «A My gramy w dzień i w nocy!»', 'La versión arcoíris del logo con el lema «A My gramy w dzień i w nocy!».'),
                },
                {
                    p: [
                        'En el cartel principal el sol y la luna se miran sobre un gran corazón, y debajo se ve el lema del Final y los logos de los colaboradores. El cartel está preparado para que los equipos puedan añadir sus datos y el lugar del Final.',
                    ],
                    image: im('plakat-35-final', 'Cartel del 35.º Final de WOŚP con sol, luna y corazón', 'El cartel principal del 35.º Final de WOŚP.', 'contain'),
                },
                {
                    title: 'Patrones, elementos y lemas en inglés',
                    p: [
                        'La Fundación preparó también un conjunto de elementos para montar materiales propios: soles y lunas en color y en contorno, copos de nieve, patrones de fondo y corazones en varias variantes. Para los equipos del extranjero hay una versión en inglés con «the great orchestra of christmas charity» y «collection centre».',
                    ],
                    image: im('elementy-slonce-ksiezyc-platki', 'Sol, luna, estrellas y copos de nieve como elementos gráficos sueltos', 'Elementos gráficos del 35.º Final: sol, luna, estrellas y copos de nieve.'),
                },
                {
                    p: [
                        'La versión en inglés trae lemas que nos gustan mucho: «We keep doing our part» (hacemos nuestra parte), «Because we love to play» (porque nos encanta tocar), «We play night and day» (tocamos de noche y de día), «Love, friendship, music» (amor, amistad, música) y «Today?! Newborn health comes first!». Todo ello forma un cartel en blanco y negro para colorear, lleno de exclamaciones como «Free hugs», «Rock\'n\'roll» y «Let\'s play!». Parece un poco el cuaderno de un voluntario después de un día largo.',
                    ],
                    image: im('kolorowanka-zbior', 'Cartel en blanco y negro con lemas como «Free hugs» y «We keep doing our part» y un gráfico de luna y sol', 'El cartel en blanco y negro con lemas, que también se puede colorear.'),
                },
                {
                    title: 'Dibujos para colorear para descargar',
                    p: ['Puedes descargar los carteles en blanco y negro y el dibujo del sol y la luna, imprimirlos y colorearlos con los niños. Los tenemos en varias versiones, también en inglés.'],
                    cta: { label: 'Todos los dibujos para colorear', href: '/news/kolorowanki-35-final-wosp-do-pobrania-i-wydrukowania' },
                },
                {
                    p: [
                        'Nuestras piezas favoritas son el sol sobre fondo cálido y la luna sobre fondo frío, que juntos forman una pareja. Encajan como si uno no pudiera existir sin el otro. Igual pasa con voluntarios y donantes: sin unos ni otros no habría Final.',
                    ],
                    image: im('slonce-kafel', 'Sol en un marco de colores con el logo del 35.º Final', 'El sol con el logo del 35.º Final.'),
                },
                {
                    image: im('ksiezyc-kafel', 'Luna en un marco de colores con el logo del 35.º Final', 'La luna con el logo del 35.º Final.'),
                },
                {
                    title: 'Gráficos de la carrera, las subastas, el mapa y la cuenta atrás',
                    p: [
                        'La misma imagen vuelve en todos los materiales del Final. La **21.ª carrera «Cuéntate con la diabetes»** se celebra el 17 de enero de 2027, dos semanas antes del Final, y este año va en azul y naranja, con el logo de la carrera rodeado de copos de nieve. Corremos con WOŚP en Barcelona desde 2021 y el lema de la carrera, «Corremos en Polonia y en el mundo», nos encaja especialmente.',
                    ],
                    image: im('bieg-koszulka', 'Camiseta naranja de la 21.ª carrera con los gráficos del 35.º Final', 'La camiseta de la carrera con el lema «Bieg dobrze robi» («Correr sienta bien»).', 'contain'),
                },
                {
                    p: [
                        'La medalla de la carrera tiene forma de brújula y de sol con luna. No añadimos nada aquí: es simplemente una idea muy bonita llevar un pequeño recuerdo del Final colgado del cuello tras el recorrido.',
                    ],
                    image: im('bieg-medal', 'Medalla de la 21.ª carrera con sol y luna', 'La medalla de la 21.ª carrera.'),
                },
                {
                    p: [
                        'Para los aficionados a las subastas: con el mismo estilo se hicieron los gráficos de las **subastas benéficas en Allegro**, donde se venden objetos para el objetivo del 35.º Final. Nosotros también reunimos objetos y servicios para nuestras propias subastas en Barcelona.',
                    ],
                    image: im('aukcje-allegro-en', 'Gráfico «Las subastas benéficas de Allegro para el 35.º Final ya están abiertas»', 'Gráfico de las subastas de Allegro para el 35.º Final.'),
                },
                {
                    p: [
                        'Nuestro favorito es el mapa del mundo. Según la Fundación la Orquesta tocará en **24 países y en los dos polos**, y España, es decir, nosotros, está en la lista. Mira qué grupo tan grande formamos.',
                    ],
                    image: im('mapa-swiata', 'Mapa del mundo con la lista de países donde tocará WOŚP, incluida España', 'El mapa «Dónde toca WOŚP»: 24 países y dos polos.'),
                },
                {
                    p: [
                        'Por último, la cuenta atrás y el registro de voluntarios: estas semanas la Fundación publica gráficos con los días que faltan para el Final y las inscripciones en nuestro equipo siguen abiertas. Si quieres tocar con nosotros, solo tienes que escribir.',
                    ],
                    image: im('odliczanie-30-dni', 'Gráfico de cuenta atrás «El Final de WOŚP toca en 30 días»', 'Cuenta atrás para el 35.º Final: «Toca en 30 días».'),
                },
                {
                    title: 'Estamos enviando mensajes a muchas empresas',
                    highlight: { value: 'Buscamos empresas', label: 'que toquen con nosotros el 31 de enero de 2027' },
                    p: [
                        'El Final de Barcelona no se organiza solo. Hay que alquilar y preparar un local, imprimir materiales, montar puestos y escenario, sonido, comida y premios para las subastas. Por eso estos días **enviamos mensajes a muchas empresas** de Barcelona y de toda Cataluña: polacas, españolas e internacionales.',
                        'Si todavía no te ha llegado ninguno y diriges una empresa o tienes voz en las decisiones de la tuya, **escríbenos tú mismo**. Nos interesa cualquier forma de ayuda:',
                    ],
                    ul: [
                        '**apoyo económico** para organizar el Final en Barcelona,',
                        '**apoyo en especie**: comida y bebida para los puestos, materiales, equipos, transporte,',
                        '**objetos, vales y servicios para las subastas**, que cada año despiertan muchísimo interés.',
                    ],
                },
                {
                    title: '¿Qué recibe una empresa que nos apoya?',
                    p: [
                        'Ante todo, la satisfacción de que su nombre esté ligado a la mayor campaña benéfica de Polonia y a un objetivo difícil de exagerar. Después del Final nos ocuparemos también de la **promoción de la empresa**: un lugar en la lista de patrocinadores del 35.º Final en nuestra web, menciones en redes sociales y, si la empresa tiene una historia interesante, un artículo propio. Estos artículos sobre patrocinadores están entre los más leídos de nuestra web. Los detalles los acordamos de forma individual, porque cada empresa ayuda de manera distinta.',
                        'Basta un mensaje breve a **sztab@wospbarcelona.org** o a través del formulario de contacto. Falta poco más de un mes para el Final, así que cuanto antes te pongas en contacto, más podremos preparar juntos.',
                    ],
                    cta: { label: 'Ponte en contacto', href: '/contact' },
                },
                {
                    p: ['Si quieres ver quién toca ya con nosotros, echa un vistazo a la lista de patrocinadores y colaboradores.'],
                    cta: { label: 'Patrocinadores y coorganizadores del 35.º Final', href: '/sponsors/35-final' },
                },
            ],
        },
        ca: {
            title: 'Sol, lluna i estrelles: què significa la imatge del 35è Final de WOŚP? I busquem empreses que toquin amb nosaltres',
            excerpt: 'T\'ensenyem els gràfics del 35è Final: logo, guardiola, cartell, subhastes, cursa i compte enrere. Expliquem què simbolitzen el sol i la lluna segons la Fundació i hi afegim què signifiquen per a nosaltres a Barcelona. I de passada: enviem missatges a moltes empreses per demanar-los suport al Final.',
            sections: [
                {
                    p: [
                        'Qui hagi entrat al nostre web aquests dies haurà notat que ara és clarament de color **blau marí**. No és casualitat: estem introduint la imatge gràfica del **35è Final de WOŚP**, que tocarem el diumenge **31 de gener de 2027** com a equip núm. 6516. Han canviat els colors, el logo i el fons, i els nostres voluntaris hi estan treballant ara mateix.',
                        'A sota mostrem els materials que la Fundació WOŚP ha preparat per als equips de Polònia i del món, i intentem respondre la pregunta que rebem des de fa dies: **per què el sol i la lluna i què signifiquen realment?**',
                    ],
                    image: im('logo-slonce-ksiezyc-platki', 'Logo del 35è Final de WOŚP envoltat de sol, lluna, estrelles i flocs de neu', 'El logo de l\'equip del 35è Final: un gran «35», el cor de l\'Orquestra, sol, lluna, estrelles i flocs de neu.'),
                },
                {
                    title: 'Què signifiquen el sol i la lluna? L\'explicació de la Fundació',
                    p: [
                        'La Fundació va presentar la nova imatge i la guardiola del 35è Final el **26 de novembre de 2026** a la fàbrica d\'Ostrołęka on es fabriquen. Se\'n van produir unes **230.000**. Segons els comunicats de la Fundació i les informacions dels mitjans (entre ells TVN, TVN24 i Polskie Radio), el motiu del sol i la lluna al·ludeix al lema **«Toquem de dia i de nit»**.',
                        'Jerzy Owsiak va explicar que l\'equipament que es compra amb els diners del Final funciona sense parar, 24 hores al dia, i ha d\'estar sempre a punt. Metges i infermeres vetllen pels pacients més petits també de dia i de nit. Polskie Radio hi afegeix una altra dimensió: l\'Orquestra toca arreu del món, sense importar el fus horari.',
                        'El lema del Final d\'enguany és **«Avui?! La salut del nounat és el més important!»**, perquè la col·lecta és per a neonatologia: equipament per a serveis on es lluita pels pacients més petits.',
                    ],
                    image: im('puszka-w-rekach', 'Guardiola del 35è Final amb sol, lluna i el lema «Dzisiaj?! Zdrowie noworodka najważniejsze!»', 'La guardiola del 35è Final. La lluna a dalt, el sol a baix i al mig el «35» amb el cor de l\'Orquestra.'),
                },
                {
                    title: 'Què significa per a nosaltres, a Barcelona?',
                    p: [
                        'A més de l\'explicació oficial, cadascun de nosaltres veu alguna cosa pròpia en aquests gràfics. A sota van les nostres lectures **pròpies**, no explicacions oficials de la Fundació.',
                    ],
                    ul: [
                        '**Sol i lluna són dos fusos horaris.** Barcelona va una hora per darrere de Varsòvia i altres equips a Amèrica o Àsia toquen a hores ben diferents. El sol i la lluna junts ens recorden que el Final mai s\'acaba, perquè en algun lloc sempre està passant.',
                        '**També són els nostres dies i nits de voluntaris.** Abans del Final l\'equip treballa fora d\'hores, als vespres i els caps de setmana, després de la feina i de les classes. Sol de dia, lluna de nit i un cor al mig és una bona imatge de com es viu des de dins.',
                        '**Les cares del sol i la lluna.** Tots dos tenen trets humans i miren en la mateixa direcció. Per a nosaltres és un símbol de vetlla: sempre hi ha algú al costat de l\'infant que necessita ajuda i algú al costat de la guardiola al carrer.',
                        '**Els flocs de neu són el nostre gener.** Toquem el Final a l\'hivern i a Barcelona l\'hivern es reconeix més per les bufandes que per la neu. Tot i així, els flocs del fons ens recorden casa i que molts vam marxar de Polònia per feina o estudis.',
                        '**Blau marí i blau.** El fons fosc fa brillar més el groc del sol i el vermell del cor. Per a nosaltres és el color de la nit després del Final, quan comptem les guardioles i sabem que ho hem aconseguit.',
                    ],
                    image: im('serce-slonce-ksiezyc', 'Cor ple de sol i lluna amb el logo del 35è Final', 'El cor amb sol i lluna que fan servir els equips, també els de l\'estranger.'),
                },
                {
                    title: 'Logo, cartell i colors',
                    p: [
                        'El logo de l\'equip es compon d\'un gran «35» amb marc blanc i negre, les paraules «Finał Sztab», l\'any 2027 en blau clar i un cor vermell amb el text «wielka orkiestra świątecznej pomocy». Existeix en blanc, en negre, en versió multicolor i en una versió arc de Sant Martí amb la frase «A My gramy w dzień i w nocy!» («I nosaltres toquem de dia i de nit!»). L\'hem preparat en versió polonesa i anglesa perquè també l\'entengui qui no parla polonès.',
                    ],
                    image: im('logo-teczowe-gramy-dzien-i-noc', 'Logo arc de Sant Martí del 35è Final amb la frase «A My gramy w dzień i w nocy!»', 'La versió arc de Sant Martí del logo amb el lema «A My gramy w dzień i w nocy!».'),
                },
                {
                    p: [
                        'Al cartell principal el sol i la lluna es miren per sobre d\'un gran cor i a sota es veu el lema del Final i els logos dels col·laboradors. El cartell està preparat perquè els equips hi puguin afegir les seves dades i el lloc del Final.',
                    ],
                    image: im('plakat-35-final', 'Cartell del 35è Final de WOŚP amb sol, lluna i cor', 'El cartell principal del 35è Final de WOŚP.', 'contain'),
                },
                {
                    title: 'Patrons, elements i lemes en anglès',
                    p: [
                        'La Fundació també va preparar un conjunt d\'elements per muntar materials propis: sols i llunes en color i en contorn, flocs de neu, patrons de fons i cors en diverses variants. Per als equips de l\'estranger hi ha una versió en anglès amb «the great orchestra of christmas charity» i «collection centre».',
                    ],
                    image: im('elementy-slonce-ksiezyc-platki', 'Sol, lluna, estrelles i flocs de neu com a elements gràfics solts', 'Elements gràfics del 35è Final: sol, lluna, estrelles i flocs de neu.'),
                },
                {
                    p: [
                        'La versió en anglès porta lemes que ens agraden molt: «We keep doing our part» (fem la nostra part), «Because we love to play» (perquè ens encanta tocar), «We play night and day» (toquem de nit i de dia), «Love, friendship, music» (amor, amistat, música) i «Today?! Newborn health comes first!». Tot plegat forma un cartell en blanc i negre per pintar, ple d\'exclamacions com «Free hugs», «Rock\'n\'roll» i «Let\'s play!». Sembla una mica el quadern d\'un voluntari després d\'un dia llarg.',
                    ],
                    image: im('kolorowanka-zbior', 'Cartell en blanc i negre amb lemes com «Free hugs» i «We keep doing our part» i un gràfic de lluna i sol', 'El cartell en blanc i negre amb lemes, que també es pot pintar.'),
                },
                {
                    title: 'Dibuixos per pintar per descarregar',
                    p: ['Pots descarregar els cartells en blanc i negre i el dibuix del sol i la lluna, imprimir-los i pintar-los amb els infants. Els tenim en diverses versions, també en anglès.'],
                    cta: { label: 'Tots els dibuixos per pintar', href: '/news/kolorowanki-35-final-wosp-do-pobrania-i-wydrukowania' },
                },
                {
                    p: [
                        'Les nostres peces preferides són el sol sobre fons càlid i la lluna sobre fons fred, que junts formen una parella. Encaixen com si l\'un no pogués existir sense l\'altre. Igual passa amb voluntaris i donants: sense uns ni altres no hi hauria Final.',
                    ],
                    image: im('slonce-kafel', 'Sol en un marc de colors amb el logo del 35è Final', 'El sol amb el logo del 35è Final.'),
                },
                {
                    image: im('ksiezyc-kafel', 'Lluna en un marc de colors amb el logo del 35è Final', 'La lluna amb el logo del 35è Final.'),
                },
                {
                    title: 'Gràfics de la cursa, les subhastes, el mapa i el compte enrere',
                    p: [
                        'La mateixa imatge torna a tots els materials del Final. La **21a cursa «Compta amb la diabetis»** se celebra el 17 de gener de 2027, dues setmanes abans del Final, i enguany va en blau i taronja, amb el logo de la cursa envoltat de flocs de neu. Correm amb WOŚP a Barcelona des del 2021 i el lema de la cursa, «Correm a Polònia i al món», ens escau especialment.',
                    ],
                    image: im('bieg-koszulka', 'Samarreta taronja de la 21a cursa amb els gràfics del 35è Final', 'La samarreta de la cursa amb el lema «Bieg dobrze robi» («Córrer et fa bé»).', 'contain'),
                },
                {
                    p: [
                        'La medalla de la cursa té forma de brúixola i de sol amb lluna. No hi afegim res: és simplement una idea molt bonica portar un petit record del Final penjat del coll després del recorregut.',
                    ],
                    image: im('bieg-medal', 'Medalla de la 21a cursa amb sol i lluna', 'La medalla de la 21a cursa.'),
                },
                {
                    p: [
                        'Per als aficionats a les subhastes: amb el mateix estil es van fer els gràfics de les **subhastes benèfiques a Allegro**, on es venen objectes per a l\'objectiu del 35è Final. Nosaltres també reunim objectes i serveis per a les nostres pròpies subhastes a Barcelona.',
                    ],
                    image: im('aukcje-allegro-en', 'Gràfic «Les subhastes benèfiques d\'Allegro per al 35è Final ja són obertes»', 'Gràfic de les subhastes d\'Allegro per al 35è Final.'),
                },
                {
                    p: [
                        'El nostre preferit és el mapa del món. Segons la Fundació l\'Orquestra tocarà a **24 països i als dos pols**, i Espanya, és a dir, nosaltres, és a la llista. Mira quin grup tan gran formem.',
                    ],
                    image: im('mapa-swiata', 'Mapa del món amb la llista de països on tocarà WOŚP, inclosa Espanya', 'El mapa «On toca WOŚP»: 24 països i dos pols.'),
                },
                {
                    p: [
                        'Finalment, el compte enrere i el registre de voluntaris: aquestes setmanes la Fundació publica gràfics amb els dies que falten per al Final i les inscripcions al nostre equip continuen obertes. Si vols tocar amb nosaltres, només cal que escriguis.',
                    ],
                    image: im('odliczanie-30-dni', 'Gràfic de compte enrere «El Final de WOŚP toca d\'aquí a 30 dies»', 'Compte enrere cap al 35è Final: «Toca d\'aquí a 30 dies».'),
                },
                {
                    title: 'Estem enviant missatges a moltes empreses',
                    highlight: { value: 'Busquem empreses', label: 'que toquin amb nosaltres el 31 de gener de 2027' },
                    p: [
                        'El Final de Barcelona no s\'organitza sol. Cal llogar i preparar un local, imprimir materials, muntar estands i escenari, so, menjar i premis per a les subhastes. Per això aquests dies **enviem missatges a moltes empreses** de Barcelona i de tot Catalunya: poloneses, espanyoles i internacionals.',
                        'Si encara no t\'ha arribat cap i dirigeixes una empresa o tens veu en les decisions de la teva, **escriu-nos tu mateix**. Ens interessa qualsevol forma d\'ajuda:',
                    ],
                    ul: [
                        '**suport econòmic** per organitzar el Final a Barcelona,',
                        '**suport en espècie**: menjar i beure per als estands, materials, equips, transport,',
                        '**objectes, vals i serveis per a les subhastes**, que cada any desperten moltíssim interès.',
                    ],
                },
                {
                    title: 'Què rep una empresa que ens dona suport?',
                    p: [
                        'Sobretot, la satisfacció que el seu nom estigui lligat a la campanya benèfica més gran de Polònia i a un objectiu difícil d\'exagerar. Després del Final ens ocuparem també de la **promoció de l\'empresa**: un lloc a la llista de patrocinadors del 35è Final al nostre web, mencions a les xarxes socials i, si l\'empresa té una història interessant, un article propi. Aquests articles sobre patrocinadors són dels més llegits del nostre web. Els detalls els acordem de manera individual, perquè cada empresa ajuda de manera diferent.',
                        'N\'hi ha prou amb un missatge breu a **sztab@wospbarcelona.org** o a través del formulari de contacte. Falta poc més d\'un mes per al Final, així que com abans et posis en contacte, més podrem preparar plegats.',
                    ],
                    cta: { label: 'Posa\'t en contacte', href: '/contact' },
                },
                {
                    p: ['Si vols veure qui ja toca amb nosaltres, fes un cop d\'ull a la llista de patrocinadors i col·laboradors.'],
                    cta: { label: 'Patrocinadors i coorganitzadors del 35è Final', href: '/sponsors/35-final' },
                },
            ],
        },
    },
};
