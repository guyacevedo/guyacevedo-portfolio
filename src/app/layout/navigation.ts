import type { UiStrings } from '@core/i18n/ui';

export interface NavLink {
  /** Key in UI.nav for the label. */
  key: keyof Pick<
    UiStrings['nav'],
    'home' | 'projects' | 'about' | 'experience' | 'tech' | 'contact'
  >;
  /** Section id on the home page (same in both languages). */
  fragment: string;
}

/** Home sections, in page order. Ids must match the `id` of each section. */
export const NAV_LINKS: readonly NavLink[] = [
  { key: 'home', fragment: 'top' },
  { key: 'projects', fragment: 'proyectos' },
  { key: 'about', fragment: 'sobre-mi' },
  { key: 'experience', fragment: 'experiencia' },
  { key: 'tech', fragment: 'tecnologias' },
  { key: 'contact', fragment: 'contacto' },
];
