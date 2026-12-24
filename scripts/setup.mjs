// Creates the local configuration files (ignored by Git) from their committed examples.
//   node scripts/setup.mjs                    → creates only the missing ones (runs on pnpm install)
//   node scripts/setup.mjs --check production → fails if that environment still has example values
//   node scripts/setup.mjs --check staging
// In CI, a base64 secret (ENVIRONMENT_PRODUCTION, ENVIRONMENT_STAGING, FIREBASERC) replaces the
// example. Without secrets (forks, Dependabot) everything builds and passes with the examples.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const ENV_DIR = 'src/environments';
const notPublic = (text) =>
  text
    .replace('production: true', 'production: false')
    .replace('indexable: true', 'indexable: false');

const FILES = [
  {
    path: `${ENV_DIR}/environment.ts`,
    example: `${ENV_DIR}/environment.example.ts`,
    secret: 'ENVIRONMENT_PRODUCTION',
  },
  {
    path: `${ENV_DIR}/environment.staging.ts`,
    example: `${ENV_DIR}/environment.example.ts`,
    secret: 'ENVIRONMENT_STAGING',
    adapt: (text) => notPublic(text).replace('https://example.com', 'https://staging.example.com'),
  },
  {
    path: `${ENV_DIR}/environment.development.ts`,
    example: `${ENV_DIR}/environment.example.ts`,
    adapt: (text) => notPublic(text).replace('https://example.com', 'http://localhost:4200'),
  },
  { path: '.firebaserc', example: '.firebaserc.example', secret: 'FIREBASERC' },
  { path: 'firebase.json', example: 'firebase.example.json' },
  { path: 'AGENTS.md', example: 'AGENTS.example.md' },
  { path: 'CLAUDE.md', example: 'CLAUDE.example.md' },
  { path: '.mcp.json', example: '.mcp.example.json' },
];

if (process.argv.includes('--check')) {
  const staging = process.argv.includes('staging');
  const paths = [`${ENV_DIR}/environment${staging ? '.staging' : ''}.ts`, '.firebaserc'];
  const pending = paths.filter(
    (path) =>
      !existsSync(path) || /example\.com|your-[a-z-]*project/.test(readFileSync(path, 'utf8')),
  );
  if (pending.length) {
    console.error(`Fill in your own values before deploying: ${pending.join(', ')}`);
    process.exit(1);
  }
} else {
  for (const { path, example, secret, adapt = (text) => text } of FILES) {
    const value = secret && process.env[secret];
    if (value) {
      writeFileSync(path, Buffer.from(value, 'base64'));
      console.log(`${path} ← secret ${secret}`);
    } else if (!existsSync(path)) {
      writeFileSync(path, adapt(readFileSync(example, 'utf8')));
      console.log(`${path} ← ${example}`);
    }
  }
}
