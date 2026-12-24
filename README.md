# Guy Acevedo · Portafolio

Portafolio profesional de Guy Acevedo, Ingeniero de Sistemas. Sitio estático prerenderizado con Angular 22.

**Producción:** https://guyacevedo.dev

## Stack

- Angular 22 (zoneless, standalone, signals, prerender estático)
- Tailwind CSS v4 con tokens de diseño propios (modo claro, oscuro y alto contraste)
- `@ngrx/signals` (SignalStore) para preferencias y chat de preguntas frecuentes
- Vitest + axe-core para pruebas y accesibilidad
- ESLint (angular-eslint) + Prettier, Husky + lint-staged
- Firebase Hosting, GitHub Actions (CI + vistas previas por PR + producción desde `main`)

## Requisitos

- Node 24 (`.nvmrc`)
- pnpm 10 (`corepack enable`)

## Primeros pasos

```bash
pnpm install        # también crea tus archivos de configuración locales
pnpm start          # http://localhost:4200
```

## Configuración

El repositorio solo incluye ejemplos. `pnpm install` crea las copias locales que falten, sin pisar las que ya tengas, y Git las ignora. Con los valores de ejemplo el sitio arranca, compila y pasa las pruebas; para publicarlo necesitas tu propio proyecto de Firebase.

| Ejemplo en el repositorio                 | Copia local (ignorada)                                                   | Qué contiene                                        |
| ----------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------- |
| `src/environments/environment.example.ts` | `environment.ts`, `environment.staging.ts`, `environment.development.ts` | Dirección del sitio y configuración web de Firebase |
| `.firebaserc.example`                     | `.firebaserc`                                                            | Proyectos de Firebase                               |
| `firebase.example.json`                   | `firebase.json`                                                          | Hosting y cabeceras de seguridad                    |
| `AGENTS.example.md`, `CLAUDE.example.md`  | `AGENTS.md`, `CLAUDE.md`                                                 | Reglas para asistentes de IA                        |
| `.mcp.example.json`                       | `.mcp.json`                                                              | Servidor MCP de Angular                             |

Para volver a crear una copia, bórrala y ejecuta `pnpm setup:local`. Si colaboras en este proyecto y necesitas los valores reales, pídeselos a Guy Acevedo; no los subas en un commit ni los pegues en un issue.

## Comandos

| Comando              | Qué hace                                                        |
| -------------------- | --------------------------------------------------------------- |
| `pnpm start`         | Servidor de desarrollo                                          |
| `pnpm test`          | Pruebas unitarias                                               |
| `pnpm test:coverage` | Pruebas con cobertura mínima                                    |
| `pnpm lint`          | ESLint de TypeScript y plantillas                               |
| `pnpm format`        | Prettier, ordena también las clases de Tailwind                 |
| `pnpm build`         | Genera el sitio estático en `dist/guyacevedo-portfolio/browser` |
| `pnpm preview`       | Sirve el build como Firebase (URLs limpias, 404) en :4400       |
| `pnpm e2e:install`   | Instala Chromium para Playwright (una vez)                      |
| `pnpm e2e`           | Pruebas de extremo a extremo con axe (requiere `pnpm build`)    |
| `pnpm verify`        | Lint, formato, pruebas y build                                  |

## Estructura

```text
src/
├── app/
│   ├── core/        # config del sitio, SEO, preferencias (SignalStore), consentimiento
│   ├── shared/      # ui/ (logo, botones, chips) y directives/ (animaciones)
│   ├── layout/      # header, footer, botones flotantes, panel de accesibilidad
│   └── features/    # home, faq-chat, legal, not-found (todas lazy)
├── content/legal/   # textos legales en Markdown
├── environments/
├── testing/         # utilidades de pruebas (axe)
└── styles.css       # Tailwind + tokens de diseño + animaciones base
```

## Calidad

- Pruebas unitarias con Vitest y cobertura mínima obligatoria; revisión de accesibilidad con axe.
- Pruebas de extremo a extremo con Playwright en escritorio y celular: cada página sin errores de consola, sin desplazamiento lateral, con etiquetas SEO y WCAG 2.1 AA.
- Seguridad: CSP estricta con hashes generados en cada build (`scripts/csp.mjs`), HSTS y demás cabeceras en `firebase.example.json`. Sin secretos en el repositorio.
- SEO y respuestas de IA: metadatos por página, datos estructurados (schema.org), `sitemap.xml`, `llms.txt` y `llms-full.txt` generados desde los datos del sitio.

## Entornos

| Entorno    | Rama      | Archivo                  | En Google |
| ---------- | --------- | ------------------------ | --------- |
| Producción | `main`    | `environment.ts`         | Sí        |
| Pruebas    | `develop` | `environment.staging.ts` | No        |

Cada entorno usa su propio proyecto de Firebase, con los alias `production` y `staging` de `.firebaserc`. Las imágenes `public/og/` llevan el dominio escrito.

## Despliegue

| Evento           | Flujo        | Resultado                                                     |
| ---------------- | ------------ | ------------------------------------------------------------- |
| PR a `develop`   | `ci.yml`     | Lint, formato, pruebas con cobertura, auditoría, builds y e2e |
| Push a `develop` | `deploy.yml` | CI → sitio de pruebas → e2e contra ese sitio                  |
| PR a `main`      | `deploy.yml` | CI → vista previa `pr-<número>` (7 días) → e2e contra esa URL |
| Push a `main`    | `deploy.yml` | CI → producción → e2e contra producción                       |

El despliegue automático está apagado hasta crear en GitHub la variable de repositorio `DEPLOY_ENABLED` = `true` (Settings > Secrets and variables > Actions > Variables). Los PR de forks nunca despliegan.

Configuración única en GitHub (Settings):

- **Secrets and variables > Actions > Secrets:** `ENVIRONMENT_PRODUCTION`, `ENVIRONMENT_STAGING` y `FIREBASERC`, cada uno con su archivo en base64 (`base64 -i .firebaserc | tr -d '\n'`). Sin ellos, CI usa los ejemplos y el despliegue se detiene.
- **Environments `production`, `staging` y `preview` > variables:** `GCP_WIF_PROVIDER` y `GCP_SERVICE_ACCOUNT` del proyecto de cada uno (Workload Identity Federation, sin claves).

Despliegue manual:

```bash
pnpm deploy:staging
pnpm deploy:production
```

## Licencia

Código bajo licencia MIT. Textos, fotos y diseño © Guy Acevedo; no se permite reutilizarlos sin autorización.
