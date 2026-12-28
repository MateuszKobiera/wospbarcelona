// Tab labels of the "About us" page — kept in a tiny module so the Header can import them cheaply.
export type AboutTabKey = 'wosp' | 'scale' | 'support' | 'world' | 'staffs' | 'barcelona';

export const ABOUT_TAB_ORDER: AboutTabKey[] = ['wosp', 'scale', 'support', 'world', 'staffs', 'barcelona'];

const labels: Record<string, Record<AboutTabKey, string>> = {
  pl: { wosp: 'Czym jest WOŚP', scale: 'Skala i media', support: 'Co wspiera', world: 'Za granicą i Polonia', staffs: 'Sztaby', barcelona: 'Sztab Barcelona' },
  en: { wosp: 'What is WOŚP', scale: 'Scale and media', support: 'What it supports', world: 'Abroad and Polonia', staffs: 'Staffs', barcelona: 'WOŚP Barcelona' },
  es: { wosp: 'Qué es WOŚP', scale: 'Escala y medios', support: 'Qué apoya', world: 'En el extranjero y Polonia', staffs: 'Cuarteles', barcelona: 'WOŚP Barcelona' },
  ca: { wosp: 'Què és WOŚP', scale: 'Escala i mitjans', support: 'Què dona suport', world: 'A l’estranger i Polònia', staffs: 'Quarters', barcelona: 'WOŚP Barcelona' },
};

export function getAboutTabLabels(locale: string): Record<AboutTabKey, string> {
  return labels[locale] ?? labels.pl;
}
