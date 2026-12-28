import type { NewsImage, NewsSource } from './_shared';

const tv3: NewsImage = {
    src: '/images/blog/commons/tv3-entrada.jpg',
    alt: 'Wejście do siedziby Televisió de Catalunya (TV3) z logo kanału',
    credit: { author: 'Kippelboy', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Entrada_a_TV3.JPG' },
};

const radio: NewsImage = {
    src: '/images/blog/commons/catalunya-radio-estudi.jpg',
    alt: 'Reżyserka studia radiowego Catalunya Ràdio z pulpitem mikserskim',
    credit: { author: 'ESM', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Estudi_radiof%C3%B2nic_Catalunya_R%C3%A0dio_%E2%80%94_Sala_de_control_01.JPG' },
};

const finalPhoto = '/images/33-final/DSCF7352.jpg';

export const laMaratoTv3: NewsSource = {
    slug: 'la-marato-tv3-katalonski-kuzyn-wosp',
    date: '2026-12-30',
    coverImage: '/images/33-final/DSCF7282.jpg',
    thumbnailImage: '/images/blog/la-marato-2026-wynik.webp',
    tags: ['Katalonia', 'LaMarató', 'TV3', 'Ciekawostki', 'WOŚPBarcelona'],
    sources: [
        { label: '3Cat – La Marató: co to jest', url: 'https://3cat.cat/tv3/marato/en/que-es-la-marato' },
        { label: '3Cat – pierwsza edycja (1992)', url: 'https://www.3cat.cat/tv3/marato/en/1992/154/' },
        { label: '3Cat – wszystkie edycje', url: 'https://www.3cat.cat/tv3/marato/totes-maratons/' },
        { label: '3Cat – wynik La Marató 2024', url: 'https://www.3cat.cat/tv3/marato/10074597-euros-recaptacio-final-de-la-marato-del-2024-per-les-malalties-respiratories/noticia/3354087/' },
        { label: 'ARA – podsumowanie La Marató 2025', url: 'https://en.ara.cat/media/the-marato-closes-the-definitive-tally-euros-to-fight-cancer_25_5743144.html' },
        { label: 'ARA – La Marató 2026: 16,9% udziału w widowni', url: 'https://en.ara.cat/media/the-2026-marathon-reaches-16-9-screen-share-the-best-figure-since-2021_1_5943141.html' },
        { label: 'Diari Més – wynik La Marató 2026', url: 'https://www.diarimes.com/ca/actualitat/261214/marato-3cat-als-8-822-164-d-euros-recaptacio-per-lluita-les-malalties-degeneratives_246834.html' },
        { label: 'Gran Enciclopèdia Catalana – La Marató de TV3', url: 'https://www.enciclopedia.cat/gran-enciclopedia-catalana/la-marato-de-tv3' },
        { label: 'Fundació La Marató – badania i konkurs projektów', url: 'https://www.3cat.cat/tv3/marato/recerca/' },
        { label: 'Fundacja WOŚP – historia', url: 'https://www.wosp.org.pl/fundacja/historia' },
    ],
    content: {
        pl: {
            title: 'La Marató de TV3: katalońska orkiestra, która gra w grudniu',
            excerpt: 'Mieszkasz w Katalonii i słyszysz o „La Marató”? To telewizyjny i radiowy maraton charytatywny, który co roku w grudniu zbiera pieniądze na badania nad chorobami wciąż nieuleczalnymi. Pokazujemy, jak działa, jakie były jego tematy i co ma wspólnego z WOŚP. Dorzucamy linki, żebyś mógł zajrzeć do samego źródła.',
            sections: [
                {
                    p: [
                        'Kiedy w Barcelonie opowiadamy znajomym o Wielkiej Orkiestrze Świątecznej Pomocy, bardzo często słyszymy: „A, jak La Marató!”. I rzeczywiście, to najbliższy katalońskiej kulturze odpowiednik tego, co robimy w styczniu. Warto więc poznać go bliżej, bo to jedna z najpiękniejszych tradycji Katalonii, a przy okazji dobry sposób na wytłumaczenie sąsiadom, o co chodzi w WOŚP.',
                    ],
                },
                {
                    title: 'Czym jest La Marató?',
                    p: [
                        'La Marató to coroczny charytatywny teletaton katalońskiej telewizji publicznej TV3, którą wspiera radio Catalunya Ràdio. Odbywa się w jedną z grudniowych niedziel, a zebrane pieniądze trafiają na **badania naukowe nad chorobami, które wciąż są nieuleczalne**. Każdego roku program poświęcony jest jednej chorobie albo grupie chorób. Za organizację odpowiada Fundació La Marató, a cała korporacja medialna nazywa się dziś 3Cat.',
                        'Pierwsza edycja odbyła się w święta Bożego Narodzenia 1992 roku i dotyczyła białaczki. Zebrano 1 230 128 euro, które przeznaczono m.in. na rozwój rejestru dawców szpiku (REDMO), we współpracy z Fundacją Josepa Carrerasa. Od tamtej pory Marató zebrała ponad 247 milionów euro i sfinansowała ponad tysiąc projektów badawczych (dane z końca 2024 roku).',
                    ],
                    image: { ...tv3, caption: 'Wejście do siedziby Televisió de Catalunya, czyli TV3.' },
                    imageAfter: 0,
                },
                {
                    title: 'Ostatnie edycje w liczbach',
                    highlight: { value: '8 822 164 €', label: 'wynik 35. edycji La Marató, grudzień 2026, na choroby neurodegeneracyjne i nerwowo-mięśniowe' },
                    p: [
                        'W 2024 roku, w edycji poświęconej chorobom układu oddechowego, zebrano 10 074 597 euro. W 2025 roku, 14 grudnia, tematem był nowotwór, a ostateczny wynik wyniósł 14 425 548 euro. Program śledziło wtedy ponad 1,5 miliona widzów.',
                        'Najnowsza, 35. edycja odbyła się w grudniu 2026 roku i była poświęcona **chorobom neurodegeneracyjnym i nerwowo-mięśniowym**. Zakończyła się wynikiem **8 822 164 euro**, a program miał 16,9% udziału w widowni, czyli najwięcej od 2021 roku. Ten sam zestaw chorób był tematem Marató w 2005 roku, kiedy zebrano 7 722 000 euro.',
                    ],
                    image: { src: '/images/blog/la-marato-2026-wynik.webp', alt: 'Konfetti i wynik 35. edycji La Marató na ekranie', caption: 'Zakończenie La Marató 2026: licznik pokazuje 8 822 164 €. Fot. 3Cat.' },
                },
                {
                    title: 'Jak wybiera się chorobę i na co idą pieniądze',
                    p: [
                        'Najciekawsze jest to, że temat nie jest wybierany „z góry”. Od 2006 roku Fundacja ogłasza publiczny nabór, w którym każdy może zgłosić propozycję choroby, którą powinna zająć się kolejna edycja. Zgłoszenia ocenia i porządkuje naukowa Komisja Doradcza, złożona z przedstawicieli najważniejszych instytucji naukowo-medycznych w kraju, a ostateczną decyzję podejmuje zarząd Fundacji.',
                        'Gdy temat jest znany, ogłaszany jest konkurs na projekty badawcze. Mogą w nim startować naukowcy z głównych katalońskich instytucji. Projekty oceniają międzynarodowi recenzenci, specjaliści od danej choroby, a następnie komisja europejskich ekspertów spotyka się w Barcelonie, żeby wskazać te najlepsze. Fundacja kontroluje wydatki, a coroczne sprawozdania naukowe ocenia agencja AQUAS. To dlatego Marató cieszy się takim zaufaniem: wiadomo, kto, jak i za co dostaje pieniądze.',
                    ],
                },
                {
                    title: 'Telewizja, radio i wiele godzin na żywo',
                    p: [
                        'Sam program trwa wiele godzin. Gran Enciclopèdia Catalana pisze o około piętnastu godzinach transmisji na żywo. Na antenie pojawiają się historie pacjentów i ich bliskich, wypowiedzi naukowców, występy muzyczne i tzw. marcador, czyli licznik, który rośnie wraz z kolejnymi wpłatami.',
                        'Wokół telewizyjnego widowiska toczy się całe społeczne życie. Co roku powstaje płyta La Marató (3Cat publikuje „El disc de La Marató”, np. z edycji 2022 i 2025), odbywa się też mecz charytatywny. Każdy może zorganizować własną „działalność popularną”, czyli koncert, bieg, kiermasz albo obiad, a potem zgłosić ją na stronie programu i przekazać uzbieraną kwotę. Brzmi znajomo? To dokładnie ten sam pomysł, który zna każdy sztab WOŚP.',
                    ],
                    image: { ...radio, caption: 'Studio radiowe Catalunya Ràdio. Radio towarzyszy telewizyjnej transmisji Marató.' },
                    imageAfter: 0,
                },
                {
                    title: 'Tematy z kolejnych lat',
                    p: ['Przez ponad trzydzieści lat Marató zajmowała się bardzo różnymi sprawami. Oto kilka z nich:'],
                    ul: [
                        '**1992**: białaczka (pierwsza edycja),',
                        '**1994**: nowotwory,',
                        '**2001**: AIDS,',
                        '**2020**: COVID-19,',
                        '**2021**: zdrowie psychiczne,',
                        '**2022**: zdrowie układu krążenia,',
                        '**2023**: zdrowie seksualne i reprodukcyjne,',
                        '**2024**: choroby układu oddechowego,',
                        '**2025**: nowotwory,',
                        '**2026**: choroby neurodegeneracyjne i nerwowo-mięśniowe (35. edycja).',
                    ],
                },
                {
                    title: 'Co mają wspólnego z WOŚP?',
                    p: [
                        'Zaskakująco dużo. Obie inicjatywy narodziły się niemal równocześnie: pierwsza Marató w grudniu 1992 roku, a pierwszy Finał WOŚP 3 stycznia 1993. Obie mają jeden temat na edycję, ogłaszany z wyprzedzeniem, obie rosną z roku na rok i obie opierają się na tym samym założeniu: jeśli każdy da niewiele, razem można zrobić naprawdę dużo. Obie są też świętem wspólnoty: o Marató rozmawia się w pracy i w szkołach, a lokalne stowarzyszenia organizują w całej Katalonii koncerty, biegi i kiermasze, bardzo podobne do tych, które znamy ze sztabów WOŚP.',
                        'Jest też zabawna zbieżność: grudniowa Marató 2026 była 35. edycją, a my 31 stycznia 2027 zagramy 35. Finał. Ten sam numer, miesiąc po miesiącu.',
                    ],
                },
                {
                    title: 'Czym się różnią?',
                    p: [
                        'Największa różnica to cel. Marató finansuje przede wszystkim **badania naukowe**, więc pieniądze trafiają do zespołów badawczych wybranych w konkursie. WOŚP kupuje głównie **sprzęt medyczny** dla szpitali: od inkubatorów po endoskopy. Drugą różnicą jest forma: Marató to przede wszystkim wielki program telewizyjny i radiowy, podczas gdy w WOŚP ważną rolę grają wolontariusze z puszkami na ulicach oraz aukcje internetowe.',
                        'Trzecia różnica jest czysto kalendarzowa. Katalonia gra w grudniu, my w styczniu. Dzięki temu Polonia w Barcelonie może uczestniczyć w obu: najpierw wesprzeć Marató, potem puszkę WOŚP.',
                    ],
                    image: { src: finalPhoto, alt: 'Uczestnicy 33. Finału WOŚP w Barcelonie', caption: 'Atmosfera 33. Finału WOŚP w Barcelonie. Fot. Hela Staniszewska.' },
                },
                {
                    title: 'Zobacz sam: linki do Marató',
                    p: ['Jeśli chcesz zajrzeć do źródła, poniżej kilka oficjalnych stron programu. Są po katalońsku, a część także po angielsku i hiszpańsku.'],
                    cards: [
                        { name: 'La Marató de 3Cat', kind: 'Strona główna', text: 'Aktualności, wyniki, projekty i kalendarz najbliższych wydarzeń.', url: 'https://www.3cat.cat/tv3/marato/', linkLabel: 'Przejdź do strony programu' },
                        { name: 'Wszystkie edycje', kind: 'Historia', text: 'Zestawienie wszystkich edycji od 1992 roku: tematy, plakaty i wyniki.', url: 'https://www.3cat.cat/tv3/marato/totes-maratons/', linkLabel: 'Zobacz wszystkie edycje' },
                        { name: 'Galerie zdjęć', kind: 'Zdjęcia', text: 'Oficjalne zdjęcia z programu i najlepszych momentów edycji. Zdjęcia nie są na wolnej licencji, dlatego linkujemy do nich zamiast je publikować.', url: 'https://www.3cat.cat/tv3/marato/foto-galeries/', linkLabel: 'Otwórz galerie' },
                        { name: 'Edycja 2026', kind: 'Najnowsze', text: 'Choroby neurodegeneracyjne i nerwowo-mięśniowe: opis tematu i wynik.', url: 'https://www.3cat.cat/tv3/marato/2026/390/', linkLabel: 'Zobacz edycję 2026' },
                        { name: 'Jak przekazać darowiznę', kind: 'Pomoc', text: 'Pięć sposobów, żeby wesprzeć Marató, wyjaśnione krok po kroku.', url: 'https://www.3cat.cat/324/com-fer-un-donatiu-per-la-marato-5-vies-per-fer-creixer-la-solidaritat/noticia/3326934/', linkLabel: 'Przeczytaj, jak pomóc' },
                    ],
                },
                {
                    title: 'Dlaczego to dobra wiadomość dla naszego Finału?',
                    p: [
                        'Katalończycy rozumieją ideę Orkiestry bez tłumaczenia. Kiedy mówimy sąsiadom, że zbieramy pieniądze na sprzęt dla noworodków, natychmiast kojarzą to ze swoim własnym doświadczeniem: telewizja, niedziela, cały kraj razem. To jeden z powodów, dla których nasz Finał w Barcelonie od lat przyciąga nie tylko Polaków, ale też Katalończyków i Hiszpanów.',
                        'Zapraszamy więc na 35. Finał 31 stycznia 2027 roku. Przyjdźcie z sąsiadami, kolegami z pracy i znajomymi z Katalonii. Jeśli Marató gra u nich w sercu, nasz Finał na pewno też się spodoba.',
                    ],
                    cta: { label: 'Zobacz wydarzenia', href: '/events' },
                },
            ],
        },
        en: {
            title: 'La Marató de TV3: Catalonia\'s own orchestra that plays in December',
            excerpt: 'Living in Catalonia and hearing about “La Marató”? It is a television and radio charity marathon that raises money every December for research into still incurable diseases. We show how it works, what its themes have been and what it has in common with WOŚP. Links included, so you can look at the source yourself.',
            sections: [
                {
                    p: [
                        'When we tell friends in Barcelona about the Great Orchestra of Christmas Charity, we very often hear: “Ah, like La Marató!”. And indeed, it is the closest Catalan counterpart to what we do in January. It is worth getting to know it, because it is one of the loveliest traditions of Catalonia and a good way to explain WOŚP to the neighbours.',
                    ],
                },
                {
                    title: 'What is La Marató?',
                    p: [
                        'La Marató is an annual charity telethon on the Catalan public television TV3, supported by the radio station Catalunya Ràdio. It takes place on one Sunday in December, and the money raised goes to **scientific research into diseases that are still incurable**. Every year the programme is devoted to one disease or group of diseases. It is run by the Fundació La Marató, and the whole media corporation is now called 3Cat.',
                        'The first edition took place at Christmas 1992 and was about leukaemia. It raised 1,230,128 euros, used among other things to develop the bone marrow donor registry (REDMO), together with the Josep Carreras Foundation. Since then La Marató has raised more than 247 million euros and funded over a thousand research projects (figures from the end of 2024).',
                    ],
                    image: { ...tv3, alt: 'The entrance to the headquarters of Televisió de Catalunya (TV3) with the channel logo', caption: 'The entrance to the headquarters of Televisió de Catalunya, or TV3.' },
                    imageAfter: 0,
                },
                {
                    title: 'The latest editions in numbers',
                    highlight: { value: '€8,822,164', label: 'result of the 35th La Marató, December 2026, for neurodegenerative and neuromuscular diseases' },
                    p: [
                        'In 2024, in the edition devoted to respiratory diseases, 10,074,597 euros were raised. In 2025, on 14 December, the theme was cancer and the final result was 14,425,548 euros. The programme was followed by over 1.5 million viewers.',
                        'The latest, 35th edition took place in December 2026 and was devoted to **neurodegenerative and neuromuscular diseases**. It ended with a result of **€8,822,164**, and the programme had a 16.9% audience share, the highest since 2021. The same group of diseases was the theme of the Marató in 2005, when 7,722,000 euros were raised.',
                    ],
                    image: { src: '/images/blog/la-marato-2026-wynik.webp', alt: 'Confetti and the result of the 35th La Marató on the screen', caption: 'The end of La Marató 2026: the counter shows €8,822,164. Photo: 3Cat.' },
                },
                {
                    title: 'How the disease is chosen and where the money goes',
                    p: [
                        'The most interesting part is that the theme is not chosen “from above”. Since 2006 the Foundation has run a public call in which anyone can propose a disease that the next edition should tackle. The proposals are assessed and ranked by a scientific Advisory Commission made up of representatives of the country\'s main scientific and medical institutions, and the final decision is made by the Foundation\'s board.',
                        'Once the theme is known, a call for research projects is announced. Scientists from the main Catalan institutions can apply. The projects are assessed by international reviewers, specialists in the disease, and then a committee of European experts meets in Barcelona to pick the best ones. The Foundation monitors spending, and the annual scientific reports are assessed by the AQUAS agency. This is why the Marató enjoys such trust: it is clear who gets the money, how and for what.',
                    ],
                },
                {
                    title: 'Television, radio and many hours live',
                    p: [
                        'The programme itself lasts many hours. The Gran Enciclopèdia Catalana speaks of about fifteen hours of live broadcasting. On air there are stories of patients and their families, comments from scientists, musical performances and the so-called marcador, the counter that grows with every donation.',
                        'A whole social life unfolds around the television show. Every year a La Marató album appears (3Cat publishes “El disc de La Marató”, for example from the 2022 and 2025 editions), and there is also a charity match. Anyone can organise their own “popular activity”, whether a concert, a run, a fair or a lunch, then register it on the programme\'s website and hand over the amount raised. Sounds familiar? It is exactly the idea every WOŚP team knows.',
                    ],
                    image: { ...radio, alt: 'The control room of a Catalunya Ràdio radio studio with a mixing desk', caption: 'A Catalunya Ràdio studio. The radio accompanies the Marató television broadcast.' },
                    imageAfter: 0,
                },
                {
                    title: 'Themes of different years',
                    p: ['In over thirty years the Marató has dealt with very different things. Here are some of them:'],
                    ul: [
                        '**1992**: leukaemia (the first edition),',
                        '**1994**: cancer,',
                        '**2001**: AIDS,',
                        '**2020**: COVID-19,',
                        '**2021**: mental health,',
                        '**2022**: cardiovascular health,',
                        '**2023**: sexual and reproductive health,',
                        '**2024**: respiratory diseases,',
                        '**2025**: cancer,',
                        '**2026**: neurodegenerative and neuromuscular diseases (the 35th edition).',
                    ],
                },
                {
                    title: 'What does it have in common with WOŚP?',
                    p: [
                        'Surprisingly much. Both initiatives were born almost at the same time: the first Marató in December 1992 and the first WOŚP Finale on 3 January 1993. Both have one theme per edition, announced in advance, both grow from year to year, and both rest on the same idea: if everyone gives a little, together we can do a great deal. Both are also a celebration of community: people talk about the Marató at work and in schools, and local associations across Catalonia organise concerts, runs and fairs very similar to those we know from WOŚP teams.',
                        'There is also an amusing coincidence: the December 2026 Marató was the 35th edition, and on 31 January 2027 we play the 35th Finale. The same number, month after month.',
                    ],
                },
                {
                    title: 'How do they differ?',
                    p: [
                        'The biggest difference is the goal. La Marató funds mainly **scientific research**, so the money goes to research teams chosen in a competition. WOŚP buys mainly **medical equipment** for hospitals, from incubators to endoscopes. The second difference is the form: La Marató is above all a huge television and radio programme, while at WOŚP volunteers with collection tins on the streets and online auctions play an important role.',
                        'The third difference is purely a matter of the calendar. Catalonia plays in December, we play in January. That lets the Polish community in Barcelona take part in both: first support the Marató, then a WOŚP tin.',
                    ],
                    image: { src: finalPhoto, alt: 'Participants of the 33rd WOŚP Finale in Barcelona', caption: 'The atmosphere of the 33rd WOŚP Finale in Barcelona. Photo: Hela Staniszewska.' },
                },
                {
                    title: 'See for yourself: links to the Marató',
                    p: ['If you would like to look at the source, here are several official pages of the programme. They are in Catalan, and some also in English and Spanish.'],
                    cards: [
                        { name: 'La Marató de 3Cat', kind: 'Home page', text: 'News, results, projects and a calendar of upcoming events.', url: 'https://www.3cat.cat/tv3/marato/', linkLabel: 'Go to the programme\'s website' },
                        { name: 'All editions', kind: 'History', text: 'A list of all editions since 1992: themes, posters and results.', url: 'https://www.3cat.cat/tv3/marato/totes-maratons/', linkLabel: 'See all editions' },
                        { name: 'Photo galleries', kind: 'Photos', text: 'Official photos from the programme and the best moments of the editions. They are not under a free licence, so we link to them instead of publishing them.', url: 'https://www.3cat.cat/tv3/marato/foto-galeries/', linkLabel: 'Open the galleries' },
                        { name: '2026 edition', kind: 'Latest', text: 'Neurodegenerative and neuromuscular diseases: description of the theme and the result.', url: 'https://www.3cat.cat/tv3/marato/2026/390/', linkLabel: 'See the 2026 edition' },
                        { name: 'How to donate', kind: 'Help', text: 'Five ways to support the Marató, explained step by step.', url: 'https://www.3cat.cat/324/com-fer-un-donatiu-per-la-marato-5-vies-per-fer-creixer-la-solidaritat/noticia/3326934/', linkLabel: 'Read how to help' },
                    ],
                },
                {
                    title: 'Why is this good news for our Finale?',
                    p: [
                        'Catalans understand the idea of the Orchestra without explanation. When we tell neighbours that we are raising money for newborn equipment, they immediately connect it with their own experience: television, Sunday, the whole country together. This is one reason why our Finale in Barcelona has for years attracted not only Poles, but also Catalans and Spaniards.',
                        'So we invite you to the 35th Finale on 31 January 2027. Come with your neighbours, colleagues and friends from Catalonia. If the Marató plays in their hearts, our Finale will surely appeal to them as well.',
                    ],
                    cta: { label: 'See the events', href: '/events' },
                },
            ],
        },
        es: {
            title: 'La Marató de TV3: la orquesta catalana que toca en diciembre',
            excerpt: '¿Vives en Cataluña y has oído hablar de «La Marató»? Es un maratón benéfico de televisión y radio que cada diciembre recauda dinero para investigar enfermedades aún incurables. Te contamos cómo funciona, qué temas ha tratado y qué tiene en común con WOŚP. Con enlaces para que puedas ir a la fuente.',
            sections: [
                {
                    p: [
                        'Cuando en Barcelona les contamos a nuestros amigos lo que es la Gran Orquesta de la Ayuda Navideña, muy a menudo nos dicen: «¡Ah, como La Marató!». Y, en efecto, es el equivalente catalán más cercano a lo que hacemos en enero. Merece la pena conocerlo mejor, porque es una de las tradiciones más bonitas de Cataluña y una buena manera de explicar WOŚP a los vecinos.',
                    ],
                },
                {
                    title: '¿Qué es La Marató?',
                    p: [
                        'La Marató es un teletón benéfico anual de la televisión pública catalana TV3, con el apoyo de la emisora Catalunya Ràdio. Se celebra un domingo de diciembre y el dinero recaudado se destina a la **investigación científica sobre enfermedades que todavía no tienen cura**. Cada año el programa se dedica a una enfermedad o grupo de enfermedades. La organiza la Fundació La Marató, y toda la corporación de medios se llama hoy 3Cat.',
                        'La primera edición se celebró en Navidad de 1992 y estuvo dedicada a la leucemia. Recaudó 1.230.128 euros, destinados, entre otras cosas, a desarrollar el registro de donantes de médula ósea (REDMO), junto con la Fundación Josep Carreras. Desde entonces, La Marató ha recaudado más de 247 millones de euros y ha financiado más de mil proyectos de investigación (datos de finales de 2024).',
                    ],
                    image: { ...tv3, alt: 'La entrada a la sede de Televisió de Catalunya (TV3) con el logotipo del canal', caption: 'La entrada a la sede de Televisió de Catalunya, es decir, TV3.' },
                    imageAfter: 0,
                },
                {
                    title: 'Las últimas ediciones en cifras',
                    highlight: { value: '8.822.164 €', label: 'resultado de la 35.ª edición de La Marató, diciembre de 2026, para enfermedades neurodegenerativas y neuromusculares' },
                    p: [
                        'En 2024, en la edición dedicada a las enfermedades respiratorias, se recaudaron 10.074.597 euros. En 2025, el 14 de diciembre, el tema fue el cáncer y el resultado final fue de 14.425.548 euros. El programa fue seguido entonces por más de 1,5 millones de espectadores.',
                        'La última, la 35.ª edición, se celebró en diciembre de 2026 y estuvo dedicada a las **enfermedades neurodegenerativas y neuromusculares**. Terminó con un resultado de **8.822.164 euros**, y el programa tuvo un 16,9% de cuota de pantalla, la más alta desde 2021. El mismo grupo de enfermedades fue el tema de La Marató en 2005, cuando se recaudaron 7.722.000 euros.',
                    ],
                    image: { src: '/images/blog/la-marato-2026-wynik.webp', alt: 'Confeti y el resultado de la 35.ª Marató en la pantalla', caption: 'El final de La Marató 2026: el marcador muestra 8.822.164 €. Foto: 3Cat.' },
                },
                {
                    title: 'Cómo se elige la enfermedad y adónde va el dinero',
                    p: [
                        'Lo más interesante es que el tema no se elige «desde arriba». Desde 2006, la Fundación abre una convocatoria pública en la que cualquiera puede proponer una enfermedad de la que debería ocuparse la siguiente edición. Las propuestas las evalúa y ordena una Comisión Asesora Científica, formada por representantes de las principales instituciones científicas y médicas del país, y la decisión final la toma el patronato de la Fundación.',
                        'Cuando se conoce el tema, se convoca un concurso de proyectos de investigación. Pueden presentarse científicos de las principales instituciones catalanas. Los proyectos los evalúan revisores internacionales, especialistas en la enfermedad, y después un comité de expertos europeos se reúne en Barcelona para elegir los mejores. La Fundación controla el gasto y los informes científicos anuales los evalúa la agencia AQUAS. Por eso La Marató goza de tanta confianza: se sabe quién recibe el dinero, cómo y para qué.',
                    ],
                },
                {
                    title: 'Televisión, radio y muchas horas en directo',
                    p: [
                        'El programa en sí dura muchas horas. La Gran Enciclopèdia Catalana habla de unas quince horas de emisión en directo. En antena aparecen historias de pacientes y de sus familiares, intervenciones de científicos, actuaciones musicales y el llamado marcador, el contador que crece con cada donación.',
                        'Alrededor del espectáculo televisivo se desarrolla toda una vida social. Cada año aparece un disco de La Marató (3Cat publica «El disc de La Marató», por ejemplo de las ediciones de 2022 y 2025) y también se celebra un partido benéfico. Cualquiera puede organizar su propia «actividad popular», ya sea un concierto, una carrera, un mercadillo o una comida, y después registrarla en la web del programa y entregar lo recaudado. ¿Te suena? Es exactamente la idea que conoce cada equipo de WOŚP.',
                    ],
                    image: { ...radio, alt: 'La sala de control de un estudio de radio de Catalunya Ràdio con una mesa de mezclas', caption: 'Un estudio de Catalunya Ràdio. La radio acompaña la emisión televisiva de La Marató.' },
                    imageAfter: 0,
                },
                {
                    title: 'Temas de distintos años',
                    p: ['En más de treinta años, La Marató se ha ocupado de cosas muy distintas. Estas son algunas:'],
                    ul: [
                        '**1992**: leucemia (la primera edición),',
                        '**1994**: cáncer,',
                        '**2001**: sida,',
                        '**2020**: COVID-19,',
                        '**2021**: salud mental,',
                        '**2022**: salud cardiovascular,',
                        '**2023**: salud sexual y reproductiva,',
                        '**2024**: enfermedades respiratorias,',
                        '**2025**: cáncer,',
                        '**2026**: enfermedades neurodegenerativas y neuromusculares (la 35.ª edición).',
                    ],
                },
                {
                    title: '¿Qué tiene en común con WOŚP?',
                    p: [
                        'Sorprendentemente mucho. Las dos iniciativas nacieron casi a la vez: la primera Marató en diciembre de 1992 y la primera Final de WOŚP el 3 de enero de 1993. Las dos tienen un tema por edición, anunciado con antelación, las dos crecen de un año a otro y las dos se basan en la misma idea: si cada uno da un poco, juntos se puede hacer muchísimo. Ambas son también una fiesta de la comunidad: de La Marató se habla en el trabajo y en las escuelas, y las asociaciones locales de toda Cataluña organizan conciertos, carreras y mercadillos muy parecidos a los que conocemos de los equipos de WOŚP.',
                        'Hay además una coincidencia curiosa: La Marató de diciembre de 2026 fue la 35.ª edición, y el 31 de enero de 2027 tocamos la 35.ª Final. El mismo número, mes tras mes.',
                    ],
                },
                {
                    title: '¿En qué se diferencian?',
                    p: [
                        'La mayor diferencia es el objetivo. La Marató financia sobre todo **investigación científica**, de modo que el dinero va a equipos de investigación elegidos por concurso. WOŚP compra principalmente **equipamiento médico** para los hospitales, desde incubadoras hasta endoscopios. La segunda diferencia es la forma: La Marató es ante todo un gran programa de televisión y radio, mientras que en WOŚP desempeñan un papel importante los voluntarios con huchas en las calles y las subastas en línea.',
                        'La tercera diferencia es puramente de calendario. Cataluña juega en diciembre, nosotros en enero. Así, la comunidad polaca de Barcelona puede participar en las dos: primero apoyar La Marató, después una hucha de WOŚP.',
                    ],
                    image: { src: finalPhoto, alt: 'Participantes de la 33.ª Final de WOŚP en Barcelona', caption: 'El ambiente de la 33.ª Final de WOŚP en Barcelona. Foto: Hela Staniszewska.' },
                },
                {
                    title: 'Míralo tú mismo: enlaces a La Marató',
                    p: ['Si quieres ir a la fuente, aquí tienes varias páginas oficiales del programa. Están en catalán y algunas también en inglés y español.'],
                    cards: [
                        { name: 'La Marató de 3Cat', kind: 'Página principal', text: 'Noticias, resultados, proyectos y calendario de los próximos eventos.', url: 'https://www.3cat.cat/tv3/marato/', linkLabel: 'Ir a la web del programa' },
                        { name: 'Todas las ediciones', kind: 'Historia', text: 'Listado de todas las ediciones desde 1992: temas, carteles y resultados.', url: 'https://www.3cat.cat/tv3/marato/totes-maratons/', linkLabel: 'Ver todas las ediciones' },
                        { name: 'Galerías de fotos', kind: 'Fotos', text: 'Fotos oficiales del programa y de los mejores momentos de las ediciones. No tienen licencia libre, por eso enlazamos en lugar de publicarlas.', url: 'https://www.3cat.cat/tv3/marato/foto-galeries/', linkLabel: 'Abrir las galerías' },
                        { name: 'Edición 2026', kind: 'La más reciente', text: 'Enfermedades neurodegenerativas y neuromusculares: descripción del tema y resultado.', url: 'https://www.3cat.cat/tv3/marato/es/2026/390/', linkLabel: 'Ver la edición 2026' },
                        { name: 'Cómo hacer un donativo', kind: 'Ayuda', text: 'Cinco maneras de apoyar La Marató, explicadas paso a paso.', url: 'https://www.3cat.cat/324/com-fer-un-donatiu-per-la-marato-5-vies-per-fer-creixer-la-solidaritat/noticia/3326934/', linkLabel: 'Leer cómo ayudar' },
                    ],
                },
                {
                    title: '¿Por qué es una buena noticia para nuestra Final?',
                    p: [
                        'Los catalanes entienden la idea de la Orquesta sin necesidad de explicaciones. Cuando les decimos a los vecinos que recaudamos dinero para equipamiento de recién nacidos, lo asocian enseguida con su propia experiencia: la televisión, el domingo, todo el país junto. Es una de las razones por las que nuestra Final en Barcelona atrae desde hace años no solo a polacos, sino también a catalanes y españoles.',
                        'Así que os invitamos a la 35.ª Final, el 31 de enero de 2027. Venid con vuestros vecinos, compañeros de trabajo y amigos de Cataluña. Si La Marató toca su corazón, nuestra Final seguro que también les gustará.',
                    ],
                    cta: { label: 'Ver los eventos', href: '/events' },
                },
            ],
        },
        ca: {
            title: 'La Marató de TV3: l\'orquestra catalana que toca al desembre',
            excerpt: 'Vius a Catalunya i has sentit parlar de La Marató? És una marató benèfica de televisió i ràdio que cada desembre recull diners per a la recerca de malalties encara incurables. T\'expliquem com funciona, quins temes ha tractat i què té en comú amb WOŚP. Amb enllaços per anar a la font.',
            sections: [
                {
                    p: [
                        'Quan a Barcelona expliquem als amics què és la Gran Orquestra de l\'Ajuda de Nadal, molt sovint ens diuen: «Ah, com La Marató!». I, en efecte, és l\'equivalent català més proper al que fem al gener. Val la pena conèixer-la millor, perquè és una de les tradicions més boniques de Catalunya i una bona manera d\'explicar WOŚP als veïns.',
                    ],
                },
                {
                    title: 'Què és La Marató?',
                    p: [
                        'La Marató és un teletó benèfic anual de la televisió pública catalana TV3, amb el suport de Catalunya Ràdio. Se celebra un diumenge de desembre i els diners recollits es destinen a la **recerca científica sobre malalties que encara no tenen cura**. Cada any el programa es dedica a una malaltia o grup de malalties. L\'organitza la Fundació La Marató, i tota la corporació de mitjans s\'anomena avui 3Cat.',
                        'La primera edició es va fer per Nadal de 1992 i va estar dedicada a la leucèmia. Va recaptar 1.230.128 euros, destinats, entre altres coses, a desenvolupar el registre de donants de medul·la òssia (REDMO), juntament amb la Fundació Josep Carreras. Des d\'aleshores, La Marató ha recaptat més de 247 milions d\'euros i ha finançat més de mil projectes de recerca (dades de finals de 2024).',
                    ],
                    image: { ...tv3, alt: 'L\'entrada a la seu de Televisió de Catalunya (TV3) amb el logotip del canal', caption: 'L\'entrada a la seu de Televisió de Catalunya, és a dir, TV3.' },
                    imageAfter: 0,
                },
                {
                    title: 'Les darreres edicions en xifres',
                    highlight: { value: '8.822.164 €', label: 'resultat de la 35a edició de La Marató, desembre de 2026, per a malalties neurodegeneratives i neuromusculars' },
                    p: [
                        'El 2024, en l\'edició dedicada a les malalties respiratòries, es van recollir 10.074.597 euros. El 2025, el 14 de desembre, el tema va ser el càncer i el resultat final va ser de 14.425.548 euros. El programa el van seguir llavors més d\'1,5 milions d\'espectadors.',
                        'L\'última, la 35a edició, es va fer al desembre de 2026 i va estar dedicada a les **malalties neurodegeneratives i neuromusculars**. Va acabar amb un resultat de **8.822.164 euros**, i el programa va tenir un 16,9% de quota de pantalla, la més alta des del 2021. El mateix grup de malalties va ser el tema de La Marató el 2005, quan es van recollir 7.722.000 euros.',
                    ],
                    image: { src: '/images/blog/la-marato-2026-wynik.webp', alt: 'Confeti i el resultat de la 35a Marató a la pantalla', caption: 'Final de La Marató 2026: el marcador mostra 8.822.164 €. Foto: 3Cat.' },
                },
                {
                    title: 'Com s\'escull la malaltia i on van els diners',
                    p: [
                        'El més interessant és que el tema no s\'escull «des de dalt». Des del 2006, la Fundació obre una convocatòria pública en què qualsevol pot proposar una malaltia de la qual hauria d\'ocupar-se la propera edició. Les propostes les avalua i ordena una Comissió Assessora Científica, formada per representants de les principals institucions científiques i mèdiques del país, i la decisió final la pren el patronat de la Fundació.',
                        'Quan es coneix el tema, es convoca un concurs de projectes de recerca. Hi poden presentar-se científics de les principals institucions catalanes. Els projectes els avaluen revisors internacionals, especialistes en la malaltia, i després un comitè d\'experts europeus es reuneix a Barcelona per escollir els millors. La Fundació controla la despesa i els informes científics anuals els avalua l\'agència AQUAS. Per això La Marató gaudeix de tanta confiança: se sap qui rep els diners, com i per a què.',
                    ],
                },
                {
                    title: 'Televisió, ràdio i moltes hores en directe',
                    p: [
                        'El programa mateix dura moltes hores. La Gran Enciclopèdia Catalana parla d\'unes quinze hores d\'emissió en directe. En antena apareixen històries de pacients i dels seus familiars, intervencions de científics, actuacions musicals i l\'anomenat marcador, el comptador que creix amb cada donatiu.',
                        'Al voltant de l\'espectacle televisiu es desenvolupa tota una vida social. Cada any apareix un disc de La Marató (3Cat publica «El disc de La Marató», per exemple de les edicions de 2022 i 2025) i també se celebra un partit benèfic. Qualsevol pot organitzar la seva pròpia «activitat popular», ja sigui un concert, una cursa, un mercat o un dinar, i després registrar-la al web del programa i lliurar el que s\'ha recollit. Et sona? És exactament la idea que coneix cada equip de WOŚP.',
                    ],
                    image: { ...radio, alt: 'La sala de control d\'un estudi de ràdio de Catalunya Ràdio amb una taula de mescles', caption: 'Un estudi de Catalunya Ràdio. La ràdio acompanya l\'emissió televisiva de La Marató.' },
                    imageAfter: 0,
                },
                {
                    title: 'Temes de diferents anys',
                    p: ['En més de trenta anys, La Marató s\'ha ocupat de coses molt diferents. N\'hi ha algunes:'],
                    ul: [
                        '**1992**: leucèmia (la primera edició),',
                        '**1994**: càncer,',
                        '**2001**: sida,',
                        '**2020**: COVID-19,',
                        '**2021**: salut mental,',
                        '**2022**: salut cardiovascular,',
                        '**2023**: salut sexual i reproductiva,',
                        '**2024**: malalties respiratòries,',
                        '**2025**: càncer,',
                        '**2026**: malalties neurodegeneratives i neuromusculars (la 35a edició).',
                    ],
                },
                {
                    title: 'Què té en comú amb WOŚP?',
                    p: [
                        'Sorprenentment molt. Les dues iniciatives van néixer gairebé alhora: la primera Marató al desembre de 1992 i la primera Final de WOŚP el 3 de gener de 1993. Les dues tenen un tema per edició, anunciat amb antelació, les dues creixen d\'un any a l\'altre i les dues es basen en la mateixa idea: si cadascú dona una mica, junts es pot fer moltíssim. Totes dues són també una festa de la comunitat: de La Marató es parla a la feina i a les escoles, i les associacions locals de tot Catalunya organitzen concerts, curses i mercats molt semblants als que coneixem dels equips de WOŚP.',
                        'Hi ha també una coincidència curiosa: La Marató de desembre de 2026 va ser la 35a edició, i el 31 de gener de 2027 toquem la 35a Final. El mateix número, mes rere mes.',
                    ],
                },
                {
                    title: 'En què es diferencien?',
                    p: [
                        'La diferència més gran és l\'objectiu. La Marató finança sobretot **recerca científica**, de manera que els diners van a equips de recerca escollits per concurs. WOŚP compra principalment **equipament mèdic** per als hospitals, des d\'incubadores fins a endoscopis. La segona diferència és la forma: La Marató és sobretot un gran programa de televisió i ràdio, mentre que a WOŚP tenen un paper important els voluntaris amb guardioles als carrers i les subhastes en línia.',
                        'La tercera diferència és purament de calendari. Catalunya juga al desembre, nosaltres al gener. Així, la comunitat polonesa de Barcelona pot participar en totes dues: primer donar suport a La Marató, després a una guardiola de WOŚP.',
                    ],
                    image: { src: finalPhoto, alt: 'Participants de la 33a Final de WOŚP a Barcelona', caption: 'L\'ambient de la 33a Final de WOŚP a Barcelona. Foto: Hela Staniszewska.' },
                },
                {
                    title: 'Mira-ho tu mateix: enllaços a La Marató',
                    p: ['Si vols anar a la font, aquí tens diverses pàgines oficials del programa. Són en català i algunes també en anglès i castellà.'],
                    cards: [
                        { name: 'La Marató de 3Cat', kind: 'Pàgina principal', text: 'Notícies, resultats, projectes i calendari dels propers esdeveniments.', url: 'https://www.3cat.cat/tv3/marato/', linkLabel: 'Anar al web del programa' },
                        { name: 'Totes les edicions', kind: 'Història', text: 'Llistat de totes les edicions des del 1992: temes, cartells i resultats.', url: 'https://www.3cat.cat/tv3/marato/totes-maratons/', linkLabel: 'Veure totes les edicions' },
                        { name: 'Galeries de fotos', kind: 'Fotos', text: 'Fotos oficials del programa i dels millors moments de les edicions. No tenen llicència lliure, per això enllacem en lloc de publicar-les.', url: 'https://www.3cat.cat/tv3/marato/foto-galeries/', linkLabel: 'Obrir les galeries' },
                        { name: 'Edició 2026', kind: 'La més recent', text: 'Malalties neurodegeneratives i neuromusculars: descripció del tema i resultat.', url: 'https://www.3cat.cat/tv3/marato/2026/390/', linkLabel: 'Veure l\'edició 2026' },
                        { name: 'Com fer un donatiu', kind: 'Ajuda', text: 'Cinc maneres de donar suport a La Marató, explicades pas a pas.', url: 'https://www.3cat.cat/324/com-fer-un-donatiu-per-la-marato-5-vies-per-fer-creixer-la-solidaritat/noticia/3326934/', linkLabel: 'Llegir com ajudar' },
                    ],
                },
                {
                    title: 'Per què és una bona notícia per a la nostra Final?',
                    p: [
                        'Els catalans entenen la idea de l\'Orquestra sense necessitat d\'explicacions. Quan diem als veïns que recollim diners per a equipament de nounats, ho associen de seguida amb la seva pròpia experiència: la televisió, el diumenge, tot el país junt. És una de les raons per les quals la nostra Final a Barcelona atrau des de fa anys no només polonesos, sinó també catalans i espanyols.',
                        'Així que us convidem a la 35a Final, el 31 de gener de 2027. Veniu amb els veïns, companys de feina i amics de Catalunya. Si La Marató toca el seu cor, la nostra Final segur que també els agradarà.',
                    ],
                    cta: { label: 'Veure els esdeveniments', href: '/events' },
                },
            ],
        },
    },
};
