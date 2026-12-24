import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CONSENT_STORAGE_KEY, ConsentStore } from '@core/consent/consent.store';
import { a11yViolations, describeViolations } from '../../../testing/axe';
import { CookieBanner } from './cookie-banner';

describe('CookieBanner', () => {
  beforeEach(() => localStorage.clear());

  async function setup() {
    TestBed.configureTestingModule({
      imports: [CookieBanner],
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(CookieBanner);
    await fixture.whenStable();
    await new Promise((resolve) => setTimeout(resolve, 10));
    await fixture.whenStable();
    return {
      fixture,
      el: fixture.nativeElement as HTMLElement,
      store: TestBed.inject(ConsentStore),
    };
  }

  it('shows on first visit and is accessible', async () => {
    const { el } = await setup();
    expect(el.querySelector('.cookie-banner')).not.toBeNull();
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/legal/cookies');
    const violations = await a11yViolations(el);
    expect(violations, describeViolations(violations)).toEqual([]);
  });

  it('accept stores the choice and hides the banner', async () => {
    const { fixture, el, store } = await setup();
    (el.querySelectorAll('button')[1] as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(store.analyticsAllowed()).toBe(true);
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).toBe('granted');
    expect(el.querySelector('.cookie-banner')).toBeNull();
  });

  it('reject stores the choice; reset asks again', async () => {
    const { fixture, el, store } = await setup();
    (el.querySelectorAll('button')[0] as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).toBe('denied');
    store.reset();
    await fixture.whenStable();
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).toBeNull();
    expect(el.querySelector('.cookie-banner')).not.toBeNull();
  });

  it('does not show when a choice was saved', async () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'denied');
    const { el } = await setup();
    expect(el.querySelector('.cookie-banner')).toBeNull();
  });
});
