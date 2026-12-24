// Keeps the CSP in firebase.json in sync with the inline <script>s of the built site
// (dark-mode preload in index.html, Angular event replay, critical-CSS loader).
//   node scripts/csp.mjs          → writes the hashes into firebase.json (runs after every build)
//   node scripts/csp.mjs --check  → fails if firebase.json is missing a hash (CI)
// Production is the source of the headers: staging gets the same ones plus X-Robots-Tag: noindex.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import * as prettier from 'prettier';

import { OUT } from './target.mjs';

const check = process.argv.includes('--check');

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

const hashes = new Set();
for (const file of htmlFiles(OUT)) {
  const html = readFileSync(file, 'utf8');
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attrs) || /type="application\/(ld\+)?json"/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
  }
}

const config = JSON.parse(readFileSync('firebase.json', 'utf8'));
const site = (target) => config.hosting.find((h) => h.target === target);
const header = site('production')
  .headers.flatMap((rule) => rule.headers)
  .find((h) => h.key === 'Content-Security-Policy');
const directives = header.value.split(';').map((d) => d.trim());
const index = directives.findIndex((d) => d.startsWith('script-src '));
const current = directives[index].split(/\s+/);
const sources = current.slice(1).filter((s) => !s.startsWith("'sha256-"));
const sorted = [...hashes].sort();

const stagingHeaders = () => [
  ...site('production').headers,
  { source: '**', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
];

if (check) {
  const missing = sorted.filter((h) => !current.includes(h));
  if (missing.length) {
    console.error(`CSP in firebase.json is missing:\n${missing.join('\n')}\nRun: pnpm build`);
    process.exit(1);
  }
  if (JSON.stringify(site('staging').headers) !== JSON.stringify(stagingHeaders())) {
    console.error('Staging headers in firebase.json differ from production. Run: pnpm build');
    process.exit(1);
  }
  console.log(`CSP OK (${sorted.length} inline scripts).`);
} else {
  const before = JSON.stringify(config);
  directives[index] = ['script-src', sources[0], ...sorted, ...sources.slice(1)].join(' ');
  header.value = directives.join('; ');
  site('staging').headers = stagingHeaders();
  if (JSON.stringify(config) !== before) {
    const options = (await prettier.resolveConfig('firebase.json')) ?? {};
    const formatted = await prettier.format(JSON.stringify(config), {
      ...options,
      filepath: 'firebase.json',
    });
    writeFileSync('firebase.json', formatted);
    console.log(`Updated headers in firebase.json (${sorted.length} inline scripts).`);
  } else {
    console.log(`CSP up to date (${sorted.length} inline scripts).`);
  }
}
