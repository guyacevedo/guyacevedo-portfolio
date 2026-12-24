import type { Lang } from '@core/i18n/i18n';

export interface LegalDocument {
  /** Same slug in both languages, so the language switch keeps the page. */
  slug: string;
  title: string;
  /** Short label for navigation. */
  navLabel: string;
  description: string;
  /** Source file name in src/content/legal (used to rewrite links between documents). */
  file: string;
}

export const LEGAL_SLUGS = ['tratamiento-datos', 'terminos', 'accesibilidad', 'cookies'] as const;

/**
 * Legal pages metadata (light: used by the footer). The Markdown texts are in
 * legal-content.ts so they only load with the legal page chunk.
 */
export const LEGAL_DOCUMENTS: Record<Lang, readonly LegalDocument[]> = {
  es: [
    {
      slug: 'tratamiento-datos',
      title: 'Política de tratamiento de datos personales',
      navLabel: 'Tratamiento de datos',
      description: 'Cómo recojo, uso y protejo tus datos personales (Ley 1581 de 2012).',
      file: 'politica-tratamiento-datos',
    },
    {
      slug: 'terminos',
      title: 'Términos de uso',
      navLabel: 'Términos de uso',
      description: 'Condiciones de uso del portafolio de Guy Acevedo.',
      file: 'terminos-de-uso',
    },
    {
      slug: 'accesibilidad',
      title: 'Declaración de accesibilidad',
      navLabel: 'Accesibilidad',
      description: 'Compromiso de accesibilidad (WCAG 2.1 AA) y cómo reportar una barrera.',
      file: 'declaracion-accesibilidad',
    },
    {
      slug: 'cookies',
      title: 'Política de cookies',
      navLabel: 'Cookies',
      description: 'Qué cookies y almacenamiento local usa este sitio y cómo gestionarlos.',
      file: 'politica-cookies',
    },
  ],
  en: [
    {
      slug: 'tratamiento-datos',
      title: 'Personal Data Processing Policy',
      navLabel: 'Data processing',
      description:
        'How I collect, use and protect your personal data (Colombian Law 1581 of 2012).',
      file: 'data-policy',
    },
    {
      slug: 'terminos',
      title: 'Terms of Use',
      navLabel: 'Terms of use',
      description: "Terms of use of Guy Acevedo's portfolio.",
      file: 'terms',
    },
    {
      slug: 'accesibilidad',
      title: 'Accessibility Statement',
      navLabel: 'Accessibility',
      description: 'Accessibility commitment (WCAG 2.1 AA) and how to report a barrier.',
      file: 'accessibility',
    },
    {
      slug: 'cookies',
      title: 'Cookie Policy',
      navLabel: 'Cookies',
      description: 'Which cookies and local storage this site uses and how to manage them.',
      file: 'cookies',
    },
  ],
};
