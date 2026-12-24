import { TestBed } from '@angular/core/testing';

import { CONSENT_STORAGE_KEY, ConsentStore } from '@core/consent/consent.store';
import { a11yViolations, describeViolations } from '../../../testing/axe';
import { CookiePreferences } from './cookie-preferences';

describe('CookiePreferences', () => {
  beforeEach(() => localStorage.clear());

  it('shows the saved choice and lets the visitor change it', async () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'denied');
    const fixture = TestBed.createComponent(CookiePreferences);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('[role="status"]')?.textContent).toContain('Rechazadas');

    (el.querySelectorAll('button')[1] as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(TestBed.inject(ConsentStore).analyticsAllowed()).toBe(true);
    expect(el.querySelector('[role="status"]')?.textContent).toContain('Aceptadas');
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).toBe('granted');

    const violations = await a11yViolations(el);
    expect(violations, describeViolations(violations)).toEqual([]);
  });

  it('shows "Sin decidir" before any choice', async () => {
    const fixture = TestBed.createComponent(CookiePreferences);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Sin decidir');
  });
});
