import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PreferencesStore } from '@core/preferences/preferences.store';
import { a11yViolations, describeViolations } from '../../../testing/axe';
import { NAV_LINKS } from '../navigation';
import { Header } from './header';

describe('Header', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('renders one link per home section', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const links = fixture.nativeElement.querySelectorAll('nav[aria-label="Principal"] a');
    expect(links).toHaveLength(NAV_LINKS.length);
    expect(links[1].getAttribute('href')).toBe('/#proyectos');
  });

  it('toggles dark mode through the preferences store', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const store = TestBed.inject(PreferencesStore);
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('[aria-pressed]');
    button.click();
    await fixture.whenStable();
    expect(store.dark()).toBe(true);
    expect(button.getAttribute('aria-label')).toBe('Cambiar a modo claro');
  });

  it('opens and closes the mobile menu', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const toggle: HTMLButtonElement = fixture.nativeElement.querySelector('[aria-controls]');
    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelector('#mobile-menu')).not.toBeNull();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('#mobile-menu')).toBeNull();
  });

  it('links to the English version of the current page', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.lang-switch');
    expect(link.getAttribute('href')).toBe('/en');
    expect(link.getAttribute('hreflang')).toBe('en');
  });

  it('has no accessibility violations', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const violations = await a11yViolations(fixture.nativeElement);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
