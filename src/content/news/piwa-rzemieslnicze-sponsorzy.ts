import type { NewsCard, NewsSource } from './_shared';

const cans = '/images/blog/commons/craft-beer-lager.jpg';
const glasses = '/images/blog/commons/craft-beer-szklanki.jpg';
const cansCredit = { author: 'JIP', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Rock%27N%27Roll_Craft_Beer.jpg' };
const stuCredit = { author: 'Fallaner', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Wroclaw_100_Bridges_Brewery_2021_P03_new_tank.jpg' };
const stu = '/images/blog/commons/browar-stu-mostow-wroclaw.jpg';
const glassesCredit = { author: 'Benoît Prieur', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Dargett_Craft_Beer_-Bi%C3%A8res.JPG' };

type CardText = { kind: string; text: string };
type Key = 'stu' | 'nepo' | 'cztery' | 'funky' | 'rockmill' | 'moja' | 'krakoviak' | 'sol' | 'wawel';

const FIRMS: Record<Key, { name: string; logo: string; url: string; map?: boolean }> = {
    stu: { name: 'Browar Stu Mostów', logo: '/images/sponsors/browar-stu-mostow.webp', url: 'https://100mostow.pl/en/' },
    nepo: { name: 'Nepo Brewing', logo: '/images/sponsors/nepo-brewing.png', url: 'https://nepobrewing.pl/o-nas/' },
    cztery: { name: 'Browar Cztery Ściany', logo: '/images/sponsors/cztery-sciany.png', url: 'https://www.browarczterysciany.pl' },
    funky: { name: 'Funky Fluid', logo: '/images/sponsors/funky-fluid.jpg', url: 'https://untappd.com/FunkyFluid' },
    rockmill: { name: 'Browar Rockmill', logo: '/images/sponsors/rockmill.jpg', url: 'https://www.rockmill.pl/en/o-nas' },
    moja: { name: 'Moja Katalonia', logo: '', url: 'https://www.mojakatalonia.com/' },
    krakoviak: { name: 'Krakoviak', logo: '/images/sponsors/krakoviak.png', url: 'https://maps.app.goo.gl/kWQt3NZxNPzwSihj8', map: true },
    sol: { name: 'Sol de Gracia', logo: '/images/sponsors/311836535_638740301171743_4776177943725666713_n.png', url: 'https://www.soldegracia.com' },
    wawel: { name: 'Wawel RestoBar', logo: '/images/sponsors/Wawel.png', url: 'https://maps.app.goo.gl/ALp5fnzBVBzRfsR68', map: true },
};

function cards(keys: Key[], t: Partial<Record<Key, CardText>>, mapLabel = 'Mapa'): NewsCard[] {
    return keys.map((k) => ({
        name: FIRMS[k].name,
        ...(FIRMS[k].map ? { linkLabel: mapLabel } : {}),
        ...(FIRMS[k].logo ? { logo: FIRMS[k].logo } : {}),
        url: FIRMS[k].url,
        ...(t[k] as CardText),
    }));
}

export const piwaRzemieslnicze: NewsSource = {
    slug: 'polscy-rzemieslnicy-na-finale-wosp-marki-naszych-sponsorow',
    ageGate: true,
    date: '2026-12-26',
    coverImage: '/images/2027/grafiki/lodowka-napoje.svg',
    tags: ['Sponsorzy', 'Rzemiosło', 'PolskieMarki', 'Dorośli18plus', 'WOŚPBarcelona'],
    sources: [
        { label: 'Browar Stu Mostów – strona browaru', url: 'https://100mostow.pl/en/' },
        { label: 'Browar Stu Mostów – profil WROT (Wrocławska Organizacja Turystyczna)', url: 'https://wroclaw.travel/en/czlonkowie-wrot/browar-stu-mostow-2/' },
        { label: 'Nepo Brewing – O nas', url: 'https://nepobrewing.pl/o-nas/' },
        { label: 'Browar Cztery Ściany – Polski Kraft', url: 'https://polskikraft.pl/browar-cztery-sciany-wszystko-co-musisz-wiedziec/' },
        { label: 'Browar Rockmill – O nas', url: 'https://www.rockmill.pl/en/o-nas' },
        { label: 'Funky Fluid – Untappd', url: 'https://untappd.com/FunkyFluid' },
        { label: 'Moja Katalonia – strona firmy', url: 'https://www.mojakatalonia.com/' },
    ],
    content: {
        pl: {
            title: 'Rzemiosło prosto z Polski: poznaj rzemieślnicze marki, które grają z nami w Barcelonie (18+)',
            excerpt: 'Wrocław, Wielkopolska, Dolny Śląsk, Warszawa i Gdańsk: pięć polskich rzemieślniczych marek wspiera nasz Finał. Sprawdziliśmy, kim są i skąd się wzięły. Artykuł dla osób pełnoletnich, wymaga potwierdzenia wieku.',
            sections: [
                {
                    p: [
                        'Na liście sponsorów 34. Finału WOŚP w Barcelonie jest kilka nazw, które znają miłośnicy piwa, a które mało mówią reszcie z nas: Stu Mostów, Nepo, Cztery Ściany, Funky Fluid, Rockmill. To **polskie browary rzemieślnicze**, które wspierają Finał w Barcelonie. W poprzednich artykułach o sponsorach skupialiśmy się na gastronomii, turystyce i edukacji, więc tym razem przyglądamy się im.',
                        'Zebraliśmy to, co o tych browarach można znaleźć w ich własnych opisach i w publicznych źródłach. Co ciekawe, wszystkie powstały w ciągu zaledwie kilku lat, **między 2014 a 2018 rokiem**, w czasie, gdy w Polsce rosła moda na piwo kraftowe.',
                    ],
                    image: { src: cans, alt: 'Szklanka jasnego piwa i puszka', caption: 'Jasne piwo rzemieślnicze w szklance obok puszki. Zdjęcie ilustracyjne.', credit: cansCredit, fit: 'contain' },
                },
                {
                    title: 'Pięć browarów, pięć różnych historii',
                    cards: cards(['stu', 'nepo', 'cztery', 'funky', 'rockmill'], {
                        stu: { kind: 'Browar · Wrocław · sponsor', text: 'Założony przez małżeństwo Arlettę i Grzegorza Ziemianów, działa od około 2014 roku w ceglanym budynku przy ul. Długosza 2, w którym dawniej mieściło się kino „Wodomierz”.' },
                        nepo: { kind: 'Browar · Szkaradowo · sponsor', text: 'Pierwsze warki uwarzył 13 lutego 2015 roku w stuletniej piekarni w Wielkopolsce. Do 2022 roku nazywał się Browar Nepomucen.' },
                        cztery: { kind: 'Browar · Trzebnica · sponsor', text: 'Mały browar rzemieślniczy z Dolnego Śląska, który według opisów sklepów działa od 2016 roku. W ofercie ma m.in. pils, witbier i piwa w stylu hazy.' },
                        funky: { kind: 'Browar · Warszawa · sponsor', text: 'Powstał w 2018 roku z inicjatywy Michała Langiera i Karola Mizielskiego. Każdą warkę traktuje jak osobny projekt artystyczny.' },
                        rockmill: { kind: 'Browar kontraktowy · Gdańsk · sponsor', text: 'Marka z Gdańska, która od 2017 roku warzy swoje piwa kontraktowo, czyli w innych browarach, według własnych receptur.' },
                    }),
                },
                {
                    title: 'Stu Mostów: pierwszy browar produkcyjny we Wrocławiu od lat',
                    p: [
                        'Nazwa nawiązuje do licznych mostów nad Odrą. Według profilu browaru w serwisie Wrocławskiej Organizacji Turystycznej był to **pierwszy browar produkcyjny we Wrocławiu od 2004 roku**, czyli od upadku dawnego browaru Piast. Pomysł zrodził się około 2012 roku, a część środków na uruchomienie dołożyli prywatni inwestorzy ze Stanów Zjednoczonych.',
                        'Pod koniec 2021 roku browar rozszerzył działalność: wspólnie z wrocławską restauracją La Maddalena otworzył lokal przy ulicy Świdnickiej. Do flagowych piw należą pils w stylu bawarskim, pszeniczne z nutą banana i goździka oraz piwo bezalkoholowe.',
                    ],
                    image: { src: stu, alt: 'Ceglany budynek Browaru Stu Mostów we Wrocławiu', caption: 'Ceglany budynek Browaru Stu Mostów przy ul. Długosza we Wrocławiu, z nowym zbiornikiem zainstalowanym w 2021 roku.', credit: stuCredit, fit: 'contain' },
                },
                {
                    title: 'Nepo Brewing: z piekarni w browar',
                    p: [
                        'Historia Nepo brzmi jak scenariusz filmu: dwóch braci piwowarów domowych, Piotr i Mariusz Musielakowie, przebudowało stuletnią piekarnię w Szkaradowie w browar. Od pierwszej warki w 2015 roku produkcja urosła z **8 tysięcy litrów miesięcznie do blisko 150 tysięcy**, a w 2019 roku browar zyskał nową halę fermentacyjną i rozlewnię. W lutym 2026 roku Nepo obchodziło 11. urodziny, a w ofercie ma także piwa bezalkoholowe.',
                    ],
                },
                {
                    title: 'Cztery Ściany, Funky Fluid i Rockmill',
                    p: [
                        '**Cztery Ściany** z Trzebnicy to niewielki browar rodzinny. Informacje o nim w internecie nie zawsze są zgodne, więc zaznaczamy: opieramy się na opisach z kilku niezależnych sklepów i portali piwnych, które wskazują na Trzebnicę i rok 2016.',
                        '**Funky Fluid** wyróżnia się podejściem artystycznym. Browar, który założyli Michał Langier i Karol Mizielski, jest uznawany za jeden z najbardziej innowacyjnych w Polsce. **Rockmill** z Gdańska nie ma własnej warzelni: według informacji na stronie browaru piwa powstają kontraktowo w innych browarach. Taki model jest w świecie kraftu zupełnie normalny.',
                    ],
                    image: { src: glasses, alt: 'Dwie szklanki piwa rzemieślniczego', caption: 'Jasne i ciemne piwo rzemieślnicze. Zdjęcie ilustracyjne.', credit: glassesCredit, fit: 'contain' },
                },
                {
                    title: 'Dlaczego to ważne dla Barcelony?',
                    cards: cards(['krakoviak', 'sol', 'wawel'], {
                        krakoviak: { kind: 'Polski sklep · sponsor', text: 'Polskie produkty tuż przy Sagradzie Família, na ulicy Sicília. Pierogi, wędliny, ogórki kiszone, twaróg i wiele innych. Otwarty także w niedzielę.' },
                        sol: { kind: 'Sklep z piwem craftowym · partner', text: 'Sklep z największym wyborem piw rzemieślniczych w Barcelonie.' },
                        wawel: { kind: 'Polska restauracja · partner', text: 'Carrer de Sicília 330. Pierogi, gołąbki, bigos, szarlotka, a do tego dobre piwo.' },
                    }),
                    p: [
                        'Barcelona ma ogromną scenę piwa rzemieślniczego i niełatwo tu zaimponować czymkolwiek. Tym bardziej cieszy, że polskie browary chcą być częścią naszego Finału i dołączają do akcji, która jest oddalona od nich o ponad tysiąc kilometrów. Wspierają dzięki temu polską markę w Katalonii, a nas w zbiórce na sprzęt dla noworodków.',
                        'Co ważne, **wszystkie te piwa można kupić w Barcelonie u naszych partnerów**. Znajdziesz je w **Krakoviaku**, naszym wieloletnim sponsorze i polskim sklepie spożywczym, w sklepie **Sol de Gracia**, który ma największy wybór piw rzemieślniczych w mieście, a także w restauracji **Wawel**. Zajrzyj do któregoś z nich, a przy okazji wesprzesz firmy, które od lat grają z nami. Pamiętajcie tylko, że piwo jest dla dorosłych, a odpowiedzialność to podstawa.',
                    ],
                },
                {
                    title: 'Bonus: polskie przewodniki po Katalonii',
                    cards: cards(['moja'], {
                        moja: { kind: 'Biuro podróży · partner', text: 'Licencjonowani polskojęzyczni przewodnicy po Barcelonie, Madrycie, Walencji, Toledo i Andaluzji, a także rezerwacje hoteli i transfery. Firma jest wpisana do rejestru biur podróży rządu Katalonii.' },
                    }),
                    p: [
                        'Na liście sponsorów WOŚP Barcelona z 2025 roku jest też **Moja Katalonia**, firma, która pokazuje turystom Barcelonę po polsku. Na jej stronie znajdziesz nie tylko spacery z przewodnikiem, ale także artykuły o Barcelonie. To dobra rekomendacja dla rodziny i znajomych, którzy odwiedzą Cię w tym roku.',
                    ],
                },
                {
                    p: [
                        'Prowadzisz firmę i chcesz dołączyć do tego grona? W tych dniach piszemy do wielu firm, ale chętnie usłyszymy także od Ciebie. Napisz na sztab@wospbarcelona.org.',
                    ],
                    cta: { label: 'Sponsorzy 34. Finału', href: '/sponsors/34-final' },
                },
            ],
        },
        en: {
            title: 'Craftsmanship straight from Poland: meet the artisan brands that play with us in Barcelona (18+)',
            excerpt: 'Wrocław, Greater Poland, Lower Silesia, Warsaw and Gdańsk: five Polish artisan brands support our Finale. We checked who they are and where they come from. An article for adults, age confirmation required.',
            sections: [
                {
                    p: [
                        'The list of sponsors of the 34th WOŚP Finale in Barcelona includes several names that beer lovers know but that tell the rest of us little: Stu Mostów, Nepo, Cztery Ściany, Funky Fluid, Rockmill. These are **Polish craft breweries** that support the Finale in Barcelona. In earlier articles about sponsors we focused on food, travel and education, so this time we take a look at them.',
                        'We gathered what can be found in the breweries\' own descriptions and in public sources. Interestingly, they were all founded within just a few years, **between 2014 and 2018**, at a time when craft beer was taking off in Poland.',
                    ],
                    image: { src: cans, alt: 'A glass of pale beer and a can', caption: 'Pale craft beer in a glass next to its can. Illustrative photo.', credit: cansCredit, fit: 'contain' },
                },
                {
                    title: 'Five breweries, five different stories',
                    cards: cards(['stu', 'nepo', 'cztery', 'funky', 'rockmill'], {
                        stu: { kind: 'Brewery · Wrocław · sponsor', text: 'Founded by the married couple Arletta and Grzegorz Ziemian, it has operated since around 2014 in a red-brick building at ul. Długosza 2 that once housed the “Wodomierz” cinema.' },
                        nepo: { kind: 'Brewery · Szkaradowo · sponsor', text: 'It brewed its first batches on 13 February 2015 in a century-old bakery in Greater Poland. Until 2022 it was called Browar Nepomucen.' },
                        cztery: { kind: 'Brewery · Trzebnica · sponsor', text: 'A small craft brewery from Lower Silesia that, according to shop descriptions, has operated since 2016. Its range includes a pils, a witbier and hazy-style beers.' },
                        funky: { kind: 'Brewery · Warsaw · sponsor', text: 'Founded in 2018 by Michał Langier and Karol Mizielski. It treats each batch as a separate art project.' },
                        rockmill: { kind: 'Contract brewery · Gdańsk · sponsor', text: 'A Gdańsk brand that has brewed its beers on a contract basis since 2017, that is, at other breweries to its own recipes.' },
                    }),
                },
                {
                    title: 'Stu Mostów: the first production brewery in Wrocław in years',
                    p: [
                        'The name refers to the many bridges over the Oder. According to the brewery\'s profile on the Wrocław tourist organisation\'s site, it was the **first production brewery in Wrocław since 2004**, when the former Piast brewery collapsed. The idea took shape around 2012, and private investors from the United States contributed part of the funds to start it.',
                        'At the end of 2021 the brewery expanded: together with the Wrocław restaurant La Maddalena it opened a venue on Świdnicka Street. Its flagship beers include a Bavarian-style pils, a wheat beer with notes of banana and clove, and a non-alcoholic beer.',
                    ],
                    image: { src: stu, alt: 'The red-brick building of Browar Stu Mostów in Wrocław', caption: 'The red-brick building of Browar Stu Mostów on ul. Długosza in Wrocław, with a new tank installed in 2021.', credit: stuCredit, fit: 'contain' },
                },
                {
                    title: 'Nepo Brewing: from bakery to brewery',
                    p: [
                        'The story of Nepo sounds like a film script: two home-brewing brothers, Piotr and Mariusz Musielak, converted a century-old bakery in Szkaradowo into a brewery. Since the first batch in 2015, production has grown from **8,000 litres a month to nearly 150,000**, and in 2019 the brewery gained a new fermentation hall and bottling plant. In February 2026 Nepo celebrated its 11th birthday, and its range also includes non-alcoholic beers.',
                    ],
                },
                {
                    title: 'Cztery Ściany, Funky Fluid and Rockmill',
                    p: [
                        '**Cztery Ściany** from Trzebnica is a small family brewery. Information about it online is not always consistent, so a note: we rely on descriptions from several independent shops and beer portals that point to Trzebnica and the year 2016.',
                        '**Funky Fluid** stands out for its artistic approach. The brewery, founded by Michał Langier and Karol Mizielski, is considered one of the most innovative in Poland. **Rockmill** from Gdańsk has no brewhouse of its own: according to the brewery\'s website its beers are brewed under contract at other breweries. That model is entirely normal in the craft world.',
                    ],
                    image: { src: glasses, alt: 'Two glasses of craft beer', caption: 'A pale and a dark craft beer. Illustrative photo.', credit: glassesCredit, fit: 'contain' },
                },
                {
                    title: 'Why does it matter for Barcelona?',
                    cards: cards(['krakoviak', 'sol', 'wawel'], {
                        krakoviak: { kind: 'Polish shop · sponsor', text: 'Polish products right by the Sagrada Família, on Carrer de Sicília. Pierogi, cold cuts, pickled cucumbers, quark and much more. Open on Sundays too.' },
                        sol: { kind: 'Craft beer shop · partner', text: 'The shop with the biggest choice of craft beers in Barcelona.' },
                        wawel: { kind: 'Polish restaurant · partner', text: 'Carrer de Sicília 330. Pierogi, gołąbki, bigos, apple cake, and good beer to go with them.' },
                    }),
                    p: [
                        'Barcelona has a huge craft beer scene and it is not easy to impress anyone here. All the more welcome is that Polish breweries want to be part of our Finale and join a campaign more than a thousand kilometres away from them. In doing so they support a Polish brand in Catalonia, and us in our collection for newborn equipment.',
                        'Importantly, **all of these beers can be bought in Barcelona from our partners**. You will find them at **Krakoviak**, our long-standing sponsor and a Polish grocery shop, at **Sol de Gracia**, the shop with the biggest choice of craft beers in the city, and also at the **Wawel** restaurant. Drop in at one of them and you will also support businesses that have played with us for years. Just remember that beer is for adults, and responsibility comes first.',
                    ],
                },
                {
                    title: 'Bonus: Polish-speaking guides to Catalonia',
                    cards: cards(['moja'], {
                        moja: { kind: 'Travel agency · partner', text: 'Licensed Polish-speaking guides in Barcelona, Madrid, Valencia, Toledo and Andalusia, plus hotel bookings and transfers. The company is listed in the Catalan government\'s register of travel agencies.' },
                    }),
                    p: [
                        'The 2025 list of WOŚP Barcelona sponsors also includes **Moja Katalonia**, a company that shows tourists Barcelona in Polish. On its website you will find not only guided walks but also articles about Barcelona. It is a good recommendation for family and friends who visit you this year.',
                    ],
                },
                {
                    p: [
                        'Do you run a business and want to join this group? We are writing to many businesses these days, but we would gladly hear from you too. Write to sztab@wospbarcelona.org.',
                    ],
                    cta: { label: 'Sponsors of the 34th Finale', href: '/sponsors/34-final' },
                },
            ],
        },
        es: {
            title: 'Artesanía directa desde Polonia: conoce las marcas artesanas que tocan con nosotros en Barcelona (+18)',
            excerpt: 'Breslavia, Gran Polonia, Baja Silesia, Varsovia y Gdansk: cinco marcas artesanas polacas apoyan nuestro Final. Hemos investigado quiénes son y de dónde vienen. Artículo para adultos, requiere confirmar la edad.',
            sections: [
                {
                    p: [
                        'En la lista de patrocinadores del 34.º Final de WOŚP en Barcelona hay varios nombres que conocen los aficionados a la cerveza, pero que dicen poco al resto: Stu Mostów, Nepo, Cztery Ściany, Funky Fluid, Rockmill. Son **cervecerías artesanas polacas** que apoyan el Final en Barcelona. En artículos anteriores sobre patrocinadores nos centramos en gastronomía, turismo y educación, así que esta vez nos fijamos en ellas.',
                        'Hemos reunido lo que se puede encontrar en las descripciones de las propias cervecerías y en fuentes públicas. Curiosamente, todas nacieron en pocos años, **entre 2014 y 2018**, cuando la cerveza artesana despegaba en Polonia.',
                    ],
                    image: { src: cans, alt: 'Un vaso de cerveza clara y una lata', caption: 'Cerveza artesana clara en un vaso junto a su lata. Foto ilustrativa.', credit: cansCredit, fit: 'contain' },
                },
                {
                    title: 'Cinco cervecerías, cinco historias distintas',
                    cards: cards(['stu', 'nepo', 'cztery', 'funky', 'rockmill'], {
                        stu: { kind: 'Cervecería · Breslavia · patrocinador', text: 'Fundada por el matrimonio formado por Arletta y Grzegorz Ziemian, funciona desde aproximadamente 2014 en un edificio de ladrillo rojo en la calle Długosza 2, donde antes estaba el cine «Wodomierz».' },
                        nepo: { kind: 'Cervecería · Szkaradowo · patrocinador', text: 'Elaboró sus primeras tandas el 13 de febrero de 2015 en una panadería centenaria de la Gran Polonia. Hasta 2022 se llamaba Browar Nepomucen.' },
                        cztery: { kind: 'Cervecería · Trzebnica · patrocinador', text: 'Una pequeña cervecería artesana de la Baja Silesia que, según descripciones de tiendas, funciona desde 2016. Entre sus cervezas hay una pils, una witbier y cervezas de estilo hazy.' },
                        funky: { kind: 'Cervecería · Varsovia · patrocinador', text: 'Nació en 2018 por iniciativa de Michał Langier y Karol Mizielski. Trata cada tanda como un proyecto artístico independiente.' },
                        rockmill: { kind: 'Cervecería por contrato · Gdansk · patrocinador', text: 'Una marca de Gdansk que desde 2017 elabora sus cervezas por contrato, es decir, en otras cervecerías y con recetas propias.' },
                    }),
                },
                {
                    title: 'Stu Mostów: la primera cervecería de producción en Breslavia en años',
                    p: [
                        'El nombre alude a los muchos puentes sobre el Óder. Según el perfil de la cervecería en el portal de la organización turística de Breslavia, fue la **primera cervecería de producción de Breslavia desde 2004**, año en que cayó la antigua cervecería Piast. La idea tomó forma hacia 2012 y parte de los fondos para ponerla en marcha los aportaron inversores privados de Estados Unidos.',
                        'A finales de 2021 la cervecería se amplió: junto con el restaurante La Maddalena de Breslavia abrió un local en la calle Świdnicka. Entre sus cervezas más emblemáticas hay una pils de estilo bávaro, una de trigo con notas de plátano y clavo, y una sin alcohol.',
                    ],
                    image: { src: stu, alt: 'Edificio de ladrillo rojo de la cervecería Stu Mostów en Breslavia', caption: 'El edificio de ladrillo rojo de la cervecería Stu Mostów, en la calle Długosza de Breslavia, con un nuevo depósito instalado en 2021.', credit: stuCredit, fit: 'contain' },
                },
                {
                    title: 'Nepo Brewing: de panadería a cervecería',
                    p: [
                        'La historia de Nepo parece un guion de cine: dos hermanos cerveceros caseros, Piotr y Mariusz Musielak, transformaron una panadería centenaria de Szkaradowo en una cervecería. Desde la primera tanda en 2015 la producción ha pasado de **8000 litros al mes a casi 150 000**, y en 2019 la cervecería sumó una nueva nave de fermentación y embotellado. En febrero de 2026 Nepo celebró su 11.º cumpleaños y entre sus productos también hay cervezas sin alcohol.',
                    ],
                },
                {
                    title: 'Cztery Ściany, Funky Fluid y Rockmill',
                    p: [
                        '**Cztery Ściany**, de Trzebnica, es una pequeña cervecería familiar. La información que hay sobre ella en internet no siempre coincide, así que lo aclaramos: nos basamos en descripciones de varias tiendas y portales cerveceros independientes que apuntan a Trzebnica y al año 2016.',
                        '**Funky Fluid** destaca por su enfoque artístico. La cervecería, fundada por Michał Langier y Karol Mizielski, se considera una de las más innovadoras de Polonia. **Rockmill**, de Gdansk, no tiene sala de cocción propia: según la web de la cervecería, sus cervezas se elaboran por contrato en otras cervecerías. Ese modelo es totalmente normal en el mundo artesano.',
                    ],
                    image: { src: glasses, alt: 'Dos vasos de cerveza artesana', caption: 'Una cerveza artesana clara y otra oscura. Foto ilustrativa.', credit: glassesCredit, fit: 'contain' },
                },
                {
                    title: '¿Por qué importa para Barcelona?',
                    cards: cards(['krakoviak', 'sol', 'wawel'], {
                        krakoviak: { kind: 'Tienda polaca · patrocinador', text: 'Productos polacos junto a la Sagrada Família, en la calle Sicília. Pierogi, embutidos, pepinillos, requesón y mucho más. Abierta también los domingos.' },
                        sol: { kind: 'Tienda de cerveza artesana · colaborador', text: 'La tienda con mayor variedad de cervezas artesanas de Barcelona.' },
                        wawel: { kind: 'Restaurante polaco · colaborador', text: 'Carrer de Sicília 330. Pierogi, gołąbki, bigos, tarta de manzana y una buena cerveza para acompañar.' },
                    }),
                    p: [
                        'Barcelona tiene una enorme escena de cerveza artesana y aquí no es fácil impresionar a nadie. Por eso alegra más que las cervecerías polacas quieran formar parte de nuestro Final y se sumen a una campaña a más de mil kilómetros de distancia. Así apoyan a una marca polaca en Cataluña y a nosotros en la colecta de equipamiento para recién nacidos.',
                        'Y lo importante: **todas estas cervezas se pueden comprar en Barcelona en nuestros colaboradores**. Las encontrarás en **Krakoviak**, nuestro patrocinador de toda la vida y tienda de alimentación polaca, en **Sol de Gracia**, la tienda con mayor variedad de cervezas artesanas de la ciudad, y también en el restaurante **Wawel**. Pasa por alguno y, de paso, apoyarás a negocios que llevan años tocando con nosotros. Solo recuerda que la cerveza es para adultos y que la responsabilidad es lo primero.',
                    ],
                },
                {
                    title: 'Extra: guías en polaco por Cataluña',
                    cards: cards(['moja'], {
                        moja: { kind: 'Agencia de viajes · colaborador', text: 'Guías licenciados que hablan polaco en Barcelona, Madrid, Valencia, Toledo y Andalucía, además de reservas de hotel y traslados. La empresa figura en el registro de agencias de viajes del Gobierno de Cataluña.' },
                    }),
                    p: [
                        'En la lista de patrocinadores de WOŚP Barcelona de 2025 también figura **Moja Katalonia**, una empresa que enseña Barcelona a los turistas en polaco. En su web encontrarás no solo paseos con guía, sino también artículos sobre Barcelona. Es una buena recomendación para la familia y los amigos que te visiten este año.',
                    ],
                },
                {
                    p: [
                        '¿Diriges una empresa y quieres unirte a este grupo? Estos días escribimos a muchas empresas, pero también nos encantará saber de ti. Escribe a sztab@wospbarcelona.org.',
                    ],
                    cta: { label: 'Patrocinadores del 34.º Final', href: '/sponsors/34-final' },
                },
            ],
        },
        ca: {
            title: 'Artesania directa de Polònia: coneix les marques artesanes que toquen amb nosaltres a Barcelona (+18)',
            excerpt: 'Breslau, Gran Polònia, Baixa Silèsia, Varsòvia i Gdansk: cinc marques artesanes poloneses donen suport al nostre Final. Hem investigat qui són i d\'on vénen. Article per a adults, cal confirmar l\'edat.',
            sections: [
                {
                    p: [
                        'A la llista de patrocinadors del 34è Final de WOŚP a Barcelona hi ha diversos noms que coneixen els aficionats a la cervesa, però que diuen poc a la resta: Stu Mostów, Nepo, Cztery Ściany, Funky Fluid, Rockmill. Són **cerveseries artesanes poloneses** que donen suport al Final a Barcelona. En articles anteriors sobre patrocinadors ens vam centrar en gastronomia, turisme i educació, així que aquesta vegada ens hi fixem.',
                        'Hem reunit el que es pot trobar a les descripcions de les mateixes cerveseries i en fonts públiques. Curiosament, totes van néixer en pocs anys, **entre el 2014 i el 2018**, quan la cervesa artesana s\'enlairava a Polònia.',
                    ],
                    image: { src: cans, alt: 'Una copa de cervesa clara i una llauna', caption: 'Cervesa artesana clara en una copa al costat de la seva llauna. Foto il·lustrativa.', credit: cansCredit, fit: 'contain' },
                },
                {
                    title: 'Cinc cerveseries, cinc històries diferents',
                    cards: cards(['stu', 'nepo', 'cztery', 'funky', 'rockmill'], {
                        stu: { kind: 'Cervesera · Breslau · patrocinador', text: 'Fundada pel matrimoni format per Arletta i Grzegorz Ziemian, funciona des d\'aproximadament el 2014 en un edifici de maó vermell al carrer Długosza 2, on abans hi havia el cinema «Wodomierz».' },
                        nepo: { kind: 'Cervesera · Szkaradowo · patrocinador', text: 'Va elaborar les primeres tandes el 13 de febrer de 2015 en un forn de pa centenari de la Gran Polònia. Fins al 2022 es deia Browar Nepomucen.' },
                        cztery: { kind: 'Cervesera · Trzebnica · patrocinador', text: 'Una petita cervesera artesana de la Baixa Silèsia que, segons descripcions de botigues, funciona des del 2016. Entre les seves cerveses hi ha una pils, una witbier i cerveses d\'estil hazy.' },
                        funky: { kind: 'Cervesera · Varsòvia · patrocinador', text: 'Va néixer el 2018 per iniciativa de Michał Langier i Karol Mizielski. Tracta cada tanda com un projecte artístic independent.' },
                        rockmill: { kind: 'Cervesera per contracte · Gdansk · patrocinador', text: 'Una marca de Gdansk que des del 2017 elabora les seves cerveses per contracte, és a dir, en altres cerveseries i amb receptes pròpies.' },
                    }),
                },
                {
                    title: 'Stu Mostów: la primera cervesera de producció a Breslau en anys',
                    p: [
                        'El nom al·ludeix als molts ponts sobre l\'Oder. Segons el perfil de la cervesera al portal de l\'organització turística de Breslau, va ser la **primera cervesera de producció de Breslau des del 2004**, any en què va caure l\'antiga cervesera Piast. La idea va prendre forma cap al 2012 i part dels fons per posar-la en marxa els van aportar inversors privats dels Estats Units.',
                        'A finals del 2021 la cervesera es va ampliar: juntament amb el restaurant La Maddalena de Breslau va obrir un local al carrer Świdnicka. Entre les cerveses més emblemàtiques hi ha una pils d\'estil bavarès, una de blat amb notes de plàtan i clau d\'olor, i una sense alcohol.',
                    ],
                    image: { src: stu, alt: 'Edifici de maó vermell de la cervesera Stu Mostów a Breslau', caption: 'L\'edifici de maó vermell de la cervesera Stu Mostów, al carrer Długosza de Breslau, amb un nou dipòsit instal·lat el 2021.', credit: stuCredit, fit: 'contain' },
                },
                {
                    title: 'Nepo Brewing: de forn de pa a cervesera',
                    p: [
                        'La història de Nepo sembla un guió de cinema: dos germans cervesers casolans, Piotr i Mariusz Musielak, van transformar un forn de pa centenari de Szkaradowo en una cervesera. Des de la primera tanda el 2015 la producció ha passat de **8.000 litres al mes a gairebé 150.000**, i el 2019 la cervesera va sumar una nova nau de fermentació i embotellament. El febrer de 2026 Nepo va celebrar l\'11è aniversari i entre els seus productes també hi ha cerveses sense alcohol.',
                    ],
                },
                {
                    title: 'Cztery Ściany, Funky Fluid i Rockmill',
                    p: [
                        '**Cztery Ściany**, de Trzebnica, és una petita cervesera familiar. La informació que n\'hi ha a internet no sempre coincideix, així que ho aclarim: ens basem en descripcions de diverses botigues i portals cervesers independents que apunten a Trzebnica i a l\'any 2016.',
                        '**Funky Fluid** destaca pel seu enfocament artístic. La cervesera, fundada per Michał Langier i Karol Mizielski, es considera una de les més innovadores de Polònia. **Rockmill**, de Gdansk, no té sala de cocció pròpia: segons el web de la cervesera, les seves cerveses s\'elaboren per contracte en altres cerveseries. Aquest model és totalment normal al món artesà.',
                    ],
                    image: { src: glasses, alt: 'Dues copes de cervesa artesana', caption: 'Una cervesa artesana clara i una de fosca. Foto il·lustrativa.', credit: glassesCredit, fit: 'contain' },
                },
                {
                    title: 'Per què és important per a Barcelona?',
                    cards: cards(['krakoviak', 'sol', 'wawel'], {
                        krakoviak: { kind: 'Botiga polonesa · patrocinador', text: 'Productes polonesos al costat de la Sagrada Família, al carrer Sicília. Pierogi, embotits, cogombres en vinagre, mató i molt més. Oberta també els diumenges.' },
                        sol: { kind: 'Botiga de cervesa artesana · col·laborador', text: 'La botiga amb més varietat de cerveses artesanes de Barcelona.' },
                        wawel: { kind: 'Restaurant polonès · col·laborador', text: 'Carrer de Sicília 330. Pierogi, gołąbki, bigos, pastís de poma i una bona cervesa per acompanyar.' },
                    }),
                    p: [
                        'Barcelona té una enorme escena de cervesa artesana i aquí no és fàcil impressionar ningú. Per això alegra encara més que les cerveseries poloneses vulguin formar part del nostre Final i se sumin a una campanya a més de mil quilòmetres de distància. Així donen suport a una marca polonesa a Catalunya i a nosaltres en la col·lecta d\'equipament per a nounats.',
                        'I el més important: **totes aquestes cerveses es poden comprar a Barcelona als nostres col·laboradors**. Les trobaràs a **Krakoviak**, el nostre patrocinador de tota la vida i botiga d\'alimentació polonesa, a **Sol de Gracia**, la botiga amb més varietat de cerveses artesanes de la ciutat, i també al restaurant **Wawel**. Passa per algun i, de passada, donaràs suport a negocis que fa anys que toquen amb nosaltres. Només recorda que la cervesa és per a adults i que la responsabilitat és el primer.',
                    ],
                },
                {
                    title: 'Extra: guies en polonès per Catalunya',
                    cards: cards(['moja'], {
                        moja: { kind: 'Agència de viatges · col·laborador', text: 'Guies llicenciats que parlen polonès a Barcelona, Madrid, València, Toledo i Andalusia, a més de reserves d\'hotel i trasllats. L\'empresa figura al registre d\'agències de viatges del Govern de Catalunya.' },
                    }),
                    p: [
                        'A la llista de patrocinadors de WOŚP Barcelona del 2025 també hi figura **Moja Katalonia**, una empresa que mostra Barcelona als turistes en polonès. Al seu web trobaràs no només passejades amb guia, sinó també articles sobre Barcelona. És una bona recomanació per a la família i els amics que et visitin aquest any.',
                    ],
                },
                {
                    p: [
                        'Dirigeixes una empresa i vols unir-te a aquest grup? Aquests dies escrivim a moltes empreses, però també ens encantarà saber de tu. Escriu a sztab@wospbarcelona.org.',
                    ],
                    cta: { label: 'Patrocinadors del 34è Final', href: '/sponsors/34-final' },
                },
            ],
        },
    },
};
