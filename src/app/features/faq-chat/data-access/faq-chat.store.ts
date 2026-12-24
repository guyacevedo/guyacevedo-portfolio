import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

import { I18n } from '@core/i18n/i18n';
import type { FaqEntry } from '../data/faq';
import { findAnswer, isGreeting } from './faq-matcher';

export interface ChatMessage {
  id: number;
  from: 'bot' | 'visitor';
  text: string;
  offerWhatsapp: boolean;
  typing: boolean;
}

interface FaqChatState {
  isOpen: boolean;
  messages: ChatMessage[];
  suggestions: readonly string[];
  busy: boolean;
}

const initialState: FaqChatState = {
  isOpen: false,
  messages: [],
  suggestions: [],
  busy: false,
};

/** Simulated "typing" time: longer answers take a little longer, capped at 2.4 s. */
export function typingDelay(answer: string): number {
  return Math.min(2400, 900 + answer.length * 6);
}

function pickSuggestions(
  entries: readonly FaqEntry[],
  exclude: FaqEntry | null,
  count: number,
): string[] {
  return entries
    .filter((entry) => entry !== exclude)
    .map((entry) => ({ entry, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .slice(0, count)
    .map(({ entry }) => entry.question);
}

/** Pre-written FAQ chat behind the "¿Hablamos?" button. No network, no AI: keyword matching. */
export const FaqChatStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ messages }) => ({
    hasConversation: computed(() => messages().length > 0),
  })),
  withMethods((store, i18n = inject(I18n)) => {
    let nextId = 0;
    /** FAQ data is loaded on first use, so it stays out of the initial bundle. */
    let faq: Promise<typeof import('../data/faq')> | null = null;
    const entries = async () => {
      faq ??= import('../data/faq');
      return (await faq).FAQ[i18n.lang()];
    };
    const timers = new Set<ReturnType<typeof setTimeout>>();

    function push(message: Omit<ChatMessage, 'id'>): number {
      const id = nextId++;
      patchState(store, { messages: [...store.messages(), { ...message, id }] });
      return id;
    }

    function resolve(id: number, text: string, offerWhatsapp: boolean): void {
      patchState(store, {
        messages: store
          .messages()
          .map((m) => (m.id === id ? { ...m, text, offerWhatsapp, typing: false } : m)),
      });
    }

    function later(fn: () => void, ms: number): void {
      const timer = setTimeout(() => {
        timers.delete(timer);
        fn();
      }, ms);
      timers.add(timer);
    }

    return {
      open(instant = false): void {
        patchState(store, { isOpen: true });
        if (store.hasConversation()) return;
        const id = push({ from: 'bot', text: '', offerWhatsapp: false, typing: true });
        void entries().then((list) =>
          later(
            () => {
              resolve(id, i18n.t().chat.greeting, false);
              patchState(store, { suggestions: list.slice(0, 4).map((e) => e.question) });
            },
            instant ? 0 : 900,
          ),
        );
      },
      close(): void {
        patchState(store, { isOpen: false });
      },
      toggle(instant = false): void {
        if (store.isOpen()) this.close();
        else this.open(instant);
      },
      ask(question: string, instant = false): void {
        const text = question.trim();
        if (!text || store.busy()) return;
        push({ from: 'visitor', text, offerWhatsapp: false, typing: false });
        const id = push({ from: 'bot', text: '', offerWhatsapp: false, typing: true });
        patchState(store, { busy: true, suggestions: [] });
        void entries().then((list) => {
          const { greetingReply, fallback } = i18n.t().chat;
          const greeting = isGreeting(text);
          const match = greeting ? null : findAnswer(text, list);
          const answer = greeting ? greetingReply : (match?.answer ?? fallback);
          later(
            () => {
              resolve(id, answer, match ? Boolean(match.offerWhatsapp) : !greeting);
              patchState(store, { busy: false, suggestions: pickSuggestions(list, match, 3) });
            },
            instant ? 0 : typingDelay(answer),
          );
        });
      },
      reset(): void {
        timers.forEach(clearTimeout);
        timers.clear();
        patchState(store, initialState);
      },
    };
  }),
);
