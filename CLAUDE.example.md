# CLAUDE.md

> Example file. `pnpm install` copies it to `CLAUDE.md` (ignored by Git): adapt that copy to your own project.

Guidance for Claude Code in this repository.

**[AGENTS.md](./AGENTS.md) is authoritative.** Read it before non-trivial changes. Highlights that affect tool use:

- Never run `git commit` / `git push` without explicit authorization from the owner.
- Use `pnpm` only. Run `pnpm verify` before saying a task is done.
- Never commit `src/environments/environment*.ts`, `.firebaserc` or `firebase.json`: only their examples (`scripts/setup.mjs`).
- Code in English, UI text in Spanish + English (`core/i18n`), docs in Spanish.

## Architecture in one minute

- Angular 22 zoneless, static prerender (`outputMode: "static"`). All routes in `app.routes.server.ts` are `RenderMode.Prerender`; dynamic segments need `getPrerenderParams`.
- `core/` singletons: `config/site.config.ts` (contact data, `whatsappUrl()`), `seo/`, `preferences/` (SignalStore: theme + accessibility, persisted, applies classes to `<html>`), `consent/` (cookie banner + analytics, phase 7).
- `shared/ui` presentational components, `shared/directives` motion directives (`appReveal`, …).
- `layout/` header, footer, floating actions, accessibility panel.
- `features/*` lazy pages; each with `data/` (typed content) and, if stateful, `data-access/` (store).
- Design tokens are CSS variables in `src/styles.css`, exposed to Tailwind through `@theme inline` (`bg-bg`, `text-ink`, `text-ink-2`, `bg-surface`, `text-accent`, `bg-whatsapp`, `font-display`, `font-note`, `font-brand`).

## i18n

- `I18n` service: `lang()` comes from the URL (`/en` prefix), `t()` returns the strings of `core/i18n/ui.ts`, `home()` / `path()` build links in the current language, `otherLangUrl()` powers the ES · EN switch.
- Every route exists twice (`''` and `'en'`), both prerendered. Legal texts: `src/content/legal/*.md` (es) and `src/content/legal/en/*.md` (en, `{{email}}` is replaced from site.config).

## Testing

- Vitest via `ng test`. Setup in `src/test-setup.ts` (IntersectionObserver / matchMedia stubs).
- Shared components include an axe check: `a11yViolations()` from `src/testing/axe.ts`.
- Coverage thresholds are enforced in `angular.json` (80/70/80/80).
- `src/testing/intersection-observer.ts`: fake observer; call `intersect(el)` to simulate scrolling into view. localStorage is cleared before every test.
- E2E: Playwright in `e2e/` against the prerendered build served by `e2e/serve.mjs` (mimics firebase.json: cleanUrls, 404.html). `pnpm build && pnpm e2e`. Covers every page (axe WCAG 2.1 AA, SEO tags, no sideways scroll, no console errors or failed requests), cookie notice, dark mode without flash, anchor navigation, mobile menu, large text, FAQ chat. `E2E_BASE_URL=<url> pnpm e2e` runs it against a deployed site.

## Angular best practices (CLI defaults kept)

- Prefer `@Service()` for new singletons, Signal Forms for forms, `NgOptimizedImage` for static images, `linkedSignal()` for synced derived state.
- Don't assume globals (`new Date()`, `window`) in templates or during prerender.

## Inline scripts and CSP

Critical-CSS inlining is off (`angular.json`): it dropped the `.dark` / `.high-contrast` rules and painted a white page before dark mode. The build still has inline scripts: the theme preload in `src/index.html` and Angular event replay. Their SHA-256 hashes must be in the CSP of `firebase.json`, or the browser blocks them (the full stylesheet would never load). `scripts/csp.mjs` runs after every `pnpm build` and writes the hashes into the local `firebase.json` (ignored by Git). To change a header, edit `firebase.example.json` too. `pnpm check:csp` (CI) fails if they are out of sync, and the e2e server sends the same CSP, so a blocked script fails the e2e suite.

## SEO and AEO (phase 7)

- `core/seo/seo.ts` (`Seo.update`) sets description, canonical, hreflang, Open Graph and Twitter tags on every page; `structured-data.ts` builds the schema.org graph (Person, WebSite, ProfilePage, FAQPage) written only at prerender time.
- `public/llms.txt`, `public/llms-full.txt` and `public/sitemap.xml` are generated from the site data by `scripts/generate-seo-files.mts` (`pnpm gen:seo`, runs on every `pnpm build`). Do not edit them by hand.
- The WhatsApp number is never written as text, also not in llms files.
- Social preview images: `public/og/og-es.jpg`, `og-en.jpg` (1200×630). Icons and manifest: `public/icons/`, `public/manifest.webmanifest`.
