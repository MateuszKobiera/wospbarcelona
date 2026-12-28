import type { NewsSource } from './_shared';

const slotmarket = 'https://slotmarket.pl/pl/event/details/840/21-bieg-wosp-policz-sie-z-cukrzyca-wirtualny';

export const bieg2027Zapisy: NewsSource = {
    slug: 'bieg-policz-sie-z-cukrzyca-2027-barcelona-zapisy',
    date: '2026-12-28',
    coverImage: '/images/2027/grafiki/bieg-logo.jpg',
    coverFit: 'contain',
    thumbnailImage: '/images/2027/grafiki/bieg-miniatura-uczestnicy.jpg',
    tags: ['35FinałWOŚP', 'BiegWOŚP', 'PoliczSięZCukrzycą', 'Barcelona'],
    sources: [{ label: 'Slotmarket – 21. Bieg WOŚP (wirtualny)', url: slotmarket }],
    content: {
        pl: {
            title: 'Zapisz się na bieg „Policz się z cukrzycą” w Barcelonie: 17 stycznia 2027',
            excerpt: 'Ruszyły zapisy na 21. Bieg WOŚP w Barcelonie, dystans 5 km. Jeśli chcesz oficjalny pakiet startowy, zarejestruj się do 4 stycznia 2027. Pokazujemy krok po kroku, jak to zrobić.',
            sections: [
                {
                    p: ['**W niedzielę 17 stycznia 2027 roku** biegniemy w Barcelonie w 21. Biegu WOŚP „Policz się z cukrzycą”. Trasa ma **5 km**, a miejsce startu i mety jeszcze potwierdzamy. Zapisy już trwają i warto się pospieszyć, bo na pakiet startowy jest czas tylko **do 4 stycznia 2027**.'],
                    highlight: { value: 'do 4.01.2027', label: 'ostatni termin rejestracji, jeśli chcesz oficjalny pakiet startowy' },
                    image: { src: '/images/2027/grafiki/bieg-19-dwoch-biegaczy.jpg', alt: 'Dwóch uczestników 19. Biegu WOŚP w pomarańczowych koszulkach przed Hotelem W w Barcelonie', caption: 'Uczestnicy 19. Biegu przy Hotelu W w Barcelonie, styczeń 2025.', fit: 'contain' },
                },
                { title: 'Zobacz nasz filmik', reel: 'DhTb5aMqEot' },
                {
                    title: 'Jak się zapisać',
                    p: ['Rejestracja jest obowiązkowa tylko wtedy, gdy chcesz dostać oficjalny pakiet startowy. W Slotmarket wybierasz bieg **wirtualny**, a biegniesz z nami w Barcelonie.'],
                    ol: [
                        'Załóż konto i zarejestruj się w Slotmarket na bieg **WIRTUALNY**.',
                        'Jako adres wysyłki wpisz: **Dominikańska 19C, 02-738 Warszawa**.',
                        'W polu „Klub” wpisz: **6516 Barcelona**.',
                        'Wybierz przesyłkę krajową (Polska).',
                        'Wyślij potwierdzenie rejestracji, imię, nazwisko i rozmiar koszulki na **sztab@wospbarcelona.org**.',
                    ],
                    cards: [{ name: 'Slotmarket', text: 'Na Slotmarket możesz zobaczyć inną datę biegu niż nasza. W Barcelonie biegniemy **17 stycznia**.', url: slotmarket, linkLabel: 'Zapisz się w Slotmarket' }],
                },
                {
                    title: 'Uwaga na formularz',
                    p: ['Pakiety dotrą w jednej, darmowej przesyłce zbiorczej tylko wtedy, gdy formularz w Slotmarket jest wypełniony poprawnie. **Błąd może oznaczać dopłatę 150 zł za przesyłkę albo brak pakietu.** Przed wysłaniem sprawdź adres i pole „Klub”.'],
                    image: { src: '/images/2027/grafiki/bieg-koszulka.jpg', alt: 'Pomarańczowa koszulka 21. Biegu „Policz się z cukrzycą”', caption: 'Koszulka 21. Biegu „Policz się z cukrzycą”.', fit: 'contain' },
                },
                {
                    title: 'Masz pytania?',
                    p: ['Napisz do nas na **sztab@wospbarcelona.org**. O miejscu startu i mety damy znać, gdy tylko je potwierdzimy.'],
                    image: { src: '/images/2027/grafiki/bieg-19-skok.jpg', alt: 'Biegacz w koszulce 19. Biegu mija osobę z flagą Orkiestry w Barcelonie', caption: 'Biegniemy pod flagą Orkiestry. 19. Bieg w Barcelonie, styczeń 2025.', fit: 'contain' },
                    cta: { label: 'Szczegóły wydarzenia', href: '/events/12' },
                },
            ],
        },
        en: {
            title: 'Sign up for the “Count yourself in with diabetes” Run in Barcelona: 17 January 2027',
            excerpt: 'Registration is open for the 21st WOŚP Run in Barcelona, 5 km. If you want the official starter pack, register by 4 January 2027. Here is how, step by step.',
            sections: [
                {
                    p: ['**On Sunday 17 January 2027** we run the 21st WOŚP “Count yourself in with diabetes” Run (Policz się z cukrzycą) in Barcelona. The distance is **5 km**; the start and finish are still to be confirmed. Registration is open, and time is short: the deadline for a starter pack is **4 January 2027**.'],
                    highlight: { value: 'by 4 Jan 2027', label: 'registration deadline if you want the official starter pack' },
                    image: { src: '/images/2027/grafiki/bieg-19-dwoch-biegaczy.jpg', alt: 'Two runners of the 19th WOŚP Run in orange T-shirts in front of the W Barcelona hotel', caption: 'Runners of the 19th Run by the W Barcelona hotel, January 2025.', fit: 'contain' },
                },
                { title: 'Watch our video', reel: 'DhTb5aMqEot' },
                {
                    title: 'How to sign up',
                    p: ['Registration is required only if you want the official starter pack. On Slotmarket you choose the **virtual** run, and you run with us in Barcelona. The site is Polish, so use the values below exactly.'],
                    ol: [
                        'Create an account on Slotmarket and register for the **VIRTUAL** run.',
                        'Enter this shipping address: **Dominikańska 19C, 02-738 Warszawa**.',
                        'In the “Klub” (club) field type: **6516 Barcelona**.',
                        'Choose domestic delivery (Poland).',
                        'Email your registration confirmation, full name and T-shirt size to **sztab@wospbarcelona.org**.',
                    ],
                    cards: [{ name: 'Slotmarket', text: 'Slotmarket may show a different run date from ours. In Barcelona we run on **17 January**.', url: slotmarket, linkLabel: 'Register on Slotmarket' }],
                },
                {
                    title: 'Fill in the form carefully',
                    p: ['The packs arrive in one free group shipment only if the Slotmarket form is filled in correctly. **A mistake can mean an extra 150 zł for shipping or no pack at all.** Check the address and the “Klub” field before you submit.'],
                    image: { src: '/images/2027/grafiki/bieg-koszulka.jpg', alt: 'Orange T-shirt of the 21st “Count yourself in with diabetes” Run', caption: 'The T-shirt of the 21st run.', fit: 'contain' },
                },
                {
                    title: 'Questions?',
                    p: ['Write to us at **sztab@wospbarcelona.org**. We will announce the start and finish as soon as they are confirmed.'],
                    image: { src: '/images/2027/grafiki/bieg-19-skok.jpg', alt: 'A runner in a 19th Run T-shirt passes a person holding the Orchestra flag in Barcelona', caption: 'We run under the Orchestra flag. The 19th Run in Barcelona, January 2025.', fit: 'contain' },
                    cta: { label: 'Event details', href: '/events/12' },
                },
            ],
        },
        es: {
            title: 'Apúntate a la carrera «Cuéntate con la diabetes» en Barcelona: 17 de enero de 2027',
            excerpt: 'Ya está abierta la inscripción para la 21.ª carrera de WOŚP en Barcelona, de 5 km. Si quieres el pack oficial del corredor, inscríbete antes del 4 de enero de 2027 inclusive. Te lo explicamos paso a paso.',
            sections: [
                {
                    p: ['**El domingo 17 de enero de 2027** corremos en Barcelona la 21.ª carrera de WOŚP «Cuéntate con la diabetes» (Policz się z cukrzycą). La distancia es de **5 km**; la salida y la meta están por confirmar. La inscripción ya está abierta y queda poco tiempo: el plazo para tener el pack termina el **4 de enero de 2027**.'],
                    highlight: { value: 'hasta el 4/01/2027', label: 'último día de inscripción si quieres el pack oficial' },
                    image: { src: '/images/2027/grafiki/bieg-19-dwoch-biegaczy.jpg', alt: 'Dos participantes de la 19.ª carrera WOŚP con camisetas naranjas ante el Hotel W de Barcelona', caption: 'Participantes de la 19.ª carrera junto al Hotel W de Barcelona, enero de 2025.', fit: 'contain' },
                },
                { title: 'Mira nuestro vídeo', reel: 'DhTb5aMqEot' },
                {
                    title: 'Cómo inscribirse',
                    p: ['La inscripción solo es obligatoria si quieres recibir el pack oficial. En Slotmarket eliges la carrera **virtual** y corres con nosotros en Barcelona. La web está en polaco, así que copia los datos tal cual.'],
                    ol: [
                        'Crea una cuenta en Slotmarket e inscríbete en la carrera **VIRTUAL**.',
                        'Como dirección de envío escribe: **Dominikańska 19C, 02-738 Warszawa**.',
                        'En el campo «Klub» (club) escribe: **6516 Barcelona**.',
                        'Elige el envío nacional (Polonia).',
                        'Envía la confirmación de la inscripción, tu nombre, apellidos y talla de camiseta a **sztab@wospbarcelona.org**.',
                    ],
                    cards: [{ name: 'Slotmarket', text: 'En Slotmarket puede aparecer otra fecha de carrera. En Barcelona corremos el **17 de enero**.', url: slotmarket, linkLabel: 'Inscribirse en Slotmarket' }],
                },
                {
                    title: 'Cuidado con el formulario',
                    p: ['Los packs llegan en un único envío colectivo y gratuito solo si el formulario de Slotmarket está bien rellenado. **Un error puede suponer un pago extra de 150 zł por el envío o quedarte sin pack.** Revisa la dirección y el campo «Klub» antes de enviarlo.'],
                    image: { src: '/images/2027/grafiki/bieg-koszulka.jpg', alt: 'Camiseta naranja de la 21.ª carrera «Cuéntate con la diabetes»', caption: 'La camiseta de la 21.ª carrera.', fit: 'contain' },
                },
                {
                    title: '¿Tienes preguntas?',
                    p: ['Escríbenos a **sztab@wospbarcelona.org**. Anunciaremos la salida y la meta en cuanto estén confirmadas.'],
                    image: { src: '/images/2027/grafiki/bieg-19-skok.jpg', alt: 'Un corredor con la camiseta de la 19.ª carrera pasa junto a una persona con la bandera de la Orquesta en Barcelona', caption: 'Corremos bajo la bandera de la Orquesta. La 19.ª carrera en Barcelona, enero de 2025.', fit: 'contain' },
                    cta: { label: 'Detalles del evento', href: '/events/12' },
                },
            ],
        },
        ca: {
            title: 'Apunta’t a la cursa «Compta amb la diabetis» a Barcelona: 17 de gener de 2027',
            excerpt: 'Ja és oberta la inscripció a la 21a cursa de WOŚP a Barcelona, de 5 km. Si vols el paquet oficial del corredor, inscriu-te fins al 4 de gener de 2027. T’ho expliquem pas a pas.',
            sections: [
                {
                    p: ['**El diumenge 17 de gener de 2027** correm a Barcelona la 21a cursa de WOŚP «Compta amb la diabetis» (Policz się z cukrzycą). La distància és de **5 km**; la sortida i l’arribada encara s’han de confirmar. La inscripció ja és oberta i queda poc temps: el termini per tenir el paquet acaba el **4 de gener de 2027**.'],
                    highlight: { value: 'fins al 4/01/2027', label: 'últim dia d’inscripció si vols el paquet oficial' },
                    image: { src: '/images/2027/grafiki/bieg-19-dwoch-biegaczy.jpg', alt: 'Dos participants de la 19a cursa WOŚP amb samarretes taronja davant de l’Hotel W de Barcelona', caption: 'Participants de la 19a cursa davant l’Hotel W de Barcelona, gener de 2025.', fit: 'contain' },
                },
                { title: 'Mira el nostre vídeo', reel: 'DhTb5aMqEot' },
                {
                    title: 'Com inscriure’s',
                    p: ['La inscripció només és obligatòria si vols rebre el paquet oficial. A Slotmarket tries la cursa **virtual** i corres amb nosaltres a Barcelona. El web és en polonès, així que copia les dades tal com són.'],
                    ol: [
                        'Crea un compte a Slotmarket i inscriu-te a la cursa **VIRTUAL**.',
                        'Com a adreça d’enviament escriu: **Dominikańska 19C, 02-738 Warszawa**.',
                        'Al camp «Klub» (club) escriu: **6516 Barcelona**.',
                        'Tria l’enviament nacional (Polònia).',
                        'Envia la confirmació de la inscripció, el nom, els cognoms i la talla de samarreta a **sztab@wospbarcelona.org**.',
                    ],
                    cards: [{ name: 'Slotmarket', text: 'A Slotmarket hi pot aparèixer una altra data de cursa. A Barcelona correm el **17 de gener**.', url: slotmarket, linkLabel: 'Inscriu-te a Slotmarket' }],
                },
                {
                    title: 'Compte amb el formulari',
                    p: ['Els paquets arriben en un únic enviament col·lectiu i gratuït només si el formulari de Slotmarket està ben omplert. **Un error pot suposar un pagament extra de 150 zł per l’enviament o quedar-te sense paquet.** Revisa l’adreça i el camp «Klub» abans d’enviar-lo.'],
                    image: { src: '/images/2027/grafiki/bieg-koszulka.jpg', alt: 'Samarreta taronja de la 21a cursa «Compta’t amb la diabetis»', caption: 'La samarreta de la 21a cursa.', fit: 'contain' },
                },
                {
                    title: 'Tens preguntes?',
                    p: ['Escriu-nos a **sztab@wospbarcelona.org**. Anunciarem la sortida i l’arribada tan bon punt estiguin confirmades.'],
                    image: { src: '/images/2027/grafiki/bieg-19-skok.jpg', alt: 'Un corredor amb la samarreta de la 19a cursa passa davant d’una persona amb la bandera de l’Orquestra a Barcelona', caption: 'Correm sota la bandera de l’Orquestra. La 19a cursa a Barcelona, gener de 2025.', fit: 'contain' },
                    cta: { label: 'Detalls de l’esdeveniment', href: '/events/12' },
                },
            ],
        },
    },
};
