'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';

const STORAGE_KEY = 'wosp-age-18-confirmed';

const TEXTS: Record<string, { title: string; text: string; yes: string; no: string; back: string }> = {
  pl: {
    title: 'Treść dla osób pełnoletnich',
    text: 'Ten artykuł dotyczy produktów alkoholowych i jest przeznaczony wyłącznie dla osób, które ukończyły 18 lat. Potwierdź swój wiek, aby go przeczytać.',
    yes: 'Mam ukończone 18 lat',
    no: 'Nie mam 18 lat',
    back: 'Wróć do aktualności',
  },
  en: {
    title: 'Content for adults only',
    text: 'This article concerns alcoholic products and is intended only for people aged 18 or over. Please confirm your age to read it.',
    yes: 'I am 18 or over',
    no: 'I am under 18',
    back: 'Back to news',
  },
  es: {
    title: 'Contenido solo para adultos',
    text: 'Este artículo trata sobre productos con alcohol y está destinado solo a mayores de 18 años. Confirma tu edad para leerlo.',
    yes: 'Tengo 18 años o más',
    no: 'Soy menor de 18 años',
    back: 'Volver a las noticias',
  },
  ca: {
    title: 'Contingut només per a adults',
    text: 'Aquest article tracta de productes amb alcohol i està destinat només a majors de 18 anys. Confirma la teva edat per llegir-lo.',
    yes: 'Tinc 18 anys o més',
    no: 'Sóc menor de 18 anys',
    back: 'Tornar a les notícies',
  },
};

/** Hides its children until the visitor confirms to be at least 18 years old (remembered in this browser). */
export function AgeGate({ locale, children }: { locale: string; children: ReactNode }) {
  const [state, setState] = useState<'checking' | 'locked' | 'open' | 'denied'>('checking');
  const t = TEXTS[locale] ?? TEXTS.pl;

  useEffect(() => {
    let confirmed = false;
    try {
      confirmed = window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      /* storage unavailable: ask every time */
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(confirmed ? 'open' : 'locked');
  }, []);

  if (state === 'open') return <>{children}</>;
  if (state === 'checking') return <div className="min-h-64" aria-hidden />;

  return (
    <div className="rounded-xl border border-red-100 bg-red-50/60 p-6 md:p-10 text-center space-y-4">
      <div className="text-3xl font-extrabold text-red-600">18+</div>
      <h2 className="text-xl font-semibold text-gray-900">{t.title}</h2>
      <p className="mx-auto max-w-xl text-gray-800">{t.text}</p>
      {state === 'denied' ? (
        <div>
          <Button asChild className="bg-red-600 text-white hover:bg-red-700">
            <Link href={`/${locale}/news`}>{t.back}</Link>
          </Button>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button
            className="bg-red-600 text-white hover:bg-red-700"
            onClick={() => {
              try {
                window.localStorage.setItem(STORAGE_KEY, '1');
              } catch {
                /* ignore */
              }
              setState('open');
            }}
          >
            {t.yes}
          </Button>
          <Button variant="outline" className="bg-white text-gray-900 hover:bg-gray-100" onClick={() => setState('denied')}>
            {t.no}
          </Button>
        </div>
      )}
    </div>
  );
}
