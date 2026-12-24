import { TestBed } from '@angular/core/testing';

import { FAQ } from '../data/faq';
import { UI } from '@core/i18n/ui';
import { FaqChatStore, typingDelay } from './faq-chat.store';

const GREETING = UI.es.chat.greeting;
/** Kept before the clock is faked. */
const realSetTimeout = globalThis.setTimeout;

/**
 * The store loads the FAQ with a dynamic import before starting its typing timer. How long
 * that import takes depends on the machine, so between steps of the fake clock let real time
 * pass too until the bot is done.
 */
async function waitForReply(store: { busy: () => boolean; messages: () => { typing: boolean }[] }) {
  const deadline = Date.now() + 4000;
  while (Date.now() < deadline) {
    if (!store.busy() && !store.messages().some((m) => m.typing)) return;
    await vi.advanceTimersByTimeAsync(100);
    await new Promise((resolve) => realSetTimeout(resolve, 0));
  }
  throw new Error('The chat never stopped typing');
}
const FALLBACK = UI.es.chat.fallback;

describe('FaqChatStore', () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] }));
  afterEach(() => vi.useRealTimers());

  it('greets with a typing indicator the first time it opens', async () => {
    const store = TestBed.inject(FaqChatStore);
    store.open();
    expect(store.isOpen()).toBe(true);
    expect(store.messages()[0]?.typing).toBe(true);
    await waitForReply(store);
    expect(store.messages()[0]?.text).toBe(GREETING);
    expect(store.suggestions()).toHaveLength(4);
    store.close();
    store.open();
    expect(store.messages()).toHaveLength(1);
  });

  it('answers a known question after a typing delay', async () => {
    const store = TestBed.inject(FaqChatStore);
    const entry = FAQ.es.find((e) => e.offerWhatsapp)!;
    store.ask(entry.question);
    expect(store.busy()).toBe(true);
    expect(store.messages().at(-1)?.typing).toBe(true);
    // Not before the typing delay...
    await vi.advanceTimersByTimeAsync(typingDelay(entry.answer) - 200);
    expect(store.messages().at(-1)?.typing).toBe(true);
    // ...and done right after it.
    await waitForReply(store);
    const reply = store.messages().at(-1)!;
    expect(reply.text).toBe(entry.answer);
    expect(reply.offerWhatsapp).toBe(true);
    expect(store.busy()).toBe(false);
    expect(store.suggestions()).toHaveLength(3);
    expect(store.suggestions()).not.toContain(entry.question);
  });

  it('falls back to WhatsApp when it does not know the answer', async () => {
    const store = TestBed.inject(FaqChatStore);
    store.ask('¿tienes mascotas?', true);
    await waitForReply(store);
    const reply = store.messages().at(-1)!;
    expect(reply.text).toBe(FALLBACK);
    expect(reply.offerWhatsapp).toBe(true);
  });

  it('greets back without offering WhatsApp', async () => {
    const store = TestBed.inject(FaqChatStore);
    store.ask('hola', true);
    await waitForReply(store);
    const reply = store.messages().at(-1)!;
    expect(reply.text).toBe(UI.es.chat.greetingReply);
    expect(reply.offerWhatsapp).toBe(false);
  });

  it('ignores empty questions and questions while busy', async () => {
    const store = TestBed.inject(FaqChatStore);
    store.ask('   ');
    expect(store.messages()).toHaveLength(0);
    store.ask('¿Quién eres?');
    store.ask('¿Dónde estás ubicado?');
    expect(store.messages()).toHaveLength(2);
    store.reset();
    expect(store.messages()).toHaveLength(0);
  });
});
