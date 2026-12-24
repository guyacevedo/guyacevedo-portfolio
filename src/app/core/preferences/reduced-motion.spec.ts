import { TestBed } from '@angular/core/testing';

import { PreferencesStore } from './preferences.store';
import { injectReducedMotion } from './reduced-motion';

describe('injectReducedMotion', () => {
  beforeEach(() => localStorage.clear());

  it('follows the accessibility preference', () => {
    const reduced = TestBed.runInInjectionContext(() => injectReducedMotion());
    const store = TestBed.inject(PreferencesStore);
    expect(reduced()).toBe(false);
    store.toggle('reduceMotion');
    expect(reduced()).toBe(true);
  });
});
