import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { UI } from '@core/i18n/ui';

import { Hero, resetHeroIntro } from './hero';

const HERO_WORDS = UI.es.hero.words;

describe('Hero', () => {
  afterEach(() => vi.useRealTimers());

  beforeEach(() => {
    resetHeroIntro();
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('shows the first rotating word and hides the others from screen readers', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const words = fixture.nativeElement.querySelectorAll('.hero-pill > span');
    expect(words).toHaveLength(HERO_WORDS.length);
    expect(words[0].classList.contains('is-current')).toBe(true);
    expect(words[1].getAttribute('aria-hidden')).toBe('true');
  });

  it('rotates the word every few seconds', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    vi.advanceTimersByTime(2700);
    await fixture.whenStable();
    const words = fixture.nativeElement.querySelectorAll('.hero-pill > span');
    expect(words[1].classList.contains('is-current')).toBe(true);
  });

  it('plays the entrance only the first time in a tab', async () => {
    const first = TestBed.createComponent(Hero);
    await first.whenStable();
    expect(first.nativeElement.classList.contains('no-intro')).toBe(false);
    first.destroy();

    const again = TestBed.createComponent(Hero);
    await again.whenStable();
    expect(again.nativeElement.classList.contains('no-intro')).toBe(true);
  });
});
