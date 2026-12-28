import type { NewsSource } from './_shared';

const slotmarket = 'https://slotmarket.pl/pl/event/details/840/21-bieg-wosp-policz-sie-z-cukrzyca-wirtualny';

export const biegOstatnieDni: NewsSource = {
    slug: 'ostatnie-dni-zapisow-na-bieg-wosp-barcelona-koszulka-do-4-stycznia',
    date: '2027-01-01',
    coverImage: '/images/2027/grafiki/bieg-biegacz-naglowek.jpg',
    thumbnailImage: '/images/2027/grafiki/bieg-biegacz-miniatura.jpg',
    tags: ['35FinałWOŚP', 'BiegWOŚP', 'PoliczSięZCukrzycą', 'Barcelona'],
    sources: [
        { label: 'Slotmarket – 21. Bieg WOŚP (wirtualny)', url: slotmarket },
        { label: 'Mława.pl – biegi „Policz się z cukrzycą” i pompy insulinowe', url: 'https://mlawa.pl/print/pdf/node/40075' },
        { label: 'Medycyna Praktyczna – bezpłatne pompy dla ciężarnych z cukrzycą dzięki WOŚP', url: 'https://www.mp.pl/cukrzyca/aktualnosci/80505,bezplatne-pompy-dla-ciezarnych-z-cukrzyca-dzieki-wosp' },
    ],
    content: {
        pl: {
            title: 'Ostatnie dni na zapisy na bieg w Barcelonie: do 4 stycznia gwarantujemy koszulkę',
            excerpt: 'Do 4 stycznia 2027 możesz zapisać się na 21. Bieg WOŚP w Barcelonie i dostać oficjalny pakiet startowy z koszulką. Zostało kilka dni, a zapis zajmuje kilka minut.',
            sections: [
                {
                    p: ['**Do 4 stycznia 2027 zostały ostatnie dni**, żeby zapisać się na 21. Bieg WOŚP „Policz się z cukrzycą” i dostać oficjalny pakiet startowy z koszulką. Biegniemy w Barcelonie **w niedzielę 17 stycznia 2027**, na dystansie **5 km**.', 'Zapis nie jest skomplikowany, ale trzeba go zrobić w terminie. Pakiety zamawiamy zbiorczo, więc po 4 stycznia nie możemy już dopisywać kolejnych osób.'],
                    highlight: { value: 'do 4.01.2027', label: 'ostatni dzień zapisów, jeśli chcesz pakiet startowy z koszulką' },
                },
                {
                    title: 'Na co idą pieniądze z biegu',
                    p: ['Bieg „Policz się z cukrzycą” nie jest tylko sportową imprezą. Opłata startowa trafia do Fundacji WOŚP i od lat wspiera program **pomp insulinowych dla kobiet w ciąży z cukrzycą**. Fundacja wypożycza je kobietom nieodpłatnie. Według lokalnych relacji dzięki biegom z lat 2014–2023 kupiono w ten sposób 348 pomp.', 'To ważne, bo cukrzyca w ciąży wymaga bardzo dokładnego pilnowania poziomu cukru, a pompa pomaga robić to na co dzień. Od tego zależy zdrowie mamy, a razem z nią zdrowie dziecka. Dlatego bieg pasuje do hasła 35. Finału, „Dzisiaj?! Zdrowie noworodka najważniejsze!”.', 'Każdy start to więc konkretna pomoc, a nawet jeśli biegniesz tylko dla zabawy, Twoja opłata ma cel. Przeznaczenie wpisowego na najbliższą edycję potwierdzamy z Fundacją i podamy, gdy tylko je dostaniemy.'],
                    image: { src: '/images/2027/grafiki/bieg-19-medal-serce.jpg', alt: 'Uśmiechnięty biegacz z medalem 19. Biegu i czerwonym serduszkiem WOŚP', caption: 'Medal i serduszko po 19. Biegu w Barcelonie.', fit: 'contain' },
                    imageAfter: 1,
                },
                {
                    title: 'Co trzeba zrobić',
                    p: ['Zapisujesz się w Slotmarket na bieg **wirtualny**, a biegniesz z nami w Barcelonie. Strona jest po polsku, więc wpisz dane dokładnie tak, jak poniżej.'],
                    ol: ['Załóż konto i zarejestruj się w Slotmarket na bieg **WIRTUALNY**.', 'Jako adres wysyłki wpisz: **Dominikańska 19C, 02-738 Warszawa**.', 'W polu „Klub” wpisz: **6516 Barcelona**.', 'Wybierz przesyłkę krajową (Polska).', 'Wyślij potwierdzenie rejestracji, imię, nazwisko i rozmiar koszulki na **sztab@wospbarcelona.org**.'],
                    cards: [{ name: 'Slotmarket', text: 'Na Slotmarket możesz zobaczyć inną datę biegu niż nasza. W Barcelonie biegniemy **17 stycznia**.', url: slotmarket, linkLabel: 'Zapisz się w Slotmarket' }],
                },
                {
                    title: 'Nie pomyl się w formularzu',
                    p: ['Pakiety dotrą w jednej, darmowej przesyłce zbiorczej tylko wtedy, gdy formularz jest wypełniony poprawnie. **Błąd może oznaczać dopłatę 150 zł za przesyłkę albo brak pakietu.** Przed wysłaniem sprawdź adres i pole „Klub”.', 'Nie zostawiaj tego na ostatni wieczór. Jeśli coś jest niejasne, napisz do nas, a podpowiemy.'],
                },
                {
                    title: 'Co dalej',
                    p: ['Miejsce startu i mety wciąż potwierdzamy i damy znać, gdy tylko je poznamy. Pełny opis wydarzenia znajdziesz w kalendarzu.'],
                    image: { src: '/images/2027/grafiki/bieg-19-flaga.jpg', alt: 'Biegacz w koszulce Biegu WOŚP „Policz się z cukrzycą” i flaga Orkiestry w Barcelonie', caption: 'Biegniemy razem z flagą Orkiestry. 19. Bieg w Barcelonie, styczeń 2025.', fit: 'contain' },
                    cta: { label: 'Szczegóły wydarzenia', href: '/events/12' },
                },
            ],
        },
        en: {
            title: 'Last days to sign up for the Barcelona run: T-shirt guaranteed until 4 January',
            excerpt: 'Until 4 January 2027 you can still sign up for the 21st WOŚP Run in Barcelona and get the official starter pack with a T-shirt. A few days are left and signing up takes minutes.',
            sections: [
                {
                    p: ['**The last days are here**: until 4 January 2027 you can sign up for the 21st WOŚP “Count yourself in with diabetes” Run and receive the official starter pack with a T-shirt. We run in Barcelona **on Sunday 17 January 2027**, over **5 km**.', 'Signing up is simple, but it has to be done on time. We order the packs as one group, so after 4 January we cannot add more people.'],
                    highlight: { value: 'by 4 Jan 2027', label: 'last day to register for the starter pack with a T-shirt' },
                },
                {
                    title: 'Where the money from the run goes',
                    p: ['The “Count yourself in with diabetes” Run is more than a sports event. The entry fee goes to the WOŚP Foundation and has for years supported the programme of **insulin pumps for pregnant women with diabetes**, which the Foundation lends to women free of charge. According to local reports, the runs of 2014–2023 paid for 348 pumps this way.', 'This matters because diabetes in pregnancy needs very careful control of blood sugar, and a pump helps do that day after day. The mother’s health depends on it, and so does her baby’s. That is why the run fits the motto of the 35th Finale, “Today?! A newborn’s health comes first!”.', 'So every start is real help, and even if you run just for fun, your fee has a purpose. We are confirming with the Foundation how this edition’s fees will be used and will share it as soon as we know.'],
                    image: { src: '/images/2027/grafiki/bieg-19-medal-serce.jpg', alt: 'Smiling runner with the 19th Run medal and a red WOŚP heart', caption: 'The medal and the heart after the 19th Run in Barcelona.', fit: 'contain' },
                    imageAfter: 1,
                },
                {
                    title: 'What you need to do',
                    p: ['You register for the **virtual** run on Slotmarket and run with us in Barcelona. The site is in Polish, so enter the details exactly as below.'],
                    ol: ['Create an account on Slotmarket and register for the **VIRTUAL** run.', 'Enter this shipping address: **Dominikańska 19C, 02-738 Warszawa**.', 'In the “Klub” (club) field type: **6516 Barcelona**.', 'Choose domestic delivery (Poland).', 'Email your registration confirmation, full name and T-shirt size to **sztab@wospbarcelona.org**.'],
                    cards: [{ name: 'Slotmarket', text: 'Slotmarket may show a different run date from ours. In Barcelona we run on **17 January**.', url: slotmarket, linkLabel: 'Register on Slotmarket' }],
                },
                {
                    title: 'Fill in the form carefully',
                    p: ['The packs arrive in one free group shipment only if the form is filled in correctly. **A mistake can mean an extra 150 zł for shipping or no pack at all.** Check the address and the “Klub” field before you submit.', 'Do not leave it to the last evening. If anything is unclear, write to us and we will help.'],
                },
                {
                    title: 'What next',
                    p: ['We are still confirming the start and finish and will announce them as soon as we know. The full event description is in the calendar.'],
                    image: { src: '/images/2027/grafiki/bieg-19-flaga.jpg', alt: 'Runner in a WOŚP “Count yourself in with diabetes” Run T-shirt and the Orchestra flag in Barcelona', caption: 'We run together under the Orchestra flag. The 19th Run in Barcelona, January 2025.', fit: 'contain' },
                    cta: { label: 'Event details', href: '/events/12' },
                },
            ],
        },
        es: {
            title: 'Últimos días para apuntarse a la carrera de Barcelona: camiseta garantizada hasta el 4 de enero',
            excerpt: 'Hasta el 4 de enero de 2027 aún puedes inscribirte en la 21.ª carrera de WOŚP en Barcelona y recibir el pack oficial con camiseta. Quedan pocos días y la inscripción lleva unos minutos.',
            sections: [
                {
                    p: ['**Quedan los últimos días**: hasta el 4 de enero de 2027 puedes inscribirte en la 21.ª carrera de WOŚP «Cuéntate con la diabetes» y recibir el pack oficial con camiseta. Corremos en Barcelona **el domingo 17 de enero de 2027**, **5 km**.', 'Inscribirse es sencillo, pero hay que hacerlo a tiempo. Pedimos los packs de forma conjunta, así que después del 4 de enero ya no podemos añadir a nadie.'],
                    highlight: { value: 'hasta el 4/01/2027', label: 'último día para inscribirte y recibir el pack con camiseta' },
                },
                {
                    title: 'A qué se destina el dinero de la carrera',
                    p: ['La carrera «Cuéntate con la diabetes» es más que un evento deportivo. La cuota de inscripción va a la Fundación WOŚP y desde hace años apoya el programa de **bombas de insulina para mujeres embarazadas con diabetes**, que la Fundación presta gratuitamente. Según medios locales, con las carreras de 2014–2023 se compraron así 348 bombas.', 'Es importante porque la diabetes en el embarazo exige controlar muy bien el azúcar, y la bomba ayuda a hacerlo cada día. De ello depende la salud de la madre y, con ella, la del bebé. Por eso la carrera encaja con el lema de la 35.ª Final, «¿Hoy?! ¡La salud del recién nacido es lo primero!».', 'Cada salida es, pues, una ayuda concreta, y aunque corras solo por diversión, tu cuota tiene un destino. Estamos confirmando con la Fundación el destino de las cuotas de esta edición y lo comunicaremos en cuanto lo sepamos.'],
                    image: { src: '/images/2027/grafiki/bieg-19-medal-serce.jpg', alt: 'Corredor sonriente con la medalla de la 19.ª carrera y un corazón rojo de WOŚP', caption: 'La medalla y el corazón tras la 19.ª carrera en Barcelona.', fit: 'contain' },
                    imageAfter: 1,
                },
                {
                    title: 'Qué tienes que hacer',
                    p: ['Te inscribes en la carrera **virtual** de Slotmarket y corres con nosotros en Barcelona. La web está en polaco, así que copia los datos tal cual.'],
                    ol: ['Crea una cuenta en Slotmarket e inscríbete en la carrera **VIRTUAL**.', 'Como dirección de envío escribe: **Dominikańska 19C, 02-738 Warszawa**.', 'En el campo «Klub» (club) escribe: **6516 Barcelona**.', 'Elige el envío nacional (Polonia).', 'Envía la confirmación de la inscripción, tu nombre, apellidos y talla de camiseta a **sztab@wospbarcelona.org**.'],
                    cards: [{ name: 'Slotmarket', text: 'En Slotmarket puede aparecer otra fecha de carrera. En Barcelona corremos el **17 de enero**.', url: slotmarket, linkLabel: 'Inscribirse en Slotmarket' }],
                },
                {
                    title: 'Cuidado con el formulario',
                    p: ['Los packs llegan en un único envío colectivo y gratuito solo si el formulario está bien rellenado. **Un error puede suponer un pago extra de 150 zł por el envío o quedarte sin pack.** Revisa la dirección y el campo «Klub» antes de enviarlo.', 'No lo dejes para la última noche. Si algo no está claro, escríbenos y te ayudamos.'],
                },
                {
                    title: 'Y después',
                    p: ['Aún estamos confirmando la salida y la meta; las anunciaremos en cuanto las sepamos. La descripción completa del evento está en el calendario.'],
                    image: { src: '/images/2027/grafiki/bieg-19-flaga.jpg', alt: 'Corredor con la camiseta de la carrera WOŚP «Cuéntate con la diabetes» y la bandera de la Orquesta en Barcelona', caption: 'Corremos juntos bajo la bandera de la Orquesta. La 19.ª carrera en Barcelona, enero de 2025.', fit: 'contain' },
                    cta: { label: 'Detalles del evento', href: '/events/12' },
                },
            ],
        },
        ca: {
            title: 'Últims dies per apuntar-se a la cursa de Barcelona: samarreta garantida fins al 4 de gener',
            excerpt: 'Fins al 4 de gener de 2027 encara pots inscriure’t a la 21a cursa de WOŚP a Barcelona i rebre el pack oficial amb samarreta. Queden pocs dies i la inscripció porta uns minuts.',
            sections: [
                {
                    p: ['**Queden els últims dies**: fins al 4 de gener de 2027 pots inscriure’t a la 21a cursa de WOŚP «Compta’t amb la diabetis» i rebre el pack oficial amb samarreta. Correm a Barcelona **el diumenge 17 de gener de 2027**, **5 km**.', 'Inscriure’s és senzill, però cal fer-ho a temps. Demanem els packs de manera conjunta, així que després del 4 de gener ja no podem afegir ningú.'],
                    highlight: { value: 'fins al 4/01/2027', label: 'últim dia per inscriure’t i rebre el pack amb samarreta' },
                },
                {
                    title: 'A què es destinen els diners de la cursa',
                    p: ['La cursa «Compta’t amb la diabetis» és més que un esdeveniment esportiu. La quota d’inscripció va a la Fundació WOŚP i des de fa anys dona suport al programa de **bombes d’insulina per a dones embarassades amb diabetis**, que la Fundació presta gratuïtament. Segons mitjans locals, amb les curses del 2014–2023 es van comprar així 348 bombes.', 'És important perquè la diabetis en l’embaràs exigeix controlar molt bé el sucre, i la bomba ajuda a fer-ho cada dia. D’això depèn la salut de la mare i, amb ella, la del nadó. Per això la cursa encaixa amb el lema del 35è Final, «Avui?! La salut del nounat és el primer!».', 'Cada sortida és, doncs, una ajuda concreta, i encara que corris només per diversió, la teva quota té un destí. Estem confirmant amb la Fundació el destí de les quotes d’aquesta edició i el comunicarem així que el sapiguem.'],
                    image: { src: '/images/2027/grafiki/bieg-19-medal-serce.jpg', alt: 'Corredor somrient amb la medalla de la 19a cursa i un cor vermell de WOŚP', caption: 'La medalla i el cor després de la 19a cursa a Barcelona.', fit: 'contain' },
                    imageAfter: 1,
                },
                {
                    title: 'Què has de fer',
                    p: ['T’inscrius a la cursa **virtual** de Slotmarket i corres amb nosaltres a Barcelona. El web és en polonès, així que copia les dades tal qual.'],
                    ol: ['Crea un compte a Slotmarket i inscriu-te a la cursa **VIRTUAL**.', 'Com a adreça d’enviament escriu: **Dominikańska 19C, 02-738 Warszawa**.', 'Al camp «Klub» (club) escriu: **6516 Barcelona**.', 'Tria l’enviament nacional (Polònia).', 'Envia la confirmació de la inscripció, el nom, els cognoms i la talla de samarreta a **sztab@wospbarcelona.org**.'],
                    cards: [{ name: 'Slotmarket', text: 'A Slotmarket pot aparèixer una altra data de cursa. A Barcelona correm el **17 de gener**.', url: slotmarket, linkLabel: 'Inscriu-te a Slotmarket' }],
                },
                {
                    title: 'Compte amb el formulari',
                    p: ['Els packs arriben en un únic enviament col·lectiu i gratuït només si el formulari està ben emplenat. **Un error pot suposar un pagament extra de 150 zł per l’enviament o quedar-te sense pack.** Revisa l’adreça i el camp «Klub» abans d’enviar-lo.', 'No ho deixis per l’últim vespre. Si alguna cosa no queda clara, escriu-nos i t’ajudarem.'],
                },
                {
                    title: 'I després',
                    p: ['Encara estem confirmant la sortida i la meta; les anunciarem així que les sapiguem. La descripció completa de l’esdeveniment és al calendari.'],
                    image: { src: '/images/2027/grafiki/bieg-19-flaga.jpg', alt: 'Corredor amb la samarreta de la cursa WOŚP «Compta’t amb la diabetis» i la bandera de l’Orquestra a Barcelona', caption: 'Correm junts sota la bandera de l’Orquestra. La 19a cursa a Barcelona, gener de 2025.', fit: 'contain' },
                    cta: { label: 'Detalls de l’esdeveniment', href: '/events/12' },
                },
            ],
        },
    },
};
