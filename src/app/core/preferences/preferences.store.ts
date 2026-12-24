import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, effect, inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

export type FontScale = 0.9 | 1 | 1.12 | 1.25;

export interface Preferences {
  dark: boolean;
  highContrast: boolean;
  underlineLinks: boolean;
  reduceMotion: boolean;
  readableFont: boolean;
  bigCursor: boolean;
  fontScale: FontScale;
}

export const DEFAULT_PREFERENCES: Preferences = {
  dark: false,
  highContrast: false,
  underlineLinks: false,
  reduceMotion: false,
  readableFont: false,
  bigCursor: false,
  fontScale: 1,
};

const STORAGE_KEY = 'ga-preferences';
export type BooleanPreference = Exclude<keyof Preferences, 'fontScale'>;

const CSS_CLASSES: Record<BooleanPreference, string> = {
  dark: 'dark',
  highContrast: 'high-contrast',
  underlineLinks: 'underline-links',
  reduceMotion: 'reduce-motion',
  readableFont: 'readable-font',
  bigCursor: 'big-cursor',
};

/** Theme and accessibility preferences, persisted per browser and applied to <html>. */
export const PreferencesStore = signalStore(
  { providedIn: 'root' },
  withState<Preferences>(DEFAULT_PREFERENCES),
  withMethods((store) => ({
    toggle(key: BooleanPreference): void {
      patchState(store, { [key]: !store[key]() });
    },
    setFontScale(fontScale: FontScale): void {
      patchState(store, { fontScale });
    },
    reset(): void {
      patchState(store, DEFAULT_PREFERENCES);
    },
  })),
  withHooks((store) => {
    const document = inject(DOCUMENT);
    const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    return {
      onInit(): void {
        if (!isBrowser) return;
        try {
          const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) ?? 'null',
          ) as Partial<Preferences> | null;
          if (saved) patchState(store, { ...DEFAULT_PREFERENCES, ...saved });
        } catch {
          // Storage unavailable or corrupt: keep defaults.
        }
        effect(() => {
          const state: Preferences = {
            dark: store.dark(),
            highContrast: store.highContrast(),
            underlineLinks: store.underlineLinks(),
            reduceMotion: store.reduceMotion(),
            readableFont: store.readableFont(),
            bigCursor: store.bigCursor(),
            fontScale: store.fontScale(),
          };
          const root = document.documentElement;
          for (const [key, cssClass] of Object.entries(CSS_CLASSES)) {
            root.classList.toggle(cssClass, state[key as BooleanPreference]);
          }
          root.style.setProperty('--font-scale', String(state.fontScale));
          // Large text: the header switches to the compact (menu button) layout.
          root.classList.toggle('font-large', state.fontScale >= 1.12);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          } catch {
            // Ignore quota / privacy mode errors.
          }
        });
      },
    };
  }),
);
