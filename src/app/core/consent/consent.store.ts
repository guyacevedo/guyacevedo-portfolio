import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';

/** `unset` = the visitor has not decided yet, so the banner is shown. */
export type AnalyticsConsent = 'unset' | 'granted' | 'denied';

export const CONSENT_STORAGE_KEY = 'ga-consent';

interface ConsentState {
  analytics: AnalyticsConsent;
}

/** Analytics cookie consent (Ley 1581 de 2012), persisted per browser. */
export const ConsentStore = signalStore(
  { providedIn: 'root' },
  withState<ConsentState>({ analytics: 'unset' }),
  withComputed((store) => ({
    showBanner: computed(() => store.analytics() === 'unset'),
    analyticsAllowed: computed(() => store.analytics() === 'granted'),
  })),
  withMethods((store) => ({
    accept(): void {
      patchState(store, { analytics: 'granted' });
    },
    reject(): void {
      patchState(store, { analytics: 'denied' });
    },
    /** Reopens the banner (footer "Cookie settings"). */
    reset(): void {
      patchState(store, { analytics: 'unset' });
    },
  })),
  withHooks((store) => {
    const document = inject(DOCUMENT);
    const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    return {
      onInit(): void {
        if (!isBrowser) return;
        // The banner is prerendered in the HTML (so it paints with the page, not after JS).
        // Read the saved choice after hydration so the first client render matches the server;
        // the inline script in index.html already hides it visually via .consent-set.
        const loaded = signal(false);
        afterNextRender(() => {
          try {
            const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
            if (saved === 'granted' || saved === 'denied') patchState(store, { analytics: saved });
          } catch {
            // Storage unavailable: ask again on every visit.
          }
          loaded.set(true);
        });
        effect(() => {
          const value = store.analytics();
          // Never write before the saved choice has been read.
          if (!loaded()) return;
          document.documentElement.classList.toggle('consent-set', value !== 'unset');
          try {
            if (value === 'unset') localStorage.removeItem(CONSENT_STORAGE_KEY);
            else localStorage.setItem(CONSENT_STORAGE_KEY, value);
          } catch {
            // Ignore quota / privacy mode errors.
          }
        });
      },
    };
  }),
);
