import type { NewsDownload, NewsSource } from './_shared';

const d = '/downloads/kolorowanki/';

type L = 'pl' | 'en' | 'es' | 'ca';

const items = (l: L): NewsDownload[] => {
    const t = {
        pl: {
            sun: ['Słońce i księżyc (bez napisów)', 'Najprostsza kolorowanka, idealna dla najmłodszych. Format JPG.'],
            p1: ['Plakat z hasłami nr 1 (PL)', '„A my robimy swoje”, „Gramy, bo lubimy”. Format JPG.'],
            p2: ['Plakat z hasłami nr 2 (PL)', '„Gramy dzień i noc”, „Peace, love, music”. Format JPG.'],
            e1: ['Plakat z hasłami nr 1 (EN)', '„We keep doing our part”, „Because we love to play”. Format JPG.'],
            e2: ['Plakat z hasłami nr 2 (EN)', '„We play night and day”, „Love, friendship, music”. Format JPG.'],
        },
        en: {
            sun: ['Sun and moon (no text)', 'The simplest page, ideal for the youngest. JPG format.'],
            p1: ['Slogan poster no. 1 (PL)', '“A my robimy swoje”, “Gramy, bo lubimy”. JPG format.'],
            p2: ['Slogan poster no. 2 (PL)', '“Gramy dzień i noc”, “Peace, love, music”. JPG format.'],
            e1: ['Slogan poster no. 1 (EN)', '“We keep doing our part”, “Because we love to play”. JPG format.'],
            e2: ['Slogan poster no. 2 (EN)', '“We play night and day”, “Love, friendship, music”. JPG format.'],
        },
        es: {
            sun: ['Sol y luna (sin texto)', 'La más sencilla, ideal para los más pequeños. Formato JPG.'],
            p1: ['Cartel con lemas n.º 1 (PL)', '«A my robimy swoje», «Gramy, bo lubimy». Formato JPG.'],
            p2: ['Cartel con lemas n.º 2 (PL)', '«Gramy dzień i noc», «Peace, love, music». Formato JPG.'],
            e1: ['Cartel con lemas n.º 1 (EN)', '«We keep doing our part», «Because we love to play». Formato JPG.'],
            e2: ['Cartel con lemas n.º 2 (EN)', '«We play night and day», «Love, friendship, music». Formato JPG.'],
        },
        ca: {
            sun: ['Sol i lluna (sense text)', 'La més senzilla, ideal per als més petits. Format JPG.'],
            p1: ['Cartell amb lemes núm. 1 (PL)', '«A my robimy swoje», «Gramy, bo lubimy». Format JPG.'],
            p2: ['Cartell amb lemes núm. 2 (PL)', '«Gramy dzień i noc», «Peace, love, music». Format JPG.'],
            e1: ['Cartell amb lemes núm. 1 (EN)', '«We keep doing our part», «Because we love to play». Format JPG.'],
            e2: ['Cartell amb lemes núm. 2 (EN)', '«We play night and day», «Love, friendship, music». Format JPG.'],
        },
    }[l];
    return [
        { title: t.sun[0], note: t.sun[1], file: d + 'kolorowanka-3-slonce-ksiezyc.jpg' },
        { title: t.p1[0], note: t.p1[1], file: d + 'kolorowanka-1-plakat-pl.jpg' },
        { title: t.p2[0], note: t.p2[1], file: d + 'kolorowanka-2-plakat-pl.jpg' },
        { title: t.e1[0], note: t.e1[1], file: d + 'coloring-1-poster-en.jpg' },
        { title: t.e2[0], note: t.e2[1], file: d + 'coloring-2-poster-en.jpg' },
    ];
};

export const kolorowanki35: NewsSource = {
    slug: 'kolorowanki-35-final-wosp-do-pobrania-i-wydrukowania',
    date: '2026-12-28',
    coverImage: d + 'kolorowanka-3-slonce-ksiezyc.jpg',
    tags: ['35FinałWOŚP', 'Kolorowanki', 'Dzieci', 'DoPobrania', 'WOŚPBarcelona'],
    sources: [{ label: 'Materiały graficzne 35. Finału WOŚP przygotowane dla sztabów', url: 'https://www.wosp.org.pl' }],
    content: {
        pl: {
            title: 'Kolorowanki 35. Finału WOŚP do pobrania i wydrukowania: słońce, księżyc i hasła Orkiestry',
            excerpt: 'Pięć czarno-białych kolorowanek z oprawy 35. Finału: słońce i księżyc oraz plakaty pełne haseł po polsku i angielsku. Pobierz, wydrukuj, pokoloruj z dziećmi i pochwal się nami w sieci.',
            sections: [
                {
                    p: [
                        'Wśród materiałów graficznych 35. Finału, które Fundacja WOŚP przygotowała dla sztabów, jest coś, co najbardziej spodoba się dzieciom: **kolorowanki**. Pokazujemy je na stronie w całości i dajemy do pobrania. Wystarczy drukarka i kredki, flamastry albo farby.',
                        'To czarno-białe wersje tej samej oprawy, którą widać na puszkach, plakatach i w mediach społecznościowych: słońce, księżyc, gwiazdy, płatki śniegu i serce Orkiestry. Zaprojektowano je tak, żeby można je było pokolorować po swojemu, więc każda wyjdzie inna.',
                    ],
                },
                {
                    title: 'Co jest na kolorowankach?',
                    p: [
                        '**Słońce i księżyc** to najprostsza kolorowanka: jedno duże słońce z księżycem w środku i bez żadnych napisów. Dobra dla najmłodszych, bo ma duże, wyraźne pola.',
                        'Dwa **plakaty z hasłami** są dla starszych dzieci i dorosłych. Gęsto pokrywają je słońca i księżyce, płatki śniegu, gwiazdki, serduszka i napisy, między innymi „A my robimy swoje”, „Gramy, bo lubimy”, „Do końca świata i jeden dzień dłużej”, „Tu wszystko gra”, „Miłość, przyjaźń, muzyka”, „Peace, love, music”, „Dziękujemy” i „Pomaganie jest dziecinnie proste”. W rogu zobaczysz też szopa z napisem „Siema Shop – kupuj z sercem”. Każdy plakat występuje po polsku i po angielsku.',
                    ],
                },
                {
                    title: 'Pobierz kolorowanki',
                    downloads: items('pl'),
                },
                {
                    title: 'Jak z nich skorzystać?',
                    ul: [
                        '**Wydrukuj na papierze A4.** Pliki mają około 1100 pikseli szerokości, co w zupełności wystarcza do kolorowania. Najlepiej drukować na grubszym papierze, szczególnie jeśli używacie flamastrów albo farb.',
                        '**Do domu, do szkoły, do przedszkola.** Kolorowanki sprawdzą się na lekcjach, w sobotnich szkołach polskich, na urodzinach i na rodzinnym popołudniu. Mogą też być pretekstem, by opowiedzieć dzieciom, czym jest WOŚP i dlaczego w styczniu gramy.',
                        '**Pochwal się.** Zrób zdjęcie gotowej pracy, dodaj **#wosp2027** i oznacz nas na Facebooku lub Instagramie. Chętnie zobaczymy, jak wygląda Twoje słońce i jaki kolor ma Twój księżyc.',
                    ],
                },
                {
                    title: 'A dlaczego słońce i księżyc?',
                    p: [
                        'Według Fundacji słońce i księżyc przypominają, że Orkiestra gra w dzień i w nocy, a lekarze i pielęgniarki czuwają nad najmłodszymi pacjentami całą dobę. Więcej o symbolice tegorocznych grafik piszemy w osobnym artykule. Dla dzieci wystarczy prostsze wyjaśnienie: słońce świeci w dzień, księżyc w nocy, a Orkiestra gra zawsze.',
                    ],
                    cta: { label: 'Co znaczy szata graficzna 35. Finału', href: '/news/nowa-szata-graficzna-35-finalu-wosp-2027-i-szukamy-sponsorow' },
                },
                {
                    p: [
                        'Gramy 31 stycznia 2027 roku jako sztab nr 6516. Jeśli chcesz zagrać z nami, zapisz się na wolontariat albo napisz na sztab@wospbarcelona.org.',
                    ],
                    cta: { label: 'Zapisy na wolontariat 35. Finału', href: '/news/wolontariusze-35-finalu-wosp-zapisy-barcelona' },
                },
            ],
        },
        en: {
            title: 'Colouring pages of the 35th WOŚP Finale to download and print: sun, moon and the Orchestra\'s slogans',
            excerpt: 'Five black-and-white colouring pages from the look of the 35th Finale: sun and moon, plus posters full of slogans in Polish and English. Download, print, colour in with the kids and show us your work online.',
            sections: [
                {
                    p: [
                        'Among the graphic materials of the 35th Finale that the WOŚP Foundation prepared for staffs there is something kids will like best: **colouring pages**. We show them in full on the site and offer them for download. All you need is a printer and crayons, markers or paints.',
                        'They are black-and-white versions of the same look you see on the collection tins, posters and social media: sun, moon, stars, snowflakes and the Orchestra\'s heart. They are designed to be coloured your own way, so each one will turn out different.',
                    ],
                },
                {
                    title: 'What is on the pages?',
                    p: [
                        '**Sun and moon** is the simplest page: one large sun with a moon in the middle and no text at all. Good for the youngest, because it has large, clear areas.',
                        'The two **slogan posters** are for older kids and adults. They are densely covered with suns and moons, snowflakes, stars, little hearts and lettering such as “We keep doing our part”, “Because we love to play”, “\'Til the end of the world and a day longer”, “We\'re all in tune!”, “Love, friendship, music” and “Let\'s play!”. In the corner you will also spot a raccoon with the words “Siema Shop – buy with heart”. Each poster comes in Polish and in English.',
                    ],
                },
                {
                    title: 'Download the colouring pages',
                    downloads: items('en'),
                },
                {
                    title: 'How to use them',
                    ul: [
                        '**Print on A4 paper.** The files are about 1,100 pixels wide, which is plenty for colouring. Thicker paper works best, especially if you use markers or paints.',
                        '**At home, at school, at nursery.** The pages work in lessons, at Saturday Polish schools, at birthday parties and on a family afternoon. They can also be a pretext to tell children what WOŚP is and why we play in January.',
                        '**Show off.** Take a photo of the finished work, add **#wosp2027** and tag us on Facebook or Instagram. We would love to see what your sun looks like and what colour your moon is.',
                    ],
                },
                {
                    title: 'And why the sun and the moon?',
                    p: [
                        'According to the Foundation the sun and moon remind us that the Orchestra plays day and night, and that doctors and nurses watch over the youngest patients around the clock. We write more about the symbolism of this year\'s graphics in a separate article. For children a simpler explanation is enough: the sun shines by day, the moon by night, and the Orchestra always plays.',
                    ],
                    cta: { label: 'What the look of the 35th Finale means', href: '/news/nowa-szata-graficzna-35-finalu-wosp-2027-i-szukamy-sponsorow' },
                },
                {
                    p: [
                        'We play on 31 January 2027 as staff no. 6516. If you want to play with us, sign up as a volunteer or write to sztab@wospbarcelona.org.',
                    ],
                    cta: { label: 'Volunteer sign-up for the 35th Finale', href: '/news/wolontariusze-35-finalu-wosp-zapisy-barcelona' },
                },
            ],
        },
        es: {
            title: 'Dibujos para colorear del 35.º Final de WOŚP para descargar e imprimir: sol, luna y los lemas de la Orquesta',
            excerpt: 'Cinco dibujos en blanco y negro de la imagen del 35.º Final: sol y luna, y carteles llenos de lemas en polaco e inglés. Descarga, imprime, colorea con los niños y enséñanos tu obra en las redes.',
            sections: [
                {
                    p: [
                        'Entre los materiales gráficos del 35.º Final que la Fundación WOŚP ha preparado para los equipos hay algo que gustará mucho a los niños: **dibujos para colorear**. Los mostramos enteros en la web y los ofrecemos para descargar. Solo necesitas una impresora y lápices, rotuladores o pinturas.',
                        'Son versiones en blanco y negro de la misma imagen que se ve en las huchas, los carteles y las redes sociales: sol, luna, estrellas, copos de nieve y el corazón de la Orquesta. Están pensados para colorearse a tu manera, así que cada uno saldrá distinto.',
                    ],
                },
                {
                    title: '¿Qué hay en los dibujos?',
                    p: [
                        '**Sol y luna** es el más sencillo: un gran sol con una luna en el centro y sin ningún texto. Bueno para los más pequeños, porque tiene zonas grandes y claras.',
                        'Los dos **carteles con lemas** son para niños mayores y adultos. Están cubiertos de soles y lunas, copos de nieve, estrellas, corazoncitos y letras como «We keep doing our part», «Because we love to play», «\'Til the end of the world and a day longer», «We\'re all in tune!», «Love, friendship, music» y «Let\'s play!». En una esquina verás también un mapache con el texto «Siema Shop – compra con corazón». Cada cartel está en polaco y en inglés.',
                    ],
                },
                {
                    title: 'Descarga los dibujos',
                    downloads: items('es'),
                },
                {
                    title: 'Cómo usarlos',
                    ul: [
                        '**Imprime en papel A4.** Los archivos tienen unos 1100 píxeles de ancho, más que suficiente para colorear. Funciona mejor con papel más grueso, sobre todo si usas rotuladores o pintura.',
                        '**En casa, en el cole, en la guardería.** Sirven en clase, en escuelas polacas de sábado, en cumpleaños y en una tarde en familia. También pueden ser un pretexto para contar a los niños qué es WOŚP y por qué tocamos en enero.',
                        '**Enséñalo.** Haz una foto del trabajo terminado, añade **#wosp2027** y etiquétanos en Facebook o Instagram. Nos encantará ver cómo es tu sol y de qué color es tu luna.',
                    ],
                },
                {
                    title: '¿Y por qué el sol y la luna?',
                    p: [
                        'Según la Fundación, el sol y la luna recuerdan que la Orquesta toca de día y de noche y que médicos y enfermeras velan por los pacientes más pequeños las 24 horas. Escribimos más sobre el simbolismo de los gráficos de este año en otro artículo. Para los niños basta una explicación más simple: el sol brilla de día, la luna de noche y la Orquesta siempre toca.',
                    ],
                    cta: { label: 'Qué significa la imagen del 35.º Final', href: '/news/nowa-szata-graficzna-35-finalu-wosp-2027-i-szukamy-sponsorow' },
                },
                {
                    p: [
                        'Tocamos el 31 de enero de 2027 como equipo n.º 6516. Si quieres tocar con nosotros, apúntate como voluntario o escribe a sztab@wospbarcelona.org.',
                    ],
                    cta: { label: 'Inscripción de voluntarios para el 35.º Final', href: '/news/wolontariusze-35-finalu-wosp-zapisy-barcelona' },
                },
            ],
        },
        ca: {
            title: 'Dibuixos per pintar del 35è Final de WOŚP per descarregar i imprimir: sol, lluna i els lemes de l\'Orquestra',
            excerpt: 'Cinc dibuixos en blanc i negre de la imatge del 35è Final: sol i lluna, i cartells plens de lemes en polonès i anglès. Descarrega, imprimeix, pinta amb els nens i ensenya\'ns la teva obra a les xarxes.',
            sections: [
                {
                    p: [
                        'Entre els materials gràfics del 35è Final que la Fundació WOŚP ha preparat per als equips hi ha una cosa que agradarà molt als infants: **dibuixos per pintar**. Els mostrem sencers al web i els oferim per descarregar. Només cal una impressora i llapis, retoladors o pintures.',
                        'Són versions en blanc i negre de la mateixa imatge que es veu a les guardioles, els cartells i les xarxes socials: sol, lluna, estrelles, flocs de neu i el cor de l\'Orquestra. Estan pensats per pintar-se a la teva manera, així que cadascun quedarà diferent.',
                    ],
                },
                {
                    title: 'Què hi ha als dibuixos?',
                    p: [
                        '**Sol i lluna** és el més senzill: un gran sol amb una lluna al centre i sense cap text. Bo per als més petits, perquè té zones grans i clares.',
                        'Els dos **cartells amb lemes** són per a infants més grans i adults. Estan coberts de sols i llunes, flocs de neu, estrelles, cors petits i lletres com «We keep doing our part», «Because we love to play», «\'Til the end of the world and a day longer», «We\'re all in tune!», «Love, friendship, music» i «Let\'s play!». En una cantonada també veuràs un ós rentador amb el text «Siema Shop – compra amb cor». Cada cartell és en polonès i en anglès.',
                    ],
                },
                {
                    title: 'Descarrega els dibuixos',
                    downloads: items('ca'),
                },
                {
                    title: 'Com fer-los servir',
                    ul: [
                        '**Imprimeix en paper A4.** Els fitxers tenen uns 1.100 píxels d\'amplada, més que suficient per pintar. Funciona millor amb paper més gruixut, sobretot si fas servir retoladors o pintura.',
                        '**A casa, a l\'escola, a la llar d\'infants.** Serveixen a classe, a escoles poloneses de dissabte, a aniversaris i en una tarda en família. També poden ser un pretext per explicar als infants què és WOŚP i per què toquem al gener.',
                        '**Ensenya-ho.** Fes una foto de la feina acabada, afegeix **#wosp2027** i etiqueta\'ns a Facebook o Instagram. Ens encantarà veure com és el teu sol i de quin color és la teva lluna.',
                    ],
                },
                {
                    title: 'I per què el sol i la lluna?',
                    p: [
                        'Segons la Fundació, el sol i la lluna recorden que l\'Orquestra toca de dia i de nit i que metges i infermeres vetllen pels pacients més petits les 24 hores. Escrivim més sobre el simbolisme dels gràfics d\'enguany en un altre article. Per als infants n\'hi ha prou amb una explicació més simple: el sol brilla de dia, la lluna de nit i l\'Orquestra sempre toca.',
                    ],
                    cta: { label: 'Què significa la imatge del 35è Final', href: '/news/nowa-szata-graficzna-35-finalu-wosp-2027-i-szukamy-sponsorow' },
                },
                {
                    p: [
                        'Toquem el 31 de gener de 2027 com a equip núm. 6516. Si vols tocar amb nosaltres, apunta\'t com a voluntari o escriu a sztab@wospbarcelona.org.',
                    ],
                    cta: { label: 'Inscripció de voluntaris per al 35è Final', href: '/news/wolontariusze-35-finalu-wosp-zapisy-barcelona' },
                },
            ],
        },
    },
};
