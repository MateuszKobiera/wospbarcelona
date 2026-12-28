import type { NewsSource } from './_shared';
import { IMG, withCaption } from './_images';

const poster = '/images/35-final/35FinalBarcelona.png';

export const owsiakOrkiestraGraDalej: NewsSource = {
    slug: 'owsiak-oddaje-funkcje-prezesa-fundacji-wosp-orkiestra-gra-dalej',
    date: '2026-12-28',
    coverImage: IMG.owsiak2024.src,
    tags: ['35FinałWOŚP', 'JerzyOwsiak', 'FundacjaWOŚP', 'Wolontariusze', 'WOŚPBarcelona'],
    sources: [
        { label: 'RMF FM – „To już oficjalne. Jurek Owsiak wysłał list z rezygnacją”', url: 'https://www.rmf.fm/hot-news/news,n1031443,to-juz-oficjalne-jurek-owsiak-wyslal-list-z-rezygnacja-co-dalej-z-35-finalem-wosp.html' },
        { label: 'naTemat – „Owsiak wysłał list i to już oficjalne”', url: 'https://natemat.pl/680206,owsiak-wyslal-list-i-to-juz-oficjalne-zdradzil-co-dalej-z-nim-i-z-finalem-wosp' },
        { label: 'Interia – oświadczenie Jurka Owsiaka', url: 'https://muzyka.interia.pl/rock/news-jurek-owsiak-wystosowal-oswiadczenie-dzisiaj-wyslalem-list-d,nId,23591997' },
    ],
    content: {
        pl: {
            title: 'Jurek Owsiak oddaje funkcję prezesa Fundacji WOŚP. Orkiestra gra dalej – także w Barcelonie',
            excerpt: 'Jerzy Owsiak zrezygnował z funkcji prezesa Zarządu Fundacji WOŚP, ale zostaje Fundatorem i wolontariuszem, a 35. Finał odbędzie się zgodnie z planem. Wyjaśniamy, co dokładnie się zmienia, a co nie, i co robią w tych dniach wolontariusze w Barcelonie.',
            sections: [
                {
                    p: [
                        'W ostatnich dniach w mediach i na naszych profilach pojawiło się mnóstwo pytań: czy Jurek Owsiak odchodzi z Orkiestry i czy 35. Finał na pewno się odbędzie? Odpowiadamy krótko: **Finał się odbędzie, a Orkiestra gra dalej**. Poniżej zebraliśmy to, co wiemy z publicznych oświadczeń i z doniesień mediów, bez domysłów.',
                        'Jerzy Owsiak ogłosił **17 grudnia 2026 roku**, że rezygnuje z funkcji prezesa Zarządu Fundacji Wielkiej Orkiestry Świątecznej Pomocy. Formalny list z rezygnacją wysłał **22 grudnia** do wiceprezesa Fundacji, prof. Bohdana Maruszewskiego. Nie komentujemy powodów tej decyzji – szanujemy ją i nie chcemy jej interpretować za Jurka.',
                    ],
                },
                {
                    title: 'Czym Jurek Owsiak będzie teraz w Orkiestrze?',
                    p: [
                        'W swoim oświadczeniu Owsiak wyraźnie zaznaczył, że nie żegna się z Orkiestrą. **Pozostaje Fundatorem** – to według obecnego statutu funkcja wyłącznie honorowa, bez uprawnień decyzyjnych. Pozostaje też **wolontariuszem**, a przy przygotowaniach do 35. Finału zadeklarował współpracę „od projektów, przez scenografię, aż po scenariusz”.',
                    ],
                    quote: { text: 'Nie rezygnuję dzisiaj z bycia zagorzałym wolontariuszem Orkiestry.', author: 'Jerzy Owsiak (cyt. za Interią)' },
                    image: withCaption(IMG.owsiak2024, 'Jerzy Owsiak na scenie Pol\'and\'Rock Festival 2024.'),
                },
                {
                    title: 'Kto poprowadzi Fundację?',
                    p: [
                        'Zarząd Fundacji nie ma obecnie pełnego składu, dlatego wybór nowego prezesa został zaplanowany na **koniec stycznia 2027 roku**. Według statutu członkowie zarządu wybierają prezesa spośród siebie. W mediach pojawiły się już różne nazwiska, ale żadne z nich nie zostało oficjalnie potwierdzone, więc nie będziemy ich powtarzać. Gdy tylko Fundacja ogłosi decyzję, napiszemy o niej na stronie.',
                    ],
                },
                {
                    title: 'Dlaczego Orkiestra się nie zatrzymuje?',
                    highlight: { value: '31 stycznia 2027', label: '35. Finał Wielkiej Orkiestry Świątecznej Pomocy – zgodnie z planem' },
                    p: [
                        'Fundacja WOŚP to nie jedna osoba. Sam Owsiak zapewniał, że za Orkiestrą stoi zgrany, około **siedemdziesięcioosobowy zespół**, który od lat przygotowuje Finały, zbiórki, zakupy sprzętu i całą logistykę. Wskazał też, że 35. Finał odbędzie się 30–31 stycznia na błoniach Narodowego w Warszawie oraz w ponad 1600 sztabach w Polsce i na świecie.',
                        'Cel tegorocznej zbiórki się nie zmienia: **zdrowie noworodka**. Pieniądze z Finału trafią na sprzęt dla oddziałów neonatologicznych – więcej o tym pisaliśmy w artykule o celu 35. Finału. Dla nas, wolontariuszy z Barcelony, to bardzo konkretny sygnał: do grania mamy ten sam powód, co zawsze.',
                    ],
                    image: { src: poster, alt: 'Plakat 35. Finału WOŚP w Barcelonie', caption: 'Plakat 35. Finału WOŚP w Barcelonie – zagramy 31 stycznia 2027 roku jako sztab nr 6516.', fit: 'contain' },
                },
                {
                    title: 'A co u nas, w Barcelonie?',
                    p: [
                        'U nas nic się nie zatrzymało – wręcz przeciwnie. Nasi wolontariusze w tych dniach są bardzo aktywni, a grudzień to dla sztabu gorący czas. Konkretnie:',
                    ],
                    ul: [
                        '**piszemy do firm** w Barcelonie i w całej Katalonii z prośbą o wsparcie Finału – finansowe i rzeczowe (więcej w osobnym artykule o oprawie graficznej i sponsorach),',
                        '**przygotowujemy nową oprawę graficzną** 35. Finału, także na naszej stronie,',
                        '**zbieramy przedmioty i usługi na licytacje** oraz układamy program Finału,',
                        '**przyjmujemy zgłoszenia nowych wolontariuszy**, bo przy zbiórce i na stoiskach każda para rąk się liczy.',
                    ],
                },
                {
                    p: [
                        'Chcesz dołączyć? Napisz do nas na **sztab@wospbarcelona.org** albo zajrzyj do artykułu o zapisach na wolontariat. Do Finału zostało niewiele ponad miesiąc, a zespół, który gra z Orkiestrą od lat, chętnie przyjmie nowe osoby. Gramy dalej!',
                    ],
                    cta: { label: 'Zapisy na wolontariat 35. Finału', href: '/news/wolontariusze-35-finalu-wosp-zapisy-barcelona' },
                },
                {
                    p: ['Stan informacji na 28 grudnia 2026 roku. Artykuł zaktualizujemy, gdy Fundacja ogłosi nowego prezesa Zarządu.'],
                },
            ],
        },
        en: {
            title: 'Jurek Owsiak steps down as president of the WOŚP Foundation. The Orchestra plays on – in Barcelona too',
            excerpt: 'Jerzy Owsiak has resigned as president of the WOŚP Foundation board, but he stays on as Founder and volunteer, and the 35th Finale will go ahead as planned. We explain what changes, what does not, and what our volunteers in Barcelona are doing right now.',
            sections: [
                {
                    p: [
                        'In recent days there have been lots of questions in the media and on our profiles: is Jurek Owsiak leaving the Orchestra, and will the 35th Finale really take place? The short answer: **the Finale will take place and the Orchestra plays on**. Below is what we know from public statements and media reports, without guesswork.',
                        'On **17 December 2026** Jerzy Owsiak announced that he was resigning as president of the board of the Great Orchestra of Christmas Charity Foundation. He sent the formal letter of resignation on **22 December** to the Foundation\'s vice-president, Prof. Bohdan Maruszewski. We do not comment on the reasons – we respect the decision and do not want to interpret it on Jurek\'s behalf.',
                    ],
                },
                {
                    title: 'What will Jurek Owsiak be in the Orchestra now?',
                    p: [
                        'In his statement Owsiak made it clear that he is not saying goodbye to the Orchestra. **He remains the Founder** – under the current statute a purely honorary role without decision-making powers. He also remains a **volunteer**, and for the preparations for the 35th Finale he has pledged to work together “from the projects, through the stage design, to the script”.',
                    ],
                    quote: { text: 'I am not giving up being a dedicated volunteer of the Orchestra today.', author: 'Jerzy Owsiak (as quoted by Interia, our translation)' },
                    image: withCaption(IMG.owsiak2024, 'Jerzy Owsiak on stage at Pol\'and\'Rock Festival 2024.'),
                },
                {
                    title: 'Who will lead the Foundation?',
                    p: [
                        'The Foundation\'s board is currently not at full strength, so the election of a new president has been scheduled for **the end of January 2027**. Under the statute, board members choose the president from among themselves. Various names have appeared in the media, but none has been officially confirmed, so we will not repeat them. As soon as the Foundation announces its decision, we will write about it on this site.',
                    ],
                },
                {
                    title: 'Why the Orchestra is not stopping',
                    highlight: { value: '31 January 2027', label: '35th Great Orchestra of Christmas Charity Finale – as planned' },
                    p: [
                        'The WOŚP Foundation is not one person. Owsiak himself stressed that the Orchestra is backed by a close-knit team of around **seventy people** who have been preparing Finales, collections, equipment purchases and all the logistics for years. He also said that the 35th Finale will take place on 30–31 January at the Narodowy stadium grounds in Warsaw and in more than 1,600 staffs in Poland and around the world.',
                        'The goal of this year\'s collection does not change: **the health of newborns**. Money from the Finale will go towards equipment for neonatal wards – we wrote more about it in our article on the goal of the 35th Finale. For us volunteers in Barcelona it is a very concrete signal: we have the same reason to play as always.',
                    ],
                    image: { src: poster, alt: 'Poster of the 35th WOŚP Finale in Barcelona', caption: 'Poster of the 35th WOŚP Finale in Barcelona – we play on 31 January 2027 as staff no. 6516.', fit: 'contain' },
                },
                {
                    title: 'And what about us in Barcelona?',
                    p: [
                        'Nothing has stopped here – quite the opposite. Our volunteers are very active these days, and December is a hot time for the staff. Specifically:',
                    ],
                    ul: [
                        '**we are writing to businesses** in Barcelona and across Catalonia asking them to support the Finale, financially and in kind (more in a separate article on the visual identity and sponsors),',
                        '**we are preparing the new visual identity** of the 35th Finale, including on our website,',
                        '**we are collecting items and services for the auctions** and putting the Finale programme together,',
                        '**we are accepting applications from new volunteers**, because every pair of hands counts at the collection and the stands.',
                    ],
                },
                {
                    p: [
                        'Want to join? Write to us at **sztab@wospbarcelona.org** or have a look at the article on volunteer sign-up. There is little more than a month until the Finale, and a team that has played with the Orchestra for years will gladly welcome new people. We play on!',
                    ],
                    cta: { label: 'Volunteer sign-up for the 35th Finale', href: '/news/wolontariusze-35-finalu-wosp-zapisy-barcelona' },
                },
                {
                    p: ['Information as of 28 December 2026. We will update this article when the Foundation announces its new board president.'],
                },
            ],
        },
        es: {
            title: 'Jurek Owsiak deja la presidencia de la Fundación WOŚP. La Orquesta sigue tocando, también en Barcelona',
            excerpt: 'Jerzy Owsiak ha dimitido como presidente del consejo de la Fundación WOŚP, pero sigue como Fundador y voluntario, y el 35.º Final se celebrará según lo previsto. Explicamos qué cambia, qué no y qué hacen ahora nuestros voluntarios en Barcelona.',
            sections: [
                {
                    p: [
                        'En los últimos días ha habido muchas preguntas en los medios y en nuestros perfiles: ¿se va Jurek Owsiak de la Orquesta? ¿Se celebrará de verdad el 35.º Final? La respuesta corta: **el Final se celebrará y la Orquesta sigue tocando**. A continuación recogemos lo que sabemos por declaraciones públicas e informaciones de los medios, sin especulaciones.',
                        'El **17 de diciembre de 2026** Jerzy Owsiak anunció que dejaba la presidencia del consejo de la Fundación de la Gran Orquesta de la Ayuda Navideña. La carta formal de dimisión la envió el **22 de diciembre** al vicepresidente de la Fundación, el profesor Bohdan Maruszewski. No comentamos los motivos: respetamos la decisión y no queremos interpretarla en nombre de Jurek.',
                    ],
                },
                {
                    title: '¿Qué será ahora Jurek Owsiak en la Orquesta?',
                    p: [
                        'En su comunicado Owsiak dejó claro que no se despide de la Orquesta. **Sigue siendo el Fundador**, un cargo que, según el estatuto actual, es meramente honorífico y sin capacidad de decisión. También sigue siendo **voluntario** y, para los preparativos del 35.º Final, se ha comprometido a colaborar «desde los proyectos, pasando por la escenografía, hasta el guion».',
                    ],
                    quote: { text: 'Hoy no renuncio a ser un ferviente voluntario de la Orquesta.', author: 'Jerzy Owsiak (citado por Interia, traducción nuestra)' },
                    image: withCaption(IMG.owsiak2024, 'Jerzy Owsiak en el escenario del Pol\'and\'Rock Festival 2024.'),
                },
                {
                    title: '¿Quién dirigirá la Fundación?',
                    p: [
                        'El consejo de la Fundación no está completo en este momento, por lo que la elección del nuevo presidente se ha fijado para **finales de enero de 2027**. Según el estatuto, los miembros del consejo eligen al presidente entre ellos. En los medios han aparecido varios nombres, pero ninguno está confirmado oficialmente, así que no los repetiremos. En cuanto la Fundación anuncie su decisión, lo contaremos en esta web.',
                    ],
                },
                {
                    title: 'Por qué la Orquesta no se detiene',
                    highlight: { value: '31 de enero de 2027', label: '35.º Final de la Gran Orquesta de la Ayuda Navideña, según lo previsto' },
                    p: [
                        'La Fundación WOŚP no es una sola persona. El propio Owsiak recalcó que detrás de la Orquesta hay un equipo unido de unas **setenta personas** que llevan años preparando los Finales, las colectas, la compra de equipos y toda la logística. También indicó que el 35.º Final se celebrará los días 30 y 31 de enero en los terrenos del estadio Narodowy de Varsovia y en más de 1600 equipos en Polonia y en el mundo.',
                        'El objetivo de la colecta de este año no cambia: **la salud del recién nacido**. El dinero del Final se destinará a equipamiento para servicios de neonatología; escribimos más sobre ello en nuestro artículo sobre el objetivo del 35.º Final. Para los voluntarios de Barcelona es una señal muy concreta: tenemos el mismo motivo para tocar que siempre.',
                    ],
                    image: { src: poster, alt: 'Cartel del 35.º Final de WOŚP en Barcelona', caption: 'Cartel del 35.º Final de WOŚP en Barcelona: tocaremos el 31 de enero de 2027 como equipo n.º 6516.', fit: 'contain' },
                },
                {
                    title: '¿Y qué pasa aquí, en Barcelona?',
                    p: [
                        'Aquí no se ha parado nada, todo lo contrario. Nuestros voluntarios están muy activos estos días y diciembre es un mes de mucho trabajo para el equipo. En concreto:',
                    ],
                    ul: [
                        '**escribimos a empresas** de Barcelona y de toda Cataluña para pedirles apoyo al Final, económico y en especie (más en un artículo aparte sobre la imagen gráfica y los patrocinadores),',
                        '**preparamos la nueva imagen gráfica** del 35.º Final, también en nuestra web,',
                        '**reunimos objetos y servicios para las subastas** y vamos armando el programa del Final,',
                        '**aceptamos solicitudes de nuevos voluntarios**, porque en la colecta y en los puestos cada par de manos cuenta.',
                    ],
                },
                {
                    p: [
                        '¿Quieres unirte? Escríbenos a **sztab@wospbarcelona.org** o echa un vistazo al artículo sobre la inscripción de voluntarios. Falta poco más de un mes para el Final y un equipo que toca con la Orquesta desde hace años recibirá con gusto a gente nueva. ¡Seguimos tocando!',
                    ],
                    cta: { label: 'Inscripción de voluntarios para el 35.º Final', href: '/news/wolontariusze-35-finalu-wosp-zapisy-barcelona' },
                },
                {
                    p: ['Información a 28 de diciembre de 2026. Actualizaremos este artículo cuando la Fundación anuncie a su nuevo presidente.'],
                },
            ],
        },
        ca: {
            title: 'Jurek Owsiak deixa la presidència de la Fundació WOŚP. L\'Orquestra continua tocant, també a Barcelona',
            excerpt: 'Jerzy Owsiak ha dimitit com a president del consell de la Fundació WOŚP, però continua com a Fundador i voluntari, i el 35è Final se celebrarà tal com estava previst. Expliquem què canvia, què no i què fan ara els nostres voluntaris a Barcelona.',
            sections: [
                {
                    p: [
                        'Els últims dies hi ha hagut moltes preguntes als mitjans i als nostres perfils: se\'n va Jurek Owsiak de l\'Orquestra? Se celebrarà de debò el 35è Final? La resposta curta: **el Final se celebrarà i l\'Orquestra continua tocant**. Tot seguit recollim el que sabem per declaracions públiques i informacions dels mitjans, sense especulacions.',
                        'El **17 de desembre de 2026** Jerzy Owsiak va anunciar que deixava la presidència del consell de la Fundació de la Gran Orquestra de l\'Ajuda de Nadal. La carta formal de dimissió la va enviar el **22 de desembre** al vicepresident de la Fundació, el professor Bohdan Maruszewski. No comentem els motius: respectem la decisió i no la volem interpretar en nom de Jurek.',
                    ],
                },
                {
                    title: 'Què serà ara Jurek Owsiak a l\'Orquestra?',
                    p: [
                        'Al seu comunicat Owsiak va deixar clar que no s\'acomiada de l\'Orquestra. **Continua sent el Fundador**, un càrrec que, segons l\'estatut actual, és únicament honorífic i sense capacitat de decisió. També continua sent **voluntari** i, per als preparatius del 35è Final, s\'ha compromès a col·laborar «des dels projectes, passant per l\'escenografia, fins al guió».',
                    ],
                    quote: { text: 'Avui no renuncio a ser un ferm voluntari de l\'Orquestra.', author: 'Jerzy Owsiak (citat per Interia, traducció nostra)' },
                    image: withCaption(IMG.owsiak2024, 'Jerzy Owsiak a l\'escenari del Pol\'and\'Rock Festival 2024.'),
                },
                {
                    title: 'Qui dirigirà la Fundació?',
                    p: [
                        'El consell de la Fundació no està complet ara mateix, per això l\'elecció del nou president s\'ha fixat per a **finals de gener de 2027**. Segons l\'estatut, els membres del consell trien el president entre ells. Als mitjans han sortit diversos noms, però cap no està confirmat oficialment, així que no els repetirem. Quan la Fundació anunciï la decisió, ho explicarem en aquest web.',
                    ],
                },
                {
                    title: 'Per què l\'Orquestra no s\'atura',
                    highlight: { value: '31 de gener de 2027', label: '35è Final de la Gran Orquestra de l\'Ajuda de Nadal, tal com estava previst' },
                    p: [
                        'La Fundació WOŚP no és una sola persona. L\'Owsiak mateix va remarcar que darrere l\'Orquestra hi ha un equip molt unit d\'unes **setanta persones** que fa anys que preparen els Finals, les col·lectes, la compra d\'equipament i tota la logística. També va indicar que el 35è Final se celebrarà els dies 30 i 31 de gener als terrenys de l\'estadi Narodowy de Varsòvia i en més de 1.600 equips a Polònia i arreu del món.',
                        'L\'objectiu de la col·lecta d\'enguany no canvia: **la salut del nounat**. Els diners del Final aniran a equipament per a serveis de neonatologia; en vam parlar més a l\'article sobre l\'objectiu del 35è Final. Per als voluntaris de Barcelona és un senyal molt concret: tenim el mateix motiu per tocar que sempre.',
                    ],
                    image: { src: poster, alt: 'Cartell del 35è Final de WOŚP a Barcelona', caption: 'Cartell del 35è Final de WOŚP a Barcelona: tocarem el 31 de gener de 2027 com a equip núm. 6516.', fit: 'contain' },
                },
                {
                    title: 'I què passa aquí, a Barcelona?',
                    p: [
                        'Aquí no s\'ha aturat res, ben al contrari. Els nostres voluntaris estan molt actius aquests dies i el desembre és un mes de molta feina per a l\'equip. En concret:',
                    ],
                    ul: [
                        '**escrivim a empreses** de Barcelona i de tot Catalunya per demanar-los suport al Final, econòmic i en espècie (més en un article apart sobre la imatge gràfica i els patrocinadors),',
                        '**preparem la nova imatge gràfica** del 35è Final, també al nostre web,',
                        '**reunim objectes i serveis per a les subhastes** i anem armant el programa del Final,',
                        '**acceptem sol·licituds de nous voluntaris**, perquè a la col·lecta i als estands cada parell de mans compta.',
                    ],
                },
                {
                    p: [
                        'Vols unir-t\'hi? Escriu-nos a **sztab@wospbarcelona.org** o fes un cop d\'ull a l\'article sobre la inscripció de voluntaris. Falta poc més d\'un mes per al Final i un equip que toca amb l\'Orquestra des de fa anys rebrà amb molt de gust gent nova. Continuem tocant!',
                    ],
                    cta: { label: 'Inscripció de voluntaris per al 35è Final', href: '/news/wolontariusze-35-finalu-wosp-zapisy-barcelona' },
                },
                {
                    p: ['Informació a 28 de desembre de 2026. Actualitzarem aquest article quan la Fundació anunciï el nou president.'],
                },
            ],
        },
    },
};
