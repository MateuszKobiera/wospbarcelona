import type { BlogPostI18n } from '@/content/blog-i18n';
import { buildPost } from '@/content/news/_shared';
import { kataloniaPolonia } from '@/content/news/katalonia-polonia';
import { wynik33Finalu } from '@/content/news/wynik-33-finalu';
import { jakDzialaWosp } from '@/content/news/jak-dziala-wosp';
import { polandrock2025 } from '@/content/news/polandrock-2025';
import { wolontariatBarcelona } from '@/content/news/wolontariat-barcelona';
import { cel34Finalu } from '@/content/news/cel-34-finalu';
import { abcFinalu } from '@/content/news/abc-finalu';
import { sztabyZagraniczne34 } from '@/content/news/sztaby-zagraniczne-34';
import { wynik34Finalu } from '@/content/news/wynik-34-finalu';
import { polandrock2026 } from '@/content/news/polandrock-2026';
import { wolontariusze35 } from '@/content/news/wolontariusze-35';
import { praktykiStudenckie } from '@/content/news/praktyki-studenckie';
import { papiezSagrada } from '@/content/news/papiez-sagrada-familia';
import { tourDeFranceBarcelona } from '@/content/news/tour-de-france-barcelona';
import { kosztyZycia2026 } from '@/content/news/koszty-zycia-2026';
import { sponsorzyRozwoj } from '@/content/news/sponsorzy-rozwoj';
import { deliciasCukiernia } from '@/content/news/delicias-by-bea-cukiernia';
import { lalkaKino } from '@/content/news/lalka-kino-barcelona';
import { kosmoHisplano35 } from '@/content/news/kosmo-hisplano-35-final';
import { owsiakOrkiestraGraDalej } from '@/content/news/owsiak-rezygnacja-orkiestra-gra-dalej';
import { grafiki2027 } from '@/content/news/grafiki-2027-szukamy-sponsorow';
import { kolorowanki35 } from '@/content/news/kolorowanki-35-final';
import { piwaRzemieslnicze } from '@/content/news/piwa-rzemieslnicze-sponsorzy';
import { najciekawszeLicytacje } from '@/content/news/najciekawsze-licytacje-wosp';
import { laMaratoTv3 } from '@/content/news/la-marato-tv3-kuzyn-wosp';
import { swiatelkoIWinogrona } from '@/content/news/swiatelko-do-nieba-i-12-winogron';
import { odliczanie30Dni } from '@/content/news/odliczanie-30-dni-do-35-finalu';
import { wczesniakiKatalonia } from '@/content/news/wczesniaki-w-katalonii-bcnatal';
import { wospWLiczbach } from '@/content/news/wosp-w-liczbach-1993-2026';
import { reisIOrszak } from '@/content/news/reis-magos-cavalcada-i-orszak';

import { bieg2027Zapisy } from '@/content/news/bieg-policz-sie-z-cukrzyca-2027-zapisy';
import { biegOstatnieDni } from '@/content/news/bieg-ostatnie-dni-zapisow';

/**
 * Data-driven articles (one file per article in `src/content/news/`).
 * To add an article: create a new file exporting a `NewsSource` and add it to this list.
 * Every article page automatically shows 3 "related" articles (see `src/components/RelatedPosts.tsx`).
 */
export const newsPostsI18n: BlogPostI18n[] = [
    kataloniaPolonia,
    wynik33Finalu,
    jakDzialaWosp,
    polandrock2025,
    wolontariatBarcelona,
    cel34Finalu,
    abcFinalu,
    sztabyZagraniczne34,
    wynik34Finalu,
    polandrock2026,
    wolontariusze35,
    praktykiStudenckie,
    papiezSagrada,
    tourDeFranceBarcelona,
    kosztyZycia2026,
    sponsorzyRozwoj,
    deliciasCukiernia,
    lalkaKino,
    kosmoHisplano35,
    piwaRzemieslnicze,
    grafiki2027,
    kolorowanki35,
    bieg2027Zapisy,
    biegOstatnieDni,
    owsiakOrkiestraGraDalej,
    // Scheduled (hidden until their `date`, see blog-i18n.tsx)
    najciekawszeLicytacje,
    laMaratoTv3,
    swiatelkoIWinogrona,
    odliczanie30Dni,
    wczesniakiKatalonia,
    wospWLiczbach,
    reisIOrszak,
].map(buildPost);
