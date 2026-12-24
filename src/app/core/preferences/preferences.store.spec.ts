import { TestBed } from '@angular/core/testing';

import { DEFAULT_PREFERENCES, PreferencesStore } from './preferences.store';

describe('PreferencesStore', () => {
  beforeEach(() => localStorage.clear());

  it('toggles a preference and applies its class to <html>', () => {
    const store = TestBed.inject(PreferencesStore);
    store.toggle('dark');
    TestBed.tick();
    expect(store.dark()).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('resets to defaults', () => {
    const store = TestBed.inject(PreferencesStore);
    store.toggle('reduceMotion');
    store.setFontScale(1.25);
    store.reset();
    expect(store.reduceMotion()).toBe(DEFAULT_PREFERENCES.reduceMotion);
    expect(store.fontScale()).toBe(1);
  });
});
