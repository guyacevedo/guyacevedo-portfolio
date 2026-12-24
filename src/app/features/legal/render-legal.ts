import { marked } from 'marked';

import { SITE } from '@core/config/site.config';
import type { Lang } from '@core/i18n/i18n';
import { environment } from '@env/environment';

import { LEGAL_DOCUMENTS } from './legal-documents';

export interface RenderedLegal {
  updated: string | null;
  html: string;
}

const UPDATED = /^\*\*(?:Última actualización|Last updated):\*\*\s*(.+)$/m;
const EMAIL_FALLBACK: Record<Lang, string> = {
  es: 'los medios de contacto de este sitio',
  en: 'the contact options on this site',
};

/**
 * Converts a legal Markdown file to HTML for the page body:
 * - drops the leading `# Title` (the page renders its own h1),
 * - extracts the "last updated" line for the hero,
 * - replaces `{{email}}` with the public email from site.config and `{{site}}` with the domain,
 * - turns links like `./data-policy` into `/en/legal/tratamiento-datos`.
 */
export function renderLegal(markdown: string, lang: Lang = 'es'): RenderedLegal {
  const updated = UPDATED.exec(markdown)?.[1]?.trim() ?? null;
  let body = markdown
    .replace(/^#\s.+\n+/, '')
    .replace(UPDATED, '')
    .replaceAll('{{email}}', SITE.email || EMAIL_FALLBACK[lang])
    .replaceAll('{{site}}', new URL(environment.siteUrl).host)
    .trim();
  const prefix = lang === 'en' ? '/en' : '';
  for (const doc of LEGAL_DOCUMENTS[lang]) {
    body = body.replaceAll(`](./${doc.file})`, `](${prefix}/legal/${doc.slug})`);
  }
  const html = marked.parse(body, { async: false, gfm: true });
  return { updated, html };
}
