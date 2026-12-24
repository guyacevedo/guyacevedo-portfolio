import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PreferencesStore } from '@core/preferences/preferences.store';
import { a11yViolations, describeViolations } from '../../../../testing/axe';
import { UI } from '@core/i18n/ui';
import { FaqChatStore } from '../data-access/faq-chat.store';

const GREETING = UI.es.chat.greeting;
import { FaqChat } from './faq-chat';

describe('FaqChat', () => {
  // Reduced motion makes the store answer instantly (0 ms), so real timers stay fast.
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(PreferencesStore).toggle('reduceMotion');
  });
  afterEach(() => TestBed.inject(FaqChatStore).reset());

  // The FAQ data is a lazy chunk: give the dynamic import time to resolve.
  const flush = () => new Promise((resolve) => setTimeout(resolve, 50));

  async function render() {
    const store = TestBed.inject(FaqChatStore);
    store.open(true);
    await flush();
    const fixture = TestBed.createComponent(FaqChat);
    await fixture.whenStable();
    return { fixture, store, element: fixture.nativeElement as HTMLElement };
  }

  it('shows the greeting and the suggested questions', async () => {
    const { element } = await render();
    expect(element.textContent).toContain(GREETING);
    expect(element.querySelectorAll('[aria-label="Preguntas sugeridas"] button')).toHaveLength(4);
  });

  it('asks a suggested question and shows the answer', async () => {
    const { fixture, element, store } = await render();
    element.querySelector<HTMLButtonElement>('[aria-label="Preguntas sugeridas"] button')?.click();
    await flush();
    await fixture.whenStable();
    expect(store.messages()).toHaveLength(3);
    expect(element.querySelector('.faq-typing')).toBeNull();
  });

  it('submits a typed question', async () => {
    const { fixture, element, store } = await render();
    const input = element.querySelector<HTMLInputElement>('#faq-input')!;
    input.value = '¿tienes mascotas?';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    element.querySelector<HTMLFormElement>('form')!.dispatchEvent(new Event('submit'));
    await flush();
    await fixture.whenStable();
    expect(store.messages().at(-1)?.offerWhatsapp).toBe(true);
    expect(element.querySelector('a[href*="wa.me"]')).not.toBeNull();
    expect(input.value).toBe('');
  });

  it('emits closed on Escape and has no accessibility violations', async () => {
    const { fixture, element } = await render();
    let closed = false;
    fixture.componentInstance.closed.subscribe(() => (closed = true));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(closed).toBe(true);
    const violations = await a11yViolations(element);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
