import { DOCUMENT } from '@angular/common';
import { DestroyRef, Service, computed, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

import { UI } from './ui';

export type Lang = 'es' | 'en';

/** `/en` and `/en/...` are English; everything else is Spanish. */
export function langFromUrl(url: string): Lang {
  return /^\/en(\/|$|#|\?)/.test(url) ? 'en' : 'es';
}

/** Same page in the other language: `/legal/x` ⇄ `/en/legal/x`. */
export function switchLangUrl(url: string, target: Lang): string {
  const path = url.split(/[?#]/)[0] ?? '/';
  const base = path.replace(/^\/en(?=\/|$)/, '') || '/';
  if (target === 'es') return base;
  return base === '/' ? '/en' : `/en${base}`;
}

/**
 * Current language, derived from the URL (so every prerendered route has a fixed
 * language). Also keeps `<html lang>` in sync.
 */
@Service()
export class I18n {
  private readonly router = inject(Router);
  readonly lang = signal<Lang>(langFromUrl(this.router.url));
  /** UI strings for the current language. */
  readonly t = computed(() => UI[this.lang()]);
  /** Home path for the current language (`/` or `/en`). */
  readonly home = computed(() => (this.lang() === 'en' ? '/en' : '/'));
  readonly url = signal(this.router.url);

  constructor() {
    const subscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.url.set(event.urlAfterRedirects);
        this.lang.set(langFromUrl(event.urlAfterRedirects));
      }
    });
    inject(DestroyRef).onDestroy(() => subscription.unsubscribe());

    const document = inject(DOCUMENT);
    effect(() => {
      document.documentElement.lang = this.lang() === 'en' ? 'en' : 'es-CO';
    });
  }

  /** Path inside the current language: `path('/legal/x')` → `/en/legal/x` in English. */
  path(path: string): string {
    if (this.lang() !== 'en') return path;
    return path === '/' ? '/en' : `/en${path}`;
  }

  /** URL of the current page in the other language. */
  otherLangUrl(): string {
    return switchLangUrl(this.url(), this.lang() === 'en' ? 'es' : 'en');
  }
}
