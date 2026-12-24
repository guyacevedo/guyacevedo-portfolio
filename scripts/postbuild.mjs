// Firebase Hosting serves /404.html for unknown URLs: use the prerendered not-found page.
import { copyFileSync, existsSync } from 'node:fs';

import { OUT as out } from './target.mjs';
const source = `${out}/404/index.html`;
if (!existsSync(source)) {
  console.error(`Missing ${source}: is the /404 route prerendered?`);
  process.exit(1);
}
copyFileSync(source, `${out}/404.html`);
console.log('Copied 404/index.html → 404.html');

// Allow the build's inline scripts in the CSP (see scripts/csp.mjs).
await import('./csp.mjs');
