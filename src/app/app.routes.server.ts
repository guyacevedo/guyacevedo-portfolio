import { RenderMode, ServerRoute } from '@angular/ssr';

import { LEGAL_SLUGS } from './features/legal/legal-documents';

const legalParams = async () => LEGAL_SLUGS.map((slug) => ({ slug }));

/** Everything is prerendered at build time (static output, no server). */
export const serverRoutes: ServerRoute[] = [
  { path: 'legal/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: legalParams },
  { path: 'en/legal/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: legalParams },
  { path: '404', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Prerender },
];
