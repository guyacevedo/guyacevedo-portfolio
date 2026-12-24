import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PreferencesStore } from '@core/preferences/preferences.store';
import { a11yViolations, describeViolations } from '../../../testing/axe';
import { A11yPanel } from './a11y-panel';

describe('A11yPanel', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  async function openPanel() {
    const fixture = TestBed.createComponent(A11yPanel);
    await fixture.whenStable();
    fixture.componentInstance.open();
    await fixture.whenStable();
    return fixture;
  }

  it('opens and closes', async () => {
    const fixture = await openPanel();
    expect(fixture.componentInstance.isOpen).toBe(true);
    fixture.componentInstance.close();
    expect(fixture.componentInstance.isOpen).toBe(false);
  });

  it('toggles options and text size in the store', async () => {
    const fixture = await openPanel();
    const store = TestBed.inject(PreferencesStore);
    const buttons: HTMLButtonElement[] = [...fixture.nativeElement.querySelectorAll('button')];
    buttons.find((b) => b.textContent?.includes('Detener animaciones'))?.click();
    buttons.find((b) => b.getAttribute('aria-label') === 'Texto grande')?.click();
    await fixture.whenStable();
    expect(store.reduceMotion()).toBe(true);
    expect(store.fontScale()).toBe(1.12);
    buttons.find((b) => b.textContent?.includes('Restablecer'))?.click();
    expect(store.reduceMotion()).toBe(false);
  });

  it('has no accessibility violations when open', async () => {
    const fixture = await openPanel();
    const violations = await a11yViolations(fixture.nativeElement);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
