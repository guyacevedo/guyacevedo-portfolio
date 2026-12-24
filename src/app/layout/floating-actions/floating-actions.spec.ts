import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FaqChatStore } from '@features/faq-chat/data-access/faq-chat.store';
import { A11yDialog } from '../a11y-panel/a11y-dialog';
import { FloatingActions } from './floating-actions';

describe('FloatingActions', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });
  afterEach(() => TestBed.inject(FaqChatStore).reset());

  it('opens the accessibility panel', async () => {
    const fixture = TestBed.createComponent(FloatingActions);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    element.querySelector<HTMLButtonElement>('[aria-haspopup="dialog"]')?.click();
    await fixture.whenStable();
    expect(element.querySelector('dialog')?.hasAttribute('open')).toBe(true);
  });

  it('toggles the FAQ chat from "¿Hablamos?"', async () => {
    const fixture = TestBed.createComponent(FloatingActions);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const button = element.querySelector<HTMLButtonElement>('[aria-controls="faq-chat"]')!;
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(element.querySelector('app-faq-chat')).not.toBeNull();
    button.click();
    await fixture.whenStable();
    expect(element.querySelector('app-faq-chat')).toBeNull();
  });

  it('opens the accessibility panel when another part of the layout asks', async () => {
    const fixture = TestBed.createComponent(FloatingActions);
    await fixture.whenStable();
    TestBed.inject(A11yDialog).open();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('dialog')?.hasAttribute('open')).toBe(true);
  });

  describe('on small screens', () => {
    const originalMatchMedia = window.matchMedia;
    beforeEach(() => {
      window.matchMedia = ((query: string) => ({
        ...originalMatchMedia(query),
        matches: true,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      })) as typeof window.matchMedia;
    });
    afterEach(() => {
      window.matchMedia = originalMatchMedia;
      window.scrollY = 0;
    });

    it('stay away while the hero is on screen and come back after scrolling', async () => {
      const fixture = TestBed.createComponent(FloatingActions);
      await fixture.whenStable();
      const fabs = fixture.nativeElement.querySelectorAll('.fab') as NodeListOf<HTMLElement>;
      expect(
        [...fabs].every((b) => b.classList.contains('fab-away') && b.hasAttribute('inert')),
      ).toBe(true);

      window.scrollY = window.innerHeight;
      window.dispatchEvent(new Event('scroll'));
      await fixture.whenStable();
      expect([...fabs].some((b) => b.classList.contains('fab-away'))).toBe(false);
    });
  });
});
