import type { Lang } from '@core/i18n/i18n';
import accessibilityEn from '../../../content/legal/en/accessibility.md';
import cookiesEn from '../../../content/legal/en/cookies.md';
import dataPolicyEn from '../../../content/legal/en/data-policy.md';
import termsEn from '../../../content/legal/en/terms.md';
import accessibility from '../../../content/legal/declaracion-accesibilidad.md';
import cookies from '../../../content/legal/politica-cookies.md';
import dataPolicy from '../../../content/legal/politica-tratamiento-datos.md';
import terms from '../../../content/legal/terminos-de-uso.md';

/** Markdown source of each legal document, by language and slug. */
export const LEGAL_CONTENT: Record<Lang, Record<string, string>> = {
  es: {
    'tratamiento-datos': dataPolicy,
    terminos: terms,
    accesibilidad: accessibility,
    cookies,
  },
  en: {
    'tratamiento-datos': dataPolicyEn,
    terminos: termsEn,
    accesibilidad: accessibilityEn,
    cookies: cookiesEn,
  },
};
