import { registerLocaleData } from '@angular/common';
import localeEsCo from '@angular/common/locales/es-CO';
import {
  ApplicationConfig,
  LOCALE_ID,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  Router,
  Scroll,
  TitleStrategy,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';

import { filter } from 'rxjs';

import { routes } from './app.routes';
import { PageTitleStrategy } from './core/seo/page-title.strategy';

registerLocaleData(localeEsCo);

/**
 * Anchor links use native scrollIntoView so CSS scroll-padding-top (sticky header)
 * and per-section scroll-margin-top apply. Angular's own anchor scrolling ignores both.
 */
function initAnchorScrolling(): void {
  if (typeof document === 'undefined') return;
  inject(Router)
    .events.pipe(filter((e): e is Scroll => e instanceof Scroll && !!e.anchor))
    .subscribe(({ anchor }) =>
      requestAnimationFrame(() => document.getElementById(anchor ?? '')?.scrollIntoView()),
    );
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'disabled' }),
    ),
    provideAppInitializer(initAnchorScrolling),
    provideClientHydration(withEventReplay()),
    { provide: LOCALE_ID, useValue: 'es-CO' },
    { provide: TitleStrategy, useClass: PageTitleStrategy },
  ],
};
