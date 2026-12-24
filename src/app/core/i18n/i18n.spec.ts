import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Component } from '@angular/core';

import { I18n, langFromUrl, switchLangUrl } from './i18n';

@Component({ template: '' })
class Blank {}

describe('langFromUrl', () => {
  it.each([
    ['/', 'es'],
    ['/legal/cookies', 'es'],
    ['/en', 'en'],
    ['/en/legal/cookies', 'en'],
    ['/en#proyectos', 'en'],
    ['/entrada', 'es'],
  ])('%s → %s', (url, lang) => expect(langFromUrl(url)).toBe(lang));
});

describe('switchLangUrl', () => {
  it.each([
    ['/', 'en', '/en'],
    ['/en', 'es', '/'],
    ['/legal/cookies', 'en', '/en/legal/cookies'],
    ['/en/legal/cookies?x=1#top', 'es', '/legal/cookies'],
  ] as const)('%s to %s → %s', (url, target, expected) =>
    expect(switchLangUrl(url, target)).toBe(expected),
  );
});

describe('I18n', () => {
  it('follows navigation and updates <html lang>', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'en', component: Blank },
          { path: '', component: Blank },
        ]),
      ],
    });
    const i18n = TestBed.inject(I18n);
    await TestBed.inject(Router).navigateByUrl('/en');
    TestBed.tick();
    expect(i18n.lang()).toBe('en');
    expect(i18n.t().nav.projects).toBe('Projects');
    expect(i18n.path('/legal/cookies')).toBe('/en/legal/cookies');
    expect(i18n.otherLangUrl()).toBe('/');
    expect(document.documentElement.lang).toBe('en');
  });
});
