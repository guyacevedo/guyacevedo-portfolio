/**
 * Template. `pnpm install` (or `pnpm setup:local`) copies it to environment.ts, environment.staging.ts
 * and environment.development.ts, which are ignored by Git. Fill those copies, never this file.
 */
import type { Environment } from './environment.model';

export const environment: Environment = {
  production: true,
  siteUrl: 'https://example.com',
  indexable: true,
  firebase: {
    apiKey: '',
    authDomain: 'your-project-id.firebaseapp.com',
    projectId: 'your-project-id',
    appId: '',
    measurementId: '',
  },
};
