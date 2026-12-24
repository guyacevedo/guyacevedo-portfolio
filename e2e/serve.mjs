// Minimal static server that mimics firebase.json (cleanUrls, trailingSlash: false, 404.html)
// so the e2e suite tests the prerendered site the way Firebase Hosting serves it.
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const target =
  process.argv.includes('staging') || process.env.SITE_ENV === 'staging' ? 'staging' : 'production';

const port = Number(process.env.PORT ?? 4400);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
};

// Same security headers as Firebase (CSP included), so e2e catches blocked inline scripts.
const firebase = JSON.parse(readFileSync(join(import.meta.dirname, '../firebase.json'), 'utf8'));
const site = firebase.hosting.find((h) => h.target === target);
const root = normalize(join(import.meta.dirname, '..', site.public));
const globalHeaders = Object.fromEntries(
  site.headers
    .filter((rule) => rule.source === '**')
    .flatMap((rule) => rule.headers.map((h) => [h.key, h.value]))
    .filter(([key]) => key !== 'Strict-Transport-Security'),
);
// upgrade-insecure-requests would break plain http://localhost.
if (globalHeaders['Content-Security-Policy']) {
  globalHeaders['Content-Security-Policy'] = globalHeaders['Content-Security-Policy'].replace(
    /;\s*upgrade-insecure-requests/,
    '',
  );
}

const isFile = (path) => existsSync(path) && statSync(path).isFile();

function resolve(urlPath) {
  const path = normalize(join(root, decodeURIComponent(urlPath)));
  if (!path.startsWith(root)) return null;
  for (const candidate of [path, `${path}.html`, join(path, 'index.html')]) {
    if (isFile(candidate)) return candidate;
  }
  return null;
}

createServer((req, res) => {
  const urlPath = new URL(req.url ?? '/', 'http://localhost').pathname;
  if (urlPath.length > 1 && urlPath.endsWith('/')) {
    res.writeHead(301, { Location: urlPath.slice(0, -1) }).end();
    return;
  }
  const file = resolve(urlPath);
  const status = file ? 200 : 404;
  const body = file ?? join(root, '404.html');
  if (!isFile(body)) {
    res.writeHead(404).end('Not found');
    return;
  }
  res.writeHead(status, {
    ...globalHeaders,
    'Content-Type': types[extname(body)] ?? 'application/octet-stream',
  });
  createReadStream(body).pipe(res);
}).listen(port, () => console.log(`e2e server on http://localhost:${port}`));
