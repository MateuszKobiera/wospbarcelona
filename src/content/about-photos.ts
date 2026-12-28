// Freely licensed photos (Wikimedia Commons) for the "About us" tabs. Attribution is required by the licences
// and is rendered under every photo. Files live in /public/images/about (Dublin: /public/images/blog/commons).
import type { AboutTabKey } from './about-tabs';

type L = { pl: string; en: string; es: string; ca: string };

export interface AboutPhoto {
  src: string;
  /** 'contain' for portraits (never crop people), 'cover' for wide event shots */
  fit: 'cover' | 'contain';
  caption: L;
  author: string;
  license: string;
  url: string;
}

const file = (name: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name.replace(/ /g, '_'))}`;

const P = {
  owsiakLodz: {
    src: '/images/about/owsiak-lodz-2011.jpg',
    fit: 'contain',
    caption: {
      pl: 'Jerzy Owsiak przy mikrofonie w Manufakturze w Łodzi (2011).',
      en: 'Jerzy Owsiak at the microphone in Manufaktura, Łódź (2011).',
      es: 'Jerzy Owsiak ante el micrófono en Manufaktura, Łódź (2011).',
      ca: 'Jerzy Owsiak davant el micròfon a Manufaktura, Łódź (2011).',
    },
    author: 'Zorro2212',
    license: 'CC BY-SA 3.0',
    url: file('Jurek Owsiak in Manufaktura Łódź 2011.jpg'),
  },
  owsiakSosnowiec: {
    src: '/images/about/owsiak-sosnowiec-rondo-2021.jpg',
    fit: 'contain',
    caption: {
      pl: 'Jerzy Owsiak podpisuje tablicę podczas otwarcia Ronda WOŚP w Sosnowcu (2021) — orkiestrowe serce trafia nawet na rondo.',
      en: 'Jerzy Owsiak signs a board at the opening of the WOŚP Roundabout in Sosnowiec (2021) — the Orchestra’s heart even reaches a roundabout.',
      es: 'Jerzy Owsiak firma un panel en la inauguración de la Rotonda de WOŚP en Sosnowiec (2021): el corazón de la Orquesta llega incluso a una rotonda.',
      ca: 'Jerzy Owsiak signa un panell a la inauguració de la Rotonda de WOŚP a Sosnowiec (2021): el cor de l’Orquestra arriba fins i tot a una rotonda.',
    },
    author: 'Krzysztof Popławski',
    license: 'CC BY-SA 4.0',
    url: file('Jerzy Owsiak; Otwarcie Ronda Wielkiej Orkiestry Świątecznej Pomocy w Sosnowcu; Środula.jpg'),
  },
  krakowSwiatelko: {
    src: '/images/about/wosp-krakow-33-swiatelko.jpg',
    fit: 'cover',
    caption: {
      pl: '„Światełko do nieba” na Rynku Głównym w Krakowie podczas 33. Finału (2025).',
      en: '“Light to the Sky” on the Main Market Square in Kraków during the 33rd Finale (2025).',
      es: '«Luz al cielo» en la Plaza del Mercado de Cracovia durante la 33.ª Final (2025).',
      ca: '«Llum al cel» a la Plaça del Mercat de Cracòvia durant la 33a Final (2025).',
    },
    author: 'Igor123121',
    license: 'CC BY-SA 4.0',
    url: file('33rd Finale of the Wielka Orkiestra Świątecznej Pomocy (Great Orchestra of Christmas Charity), Światełko do nieba (A light to heaven), Market square, Old Town, Krakow, Poland.jpg'),
  },
  krakowScena: {
    src: '/images/about/wosp-krakow-33-scena.jpg',
    fit: 'cover',
    caption: {
      pl: 'Duże miasto: scena na Rynku Głównym w Krakowie podczas 33. Finału (2025), z licznikiem wyniku na wieży ratuszowej.',
      en: 'A big city: the stage on Kraków’s Main Market Square during the 33rd Finale (2025), with the running total on the Town Hall Tower.',
      es: 'Una gran ciudad: el escenario en la Plaza del Mercado de Cracovia durante la 33.ª Final (2025), con el contador del resultado en la torre del ayuntamiento.',
      ca: 'Una gran ciutat: l’escenari a la Plaça del Mercat de Cracòvia durant la 33a Final (2025), amb el comptador del resultat a la torre de l’ajuntament.',
    },
    author: 'Igor123121',
    license: 'CC BY-SA 4.0',
    url: file('33rd Finale of the Wielka Orkiestra Świątecznej Pomocy (Great Orchestra of Christmas Charity), scene, Main Market square, Old Town, Krakow, Poland.jpg'),
  },
  poznan: {
    src: '/images/about/wosp-poznan-2024.jpg',
    fit: 'cover',
    caption: {
      pl: 'Duże miasto: koncert pod czerwono podświetlonym diabelskim młynem w Poznaniu (Finał 2024).',
      en: 'A big city: a concert beneath a red-lit Ferris wheel in Poznań (2024 Finale).',
      es: 'Una gran ciudad: concierto bajo una noria iluminada de rojo en Poznań (Final de 2024).',
      ca: 'Una gran ciutat: concert sota una nòria il·luminada de vermell a Poznań (Final de 2024).',
    },
    author: 'Klapi',
    license: 'CC BY-SA 4.0',
    url: file('WOŚP 2024 Poznań koncert VaBank.jpg'),
  },
  sanok2014: {
    src: '/images/about/wosp-sanok-2014.jpg',
    fit: 'cover',
    caption: {
      pl: 'Małe miasto: koncert na rynku w Sanoku (styczeń 2014) — scena, publiczność w czapkach mikołajkowych i polsko-niemieckie banery.',
      en: 'A small town: a concert on the market square in Sanok (January 2014) — a stage, an audience in Santa hats and Polish-German banners.',
      es: 'Una ciudad pequeña: concierto en la plaza del mercado de Sanok (enero de 2014), con escenario, público con gorros de Papá Noel y pancartas polaco-alemanas.',
      ca: 'Una ciutat petita: concert a la plaça del mercat de Sanok (gener de 2014), amb escenari, públic amb gorros de Pare Noel i pancartes polonès-alemanyes.',
    },
    author: 'Silar',
    license: 'CC BY-SA 3.0',
    url: file('02014. Großes Orchester der Weihnachtshilfe spielt in Sanok am 12.1.2014.jpg'),
  },
  sanok2021: {
    src: '/images/about/wosp-sanok-2021.jpg',
    fit: 'cover',
    caption: {
      pl: 'Małe miasto: wolontariusze z puszką przed ratuszem w Sanoku podczas 29. Finału (2021), w środku zimy i śniegu.',
      en: 'A small town: volunteers with a collection tin in front of the town hall in Sanok during the 29th Finale (2021), in the middle of winter snow.',
      es: 'Una ciudad pequeña: voluntarios con una hucha frente al ayuntamiento de Sanok durante la 29.ª Final (2021), en pleno invierno nevado.',
      ca: 'Una ciutat petita: voluntaris amb una guardiola davant l’ajuntament de Sanok durant la 29a Final (2021), en ple hivern nevat.',
    },
    author: 'Silar',
    license: 'CC BY-SA 4.0',
    url: file('02021 0193(1) (2) WOŚP in Sanok.jpg'),
  },
  bielsko: {
    src: '/images/about/wosp-bielsko-biala-2024.jpg',
    fit: 'cover',
    caption: {
      pl: 'Punkt wolontariuszy w Bielsku-Białej podczas 32. Finału (2024) — czerwone serduszka, puszka i hasło „Płuca po pandemii”.',
      en: 'A volunteer stand in Bielsko-Biała during the 32nd Finale (2024) — red hearts, a tin and the motto “Lungs after the pandemic”.',
      es: 'Un puesto de voluntarios en Bielsko-Biała durante la 32.ª Final (2024): corazones rojos, una hucha y el lema «Pulmones tras la pandemia».',
      ca: 'Un punt de voluntaris a Bielsko-Biała durant la 32a Final (2024): cors vermells, una guardiola i el lema «Pulmons després de la pandèmia».',
    },
    author: 'Silar',
    license: 'CC BY-SA 4.0',
    url: file('02024 0923 Great Final of the Great Orchestra of Christmas Charity, Bielsko-Biała.jpg'),
  },
  dublin: {
    src: '/images/blog/commons/wosp-dublin-2007.jpg',
    fit: 'cover',
    caption: {
      pl: 'Za granicą: koncert WOŚP w Dublinie w 2007 roku — Polonia gra z Orkiestrą od wielu lat.',
      en: 'Abroad: a WOŚP concert in Dublin in 2007 — the Polish diaspora has played with the Orchestra for many years.',
      es: 'En el extranjero: concierto de WOŚP en Dublín en 2007; la diáspora polaca toca con la Orquesta desde hace muchos años.',
      ca: 'A l’estranger: concert de WOŚP a Dublín el 2007; la diàspora polonesa toca amb l’Orquestra des de fa molts anys.',
    },
    author: 'Michal Osmenda',
    license: 'CC BY-SA 2.0',
    url: file('Wielka Orkiestra Świątecznej Pomocy 2007, Dublin (357212881).jpg'),
  },
} satisfies Record<string, AboutPhoto>;

/** Photos placed next to the section with the given index (sections = base + extra sections, in order). */
const placement: Partial<Record<AboutTabKey, Record<number, AboutPhoto[]>>> = {
  wosp: {
    0: [P.owsiakLodz], // where it came from
    1: [P.owsiakSosnowiec], // who WOŚP is
    2: [P.bielsko], // how it works in practice
    3: [P.krakowSwiatelko], // traditions
  },
  world: {
    0: [P.dublin],
  },
  staffs: {
    0: [P.sanok2021], // what a staff is
    1: [P.krakowScena, P.sanok2014], // big and small
    3: [P.poznan], // how a staff works from the inside
  },
};

export type LocalizedPhoto = Omit<AboutPhoto, 'caption'> & { caption: string };

export function getAboutPhotos(tab: AboutTabKey, locale: string): Record<number, LocalizedPhoto[]> {
  const key = (['pl', 'en', 'es', 'ca'].includes(locale) ? locale : 'pl') as keyof L;
  const out: Record<number, LocalizedPhoto[]> = {};
  Object.entries(placement[tab] ?? {}).forEach(([idx, photos]) => {
    out[Number(idx)] = photos.map((ph) => ({ ...ph, caption: ph.caption[key] }));
  });
  return out;
}
