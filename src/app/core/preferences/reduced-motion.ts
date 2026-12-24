import { isPlatformBrowser } from '@angular/common';
import { DestroyRef, PLATFORM_ID, Signal, computed, inject, signal } from '@angular/core';

import { PreferencesStore } from './preferences.store';

/**
 * True when motion must be avoided: the visitor enabled "Detener animaciones"
 * in the accessibility panel or the OS asks for reduced motion.
 * Must be called in an injection context.
 */
export function injectReducedMotion(): Signal<boolean> {
  const store = inject(PreferencesStore);
  const systemPrefers = signal(false);

  if (isPlatformBrowser(inject(PLATFORM_ID)) && typeof matchMedia === 'function') {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    systemPrefers.set(query.matches);
    const onChange = (event: MediaQueryListEvent) => systemPrefers.set(event.matches);
    query.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => query.removeEventListener('change', onChange));
  }

  return computed(() => store.reduceMotion() || systemPrefers());
}
