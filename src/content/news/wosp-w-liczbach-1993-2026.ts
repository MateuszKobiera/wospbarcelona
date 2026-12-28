import type { NewsSource } from './_shared';

export const wospWLiczbach: NewsSource = {
    slug: 'orkiestra-w-liczbach-od-3-7-mln-zl-w-1993-do-263-mln-w-2026',
    date: '2027-01-03',
    coverImage: '/images/33-final/DSCF7324.jpg',
    tags: ['WOŚP', 'Ciekawostki', 'Historia', 'Liczby', 'WOŚPBarcelona'],
    sources: [
        { label: 'Fundacja WOŚP – historia', url: 'https://www.wosp.org.pl/fundacja/historia' },
        { label: 'Wrocław.pl – finały rok po roku', url: 'https://www.wroclaw.pl/dla-mieszkanca/ile-zebrala-wosp-2026-wszystki-finaly-rok-po-roku' },
        { label: 'TVN24 – wynik 34. Finału (30.03.2026)', url: 'https://tvn24.pl/polska/ile-zebrano-na-wosp-w-2026-jerzy-owsiak-podal-kwote-st8973346' },
        { label: 'Demagog – jak działa WOŚP', url: 'https://demagog.org.pl/fake_news/wosp-zarabia-dzierzawiac-sprzet-medyczny-szpitalom-wyjasniamy/' },
    ],
    content: {
        pl: {
            title: 'Orkiestra w liczbach: od 3,7 mln zł w 1993 roku do 263 mln zł w 2026',
            excerpt: 'Pierwszy Finał zebrał niecałe cztery miliony złotych, ostatni ponad 263 miliony. Ale najciekawsze liczby WOŚP to te mniej oczywiste: różnica między kwotą z wieczoru Finału a wynikiem ostatecznym, 88 sztabów za granicą i rok, w którym nasz sztab pobił własny rekord.',
            sections: [
                {
                    p: [
                        'Do 35. Finału zostały dwadzieścia osiem dni. Jak zwykle w takich chwilach zaglądamy do statystyk, bo historia Orkiestry opowiedziana liczbami jest zaskakująco ciekawa. Wybraliśmy te, które zapadają w pamięć.',
                    ],
                },
                {
                    stats: [{ value: '3,7 mln zł', label: 'pierwszy Finał, 1993' }, { value: '263,5 mln zł', label: '34. Finał, 2026' }, { value: '2,6 mld zł', label: 'zebrane w 33 Finałach' }, { value: '81 000', label: 'kupionych urządzeń medycznych' }, { value: '1670', label: 'sztabów, w tym 88 za granicą' }, { value: '120 000', label: 'wolontariuszy w 34. Finale' }],
                },
                {
                    title: '3 773 443,38 zł: od tego się zaczęło',
                    highlight: { value: '3 773 443,38 zł', label: 'wynik pierwszego Finału WOŚP, 3 stycznia 1993 roku' },
                    p: [
                        'Pierwszy Finał odbył się **3 stycznia 1993 roku** i dotyczył ratowania dzieci z chorobami serca. Kilka tygodni później, 2 marca 1993, zarejestrowano Fundację WOŚP. Wśród założycieli byli Jerzy Owsiak, Lidia Niedźwiedzka-Owsiak i kardiochirurg prof. Bohdan Maruszewski.',
                        'Ostatni, 34. Finał zakończył się wynikiem **263 477 929,83 zł**. To prawie siedemdziesiąt razy więcej niż na początku, a każdy kolejny Finał zaczynał od zera i od nowa przekonywał ludzi, że warto.',
                    ],
                },
                {
                    title: 'Kwota z wieczoru Finału to dopiero początek',
                    p: [
                        'To jedna z najciekawszych rzeczy w statystykach Orkiestry. Licznik, który widzimy w wieczór Finału, pokazuje tzw. kwotę deklarowaną. Wynik ostateczny jest ogłaszany po dwóch miesiącach, kiedy przeliczone są wszystkie puszki, opłacone aukcje i zaksięgowane przelewy.',
                        'Kwoty deklarowane pochodzą ze stanu licznika w wieczór Finału, wyniki ostateczne z oficjalnych ogłoszeń Orkiestry. W 2026 roku licznik pobił rekord, ale ostateczna kwota była niższa niż rok wcześniej (289 068 047,77 zł).',
                    ],
                    bars: { legend: ['Kwota w wieczór Finału', 'Wynik ostateczny'], rows: [{ label: '2023 (31. Finał)', a: 154.6, b: 243.3, aText: '154,6 mln zł', bText: '243,3 mln zł' }, { label: '2024 (32. Finał)', a: 175.4, b: 281.9, aText: '175,4 mln zł', bText: '281,9 mln zł' }, { label: '2025 (33. Finał)', a: 178.5, b: 289.1, aText: '178,5 mln zł', bText: '289,1 mln zł' }, { label: '2026 (34. Finał)', a: 183.2, b: 263.5, aText: '183,2 mln zł', bText: '263,5 mln zł' }] },
                    ul: [
                        'W 2025 roku kwota deklarowana wynosiła około **178,5 mln zł**, a wynik ostateczny ponad **289 mln zł**. Różnica to ponad 110 milionów.',
                        'W 2026 roku licznik pokazał **183 231 782 zł**, a ostateczny wynik wyniósł **263 477 929,83 zł**. Różnica to ponad 80 milionów.',
                    ],
                    image: { src: '/images/33-final/DSCF7318.jpg', alt: 'Wolontariusze i goście 33. Finału w Barcelonie, najlepszego w historii naszego sztabu.', caption: 'Wolontariusze i goście 33. Finału w Barcelonie, najlepszego w historii naszego sztabu. Fot. Hela Staniszewska.' },
                },
                {
                    title: 'Sto milionów, a potem prawie trzysta',
                    highlight: { value: '289 068 047,77 zł', label: 'rekordowy wynik ostateczny: 33. Finał, 2025' },
                    p: ['Pierwszy raz granicę **100 milionów złotych** kwota z wieczoru Finału przekroczyła w 2020 roku: licznik pokazał wtedy 115 362 894 zł. Pięć lat później wynik ostateczny zbliżył się do 290 milionów. Ostatni rekord należy do 33. Finału.'],
                },
                {
                    title: 'Najstarszy i najmłodszy wolontariusz',
                    stats: [{ value: '96 lat', label: 'najstarszy wolontariusz 31. Finału' }, { value: '27 dni', label: 'najmłodszy wolontariusz 31. Finału' }],
                    p: ['Orkiestra nie ma ograniczeń wiekowych. W 2023 roku najstarszy kwestarz miał 96 lat, a najmłodszy zaledwie 27 dni (oczywiście na rękach opiekunów). W 2025 roku sztabów było 1687, w tym 94 w 24 krajach świata.'],
                },
                {
                    title: '1670 sztabów, w tym 88 za granicą',
                    p: [
                        'W 34. Finale grało **1670 sztabów** i około **120 000 wolontariuszy**. Aż 88 sztabów działało za granicą, od Irlandii po kraje, w których mieszka duża Polonia. Nasz barceloński sztab jest jednym z nich. Dla wielu osób poza Polską to pierwszy kontakt z ideą, w której tysiące ludzi zbiera pieniądze na wspólny cel.',
                    ],
                },
                {
                    title: '81 000 urządzeń i jedno serduszko',
                    p: [
                        'Przez 33 Finały Orkiestra zebrała blisko **2,6 miliarda złotych** i kupiła prawie **81 tysięcy urządzeń medycznych**. Każde z nich oznaczone jest czerwonym serduszkiem, a to, że sprzęt jest darowizną, a nie dzierżawą, potwierdził serwis Demagog.',
                        'Ciekawostką jest to, że najdroższym przedmiotem każdego Finału jest właśnie złote serduszko. W 34. Finale wylicytowano je za **1 015 000 zł**.',
                    ],
                },
                {
                    title: 'A nasz sztab?',
                    p: [
                        'Podczas 33. Finału zebraliśmy **13 881,91 €**. To nasz najlepszy wynik w historii. Rok później, w Espacio 88, zebraliśmy **12 408 €** na zdrowe brzuszki naszych dzieci. Liczby są podobne, a to znaczy jedno: na Finał w Barcelonie można liczyć każdego roku, niezależnie od hasła i od miejsca.',
                        'Kolejny wynik napiszemy razem 31 stycznia 2027 roku. Tym razem gramy dla noworodków, a liczba, która najbardziej nas interesuje, nie ma jeszcze cyfr: ile dzieci dzięki Wam dostanie szansę.',
                    ],
                    cta: { label: 'Jak działa WOŚP: skąd pieniądze i gdzie trafia sprzęt', href: '/news/jak-dziala-wosp-skad-pieniadze-i-gdzie-trafia-sprzet' },
                },
            ],
        },
        en: {
            title: 'The Orchestra in numbers: from PLN 3.7 million in 1993 to PLN 263 million in 2026',
            excerpt: 'The first Finale raised just under four million zloty, the latest over 263 million. But the most interesting WOŚP numbers are the less obvious ones: the gap between the amount on Finale night and the final result, 88 teams abroad and the year our team broke its own record.',
            sections: [
                {
                    p: [
                        'There are twenty-eight days left until the 35th Finale. As always at such moments we look into the statistics, because the history of the Orchestra told in numbers is surprisingly interesting. We have chosen the ones that stay in the memory.',
                    ],
                },
                {
                    stats: [{ value: 'PLN 3.7 m', label: 'first Finale, 1993' }, { value: 'PLN 263.5 m', label: '34th Finale, 2026' }, { value: 'PLN 2.6 bn', label: 'raised over 33 Finales' }, { value: '81,000', label: 'medical devices bought' }, { value: '1,670', label: 'teams, 88 of them abroad' }, { value: '120,000', label: 'volunteers in the 34th Finale' }],
                },
                {
                    title: 'PLN 3,773,443.38: where it all began',
                    highlight: { value: 'PLN 3,773,443.38', label: 'the result of the first WOŚP Finale, 3 January 1993' },
                    p: [
                        'The first Finale took place on **3 January 1993** and was about saving children with heart disease. A few weeks later, on 2 March 1993, the WOŚP Foundation was registered. Its founders included Jerzy Owsiak, Lidia Niedźwiedzka-Owsiak and the cardiac surgeon Prof. Bohdan Maruszewski.',
                        'The latest, 34th Finale ended with a result of **PLN 263,477,929.83**. That is almost seventy times more than at the start, and every Finale began from zero and convinced people anew that it was worth it.',
                    ],
                },
                {
                    title: 'The amount on Finale night is only the beginning',
                    p: [
                        'This is one of the most interesting things in the Orchestra\'s statistics. The counter we see on Finale night shows the so-called declared amount. The final result is announced after two months, when all the tins have been counted, the auctions paid and the transfers booked.',
                        'Declared amounts come from the counter on Finale night, final results from the Orchestra\'s official announcements. In 2026 the counter set a record, but the final amount was lower than the year before (PLN 289,068,047.77).',
                    ],
                    bars: { legend: ['Amount on Finale night', 'Final result'], rows: [{ label: '2023 (31st Finale)', a: 154.6, b: 243.3, aText: 'PLN 154.6 m', bText: 'PLN 243.3 m' }, { label: '2024 (32nd Finale)', a: 175.4, b: 281.9, aText: 'PLN 175.4 m', bText: 'PLN 281.9 m' }, { label: '2025 (33rd Finale)', a: 178.5, b: 289.1, aText: 'PLN 178.5 m', bText: 'PLN 289.1 m' }, { label: '2026 (34th Finale)', a: 183.2, b: 263.5, aText: 'PLN 183.2 m', bText: 'PLN 263.5 m' }] },
                    ul: [
                        'In 2025 the declared amount was about **PLN 178.5 million**, and the final result over **PLN 289 million**. The difference is over 110 million.',
                        'In 2026 the counter showed **PLN 183,231,782**, and the final result was **PLN 263,477,929.83**. The difference is over 80 million.',
                    ],
                    image: { src: '/images/33-final/DSCF7318.jpg', alt: 'Volunteers and guests of the 33rd Finale in Barcelona, the best in our team\'s history.', caption: 'Volunteers and guests of the 33rd Finale in Barcelona, the best in our team\'s history. Photo: Hela Staniszewska.' },
                },
                {
                    title: 'One hundred million, then almost three hundred',
                    highlight: { value: 'PLN 289,068,047.77', label: 'record final result: 33rd Finale, 2025' },
                    p: ['The amount on Finale night first crossed **100 million zloty** in 2020, when the counter showed PLN 115,362,894. Five years later the final result came close to 290 million. The latest record belongs to the 33rd Finale.'],
                },
                {
                    title: 'The oldest and the youngest volunteer',
                    stats: [{ value: '96 years', label: 'oldest volunteer of the 31st Finale' }, { value: '27 days', label: 'youngest volunteer of the 31st Finale' }],
                    p: ['The Orchestra has no age limits. In 2023 the oldest collector was 96 and the youngest only 27 days old (in the arms of their carers, of course). In 2025 there were 1,687 teams, 94 of them in 24 countries around the world.'],
                },
                {
                    title: '1,670 teams, 88 of them abroad',
                    p: [
                        'The 34th Finale was played by **1,670 teams** and about **120,000 volunteers**. As many as 88 teams worked abroad, from Ireland to countries with a large Polish community. Our Barcelona team is one of them. For many people outside Poland it is the first contact with the idea of thousands of people raising money for a common goal.',
                    ],
                },
                {
                    title: '81,000 devices and one heart',
                    p: [
                        'Over 33 Finales the Orchestra raised nearly **PLN 2.6 billion** and bought almost **81 thousand medical devices**. Each is marked with a red heart, and the fact that the equipment is a donation, not a lease, was confirmed by the fact-checking service Demagog.',
                        'An interesting detail is that the most expensive item of every Finale is the golden heart. At the 34th Finale it was auctioned for **PLN 1,015,000**.',
                    ],
                },
                {
                    title: 'And our team?',
                    p: [
                        'At the 33rd Finale we raised **€13,881.91**. That is our best result ever. A year later, at Espacio 88, we raised **€12,408** for the healthy tummies of our children. The numbers are similar, and that means one thing: the Barcelona Finale can be counted on every year, regardless of the slogan and the venue.',
                        'We will write the next result together on 31 January 2027. This time we play for newborns, and the number that interests us most has no digits yet: how many children will get a chance thanks to you.',
                    ],
                    cta: { label: 'How WOŚP works: where the money comes from and where the equipment goes', href: '/news/jak-dziala-wosp-skad-pieniadze-i-gdzie-trafia-sprzet' },
                },
            ],
        },
        es: {
            title: 'La Orquesta en cifras: de 3,7 millones de PLN en 1993 a 263 millones en 2026',
            excerpt: 'La primera Final recaudó menos de cuatro millones de eslotis, la última más de 263 millones. Pero las cifras más interesantes de WOŚP son las menos evidentes: la diferencia entre la cantidad de la noche de la Final y el resultado definitivo, 88 equipos en el extranjero y el año en que nuestro equipo batió su propio récord.',
            sections: [
                {
                    p: [
                        'Faltan veintiocho días para la 35.ª Final. Como siempre en estos momentos, echamos un vistazo a las estadísticas, porque la historia de la Orquesta contada con números es sorprendentemente interesante. Hemos elegido las que se quedan en la memoria.',
                    ],
                },
                {
                    stats: [{ value: '3,7 M PLN', label: 'primera Final, 1993' }, { value: '263,5 M PLN', label: '34.ª Final, 2026' }, { value: '2.600 M PLN', label: 'recaudados en 33 Finales' }, { value: '81.000', label: 'aparatos médicos comprados' }, { value: '1.670', label: 'equipos, 88 en el extranjero' }, { value: '120.000', label: 'voluntarios en la 34.ª Final' }],
                },
                {
                    title: '3.773.443,38 PLN: así empezó todo',
                    highlight: { value: '3.773.443,38 PLN', label: 'resultado de la primera Final de WOŚP, 3 de enero de 1993' },
                    p: [
                        'La primera Final se celebró el **3 de enero de 1993** y estuvo dedicada a salvar a niños con enfermedades del corazón. Unas semanas después, el 2 de marzo de 1993, se registró la Fundación WOŚP. Entre sus fundadores estaban Jerzy Owsiak, Lidia Niedźwiedzka-Owsiak y el cirujano cardíaco prof. Bohdan Maruszewski.',
                        'La última, la 34.ª Final, terminó con un resultado de **263.477.929,83 PLN**. Es casi setenta veces más que al principio, y cada Final empezó desde cero y volvió a convencer a la gente de que merecía la pena.',
                    ],
                },
                {
                    title: 'La cantidad de la noche de la Final es solo el principio',
                    p: [
                        'Es una de las cosas más interesantes de las estadísticas de la Orquesta. El contador que vemos la noche de la Final muestra la llamada cantidad declarada. El resultado definitivo se anuncia al cabo de dos meses, cuando se han contado todas las huchas, pagado las subastas y contabilizado las transferencias.',
                        'Las cantidades declaradas son las del contador la noche de la Final y los resultados definitivos, los de los anuncios oficiales de la Orquesta. En 2026 el contador marcó un récord, pero la cantidad final fue inferior a la del año anterior (289.068.047,77 PLN).',
                    ],
                    bars: { legend: ['Cantidad la noche de la Final', 'Resultado definitivo'], rows: [{ label: '2023 (31.ª Final)', a: 154.6, b: 243.3, aText: '154,6 M PLN', bText: '243,3 M PLN' }, { label: '2024 (32.ª Final)', a: 175.4, b: 281.9, aText: '175,4 M PLN', bText: '281,9 M PLN' }, { label: '2025 (33.ª Final)', a: 178.5, b: 289.1, aText: '178,5 M PLN', bText: '289,1 M PLN' }, { label: '2026 (34.ª Final)', a: 183.2, b: 263.5, aText: '183,2 M PLN', bText: '263,5 M PLN' }] },
                    ul: [
                        'En 2025, la cantidad declarada era de unos **178,5 millones de PLN** y el resultado final superó los **289 millones de PLN**. La diferencia es de más de 110 millones.',
                        'En 2026, el contador mostró **183.231.782 PLN** y el resultado final fue de **263.477.929,83 PLN**. La diferencia es de más de 80 millones.',
                    ],
                    image: { src: '/images/33-final/DSCF7318.jpg', alt: 'Voluntarios e invitados de la 33.ª Final en Barcelona, la mejor de la historia de nuestro equipo.', caption: 'Voluntarios e invitados de la 33.ª Final en Barcelona, la mejor de la historia de nuestro equipo. Foto: Hela Staniszewska.' },
                },
                {
                    title: 'Cien millones y luego casi trescientos',
                    highlight: { value: '289.068.047,77 PLN', label: 'resultado definitivo récord: 33.ª Final, 2025' },
                    p: ['La cantidad de la noche de la Final superó por primera vez los **100 millones de eslotis** en 2020, cuando el contador marcó 115.362.894 PLN. Cinco años después, el resultado definitivo se acercó a los 290 millones. El último récord pertenece a la 33.ª Final.'],
                },
                {
                    title: 'La voluntaria más veterana y el más joven',
                    stats: [{ value: '96 años', label: 'voluntario de más edad de la 31.ª Final' }, { value: '27 días', label: 'voluntario más joven de la 31.ª Final' }],
                    p: ['La Orquesta no tiene límite de edad. En 2023 el cuestor de más edad tenía 96 años y el más joven solo 27 días (en brazos de sus cuidadores, por supuesto). En 2025 hubo 1.687 equipos, 94 de ellos en 24 países del mundo.'],
                },
                {
                    title: '1.670 equipos, 88 de ellos en el extranjero',
                    p: [
                        'En la 34.ª Final tocaron **1.670 equipos** y unos **120.000 voluntarios**. Hasta 88 equipos trabajaron en el extranjero, desde Irlanda hasta países con una gran comunidad polaca. Nuestro equipo de Barcelona es uno de ellos. Para mucha gente fuera de Polonia es el primer contacto con la idea de miles de personas recaudando dinero para un objetivo común.',
                    ],
                },
                {
                    title: '81.000 aparatos y un corazón',
                    p: [
                        'A lo largo de 33 Finales, la Orquesta recaudó cerca de **2.600 millones de PLN** y compró casi **81.000 aparatos médicos**. Cada uno lleva un corazón rojo, y que el equipo es una donación y no un alquiler lo confirmó la verificación del servicio Demagog.',
                        'Un detalle curioso es que el objeto más caro de cada Final es precisamente el corazón de oro. En la 34.ª Final se subastó por **1.015.000 PLN**.',
                    ],
                },
                {
                    title: '¿Y nuestro equipo?',
                    p: [
                        'En la 33.ª Final recaudamos **13.881,91 €**. Es nuestro mejor resultado de la historia. Un año después, en Espacio 88, recaudamos **12.408 €** para las barriguitas sanas de nuestros niños. Las cifras son parecidas, y eso significa una cosa: con la Final de Barcelona se puede contar cada año, sea cual sea el lema y el lugar.',
                        'El próximo resultado lo escribiremos juntos el 31 de enero de 2027. Esta vez tocamos para los recién nacidos, y la cifra que más nos interesa todavía no tiene números: cuántos niños tendrán una oportunidad gracias a vosotros.',
                    ],
                    cta: { label: 'Cómo funciona WOŚP: de dónde viene el dinero y adónde va el equipamiento', href: '/news/jak-dziala-wosp-skad-pieniadze-i-gdzie-trafia-sprzet' },
                },
            ],
        },
        ca: {
            title: 'L\'Orquestra en xifres: de 3,7 milions de PLN el 1993 a 263 milions el 2026',
            excerpt: 'La primera Final va recaptar menys de quatre milions de zlotys, l\'última més de 263 milions. Però les xifres més interessants de WOŚP són les menys òbvies: la diferència entre la quantitat de la nit de la Final i el resultat definitiu, 88 equips a l\'estranger i l\'any en què el nostre equip va batre el seu propi rècord.',
            sections: [
                {
                    p: [
                        'Falten vint-i-vuit dies per a la 35a Final. Com sempre en aquests moments, donem un cop d\'ull a les estadístiques, perquè la història de l\'Orquestra explicada amb números és sorprenentment interessant. Hem triat les que es queden a la memòria.',
                    ],
                },
                {
                    stats: [{ value: '3,7 M PLN', label: 'primera Final, 1993' }, { value: '263,5 M PLN', label: '34a Final, 2026' }, { value: '2.600 M PLN', label: 'recollits en 33 Finals' }, { value: '81.000', label: 'aparells mèdics comprats' }, { value: '1.670', label: 'equips, 88 a l\'estranger' }, { value: '120.000', label: 'voluntaris a la 34a Final' }],
                },
                {
                    title: '3.773.443,38 PLN: així va començar tot',
                    highlight: { value: '3.773.443,38 PLN', label: 'resultat de la primera Final de WOŚP, 3 de gener de 1993' },
                    p: [
                        'La primera Final es va fer el **3 de gener de 1993** i va estar dedicada a salvar nens amb malalties del cor. Unes setmanes després, el 2 de març de 1993, es va registrar la Fundació WOŚP. Entre els fundadors hi havia Jerzy Owsiak, Lidia Niedźwiedzka-Owsiak i el cirurgià cardíac prof. Bohdan Maruszewski.',
                        'L\'última, la 34a Final, va acabar amb un resultat de **263.477.929,83 PLN**. És gairebé setanta vegades més que al principi, i cada Final va començar des de zero i va tornar a convèncer la gent que valia la pena.',
                    ],
                },
                {
                    title: 'La quantitat de la nit de la Final és només el principi',
                    p: [
                        'És una de les coses més interessants de les estadístiques de l\'Orquestra. El comptador que veiem la nit de la Final mostra l\'anomenada quantitat declarada. El resultat definitiu s\'anuncia al cap de dos mesos, quan s\'han comptat totes les guardioles, pagat les subhastes i comptabilitzat les transferències.',
                        'Les quantitats declarades són les del comptador la nit de la Final i els resultats definitius, els dels anuncis oficials de l\'Orquestra. El 2026 el comptador va marcar un rècord, però la quantitat final va ser inferior a la de l\'any anterior (289.068.047,77 PLN).',
                    ],
                    bars: { legend: ['Quantitat la nit de la Final', 'Resultat definitiu'], rows: [{ label: '2023 (31a Final)', a: 154.6, b: 243.3, aText: '154,6 M PLN', bText: '243,3 M PLN' }, { label: '2024 (32a Final)', a: 175.4, b: 281.9, aText: '175,4 M PLN', bText: '281,9 M PLN' }, { label: '2025 (33a Final)', a: 178.5, b: 289.1, aText: '178,5 M PLN', bText: '289,1 M PLN' }, { label: '2026 (34a Final)', a: 183.2, b: 263.5, aText: '183,2 M PLN', bText: '263,5 M PLN' }] },
                    ul: [
                        'El 2025, la quantitat declarada era d\'uns **178,5 milions de PLN** i el resultat final va superar els **289 milions de PLN**. La diferència és de més de 110 milions.',
                        'El 2026, el comptador va mostrar **183.231.782 PLN** i el resultat final va ser de **263.477.929,83 PLN**. La diferència és de més de 80 milions.',
                    ],
                    image: { src: '/images/33-final/DSCF7318.jpg', alt: 'Voluntaris i convidats de la 33a Final a Barcelona, la millor de la història del nostre equip.', caption: 'Voluntaris i convidats de la 33a Final a Barcelona, la millor de la història del nostre equip. Foto: Hela Staniszewska.' },
                },
                {
                    title: 'Cent milions i després gairebé tres-cents',
                    highlight: { value: '289.068.047,77 PLN', label: 'resultat definitiu rècord: 33a Final, 2025' },
                    p: ['La quantitat de la nit de la Final va superar per primera vegada els **100 milions de zlotys** el 2020, quan el comptador va marcar 115.362.894 PLN. Cinc anys després, el resultat definitiu es va acostar als 290 milions. L\'últim rècord és de la 33a Final.'],
                },
                {
                    title: 'El voluntari més veterà i el més jove',
                    stats: [{ value: '96 anys', label: 'voluntari de més edat de la 31a Final' }, { value: '27 dies', label: 'voluntari més jove de la 31a Final' }],
                    p: ['L\'Orquestra no té límit d\'edat. El 2023 el captaire de més edat tenia 96 anys i el més jove només 27 dies (en braços dels seus cuidadors, és clar). El 2025 hi va haver 1.687 equips, 94 dels quals a 24 països del món.'],
                },
                {
                    title: '1.670 equips, 88 dels quals a l\'estranger',
                    p: [
                        'A la 34a Final van tocar **1.670 equips** i uns **120.000 voluntaris**. Fins a 88 equips van treballar a l\'estranger, des d\'Irlanda fins a països amb una gran comunitat polonesa. El nostre equip de Barcelona n\'és un. Per a molta gent fora de Polònia és el primer contacte amb la idea de milers de persones recollint diners per a un objectiu comú.',
                    ],
                },
                {
                    title: '81.000 aparells i un cor',
                    p: [
                        'Al llarg de 33 Finals, l\'Orquestra va recaptar prop de **2.600 milions de PLN** i va comprar gairebé **81.000 aparells mèdics**. Cadascun porta un cor vermell, i que l\'equip és una donació i no un lloguer ho va confirmar la verificació del servei Demagog.',
                        'Un detall curiós és que l\'objecte més car de cada Final és precisament el cor d\'or. A la 34a Final es va subhastar per **1.015.000 PLN**.',
                    ],
                },
                {
                    title: 'I el nostre equip?',
                    p: [
                        'A la 33a Final vam recollir **13.881,91 €**. És el nostre millor resultat de la història. Un any després, a Espacio 88, en vam recollir **12.408 €** per a les panxetes sanes dels nostres fills. Les xifres són semblants, i això vol dir una cosa: amb la Final de Barcelona es pot comptar cada any, sigui quin sigui el lema i el lloc.',
                        'El proper resultat l\'escriurem junts el 31 de gener de 2027. Aquesta vegada toquem per als nounats, i la xifra que més ens interessa encara no té números: quants nens tindran una oportunitat gràcies a vosaltres.',
                    ],
                    cta: { label: 'Com funciona WOŚP: d\'on vénen els diners i on va l\'equipament', href: '/news/jak-dziala-wosp-skad-pieniadze-i-gdzie-trafia-sprzet' },
                },
            ],
        },
    },
};
