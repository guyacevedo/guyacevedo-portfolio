import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';

import { whatsappUrl } from '@core/config/site.config';
import { I18n } from '@core/i18n/i18n';
import { injectReducedMotion } from '@core/preferences/reduced-motion';
import { Icon } from '@shared/ui/icon/icon';
import { ArrowUpRight, Send, X } from '@shared/ui/icon/icons';
import { FaqChatStore } from '../data-access/faq-chat.store';

/** Chat panel. Rendered by FloatingActions while the store is open. */
@Component({
  selector: 'app-faq-chat',
  imports: [Icon],
  host: {
    id: 'faq-chat',
    role: 'dialog',
    'aria-labelledby': 'faq-chat-title',
    class:
      'faq-chat fixed right-4 bottom-24 z-[60] flex h-[min(560px,calc(100svh-8rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl bg-bg shadow-2xl sm:right-6',
    '(keydown.escape)': 'closed.emit()',
  },
  template: `
    <div class="flex items-center gap-3 bg-accent p-4 text-on-accent">
      <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true">
        <path
          d="M37.1 13 A17 17 0 1 0 41 24 H28"
          fill="none"
          stroke="currentColor"
          stroke-width="7.5"
        />
        <path d="M24 15 L33 32 H15 Z" fill="currentColor" />
      </svg>
      <div class="flex-1">
        <h2 id="faq-chat-title" class="font-bold">{{ t().chat.title }}</h2>
        <p class="text-xs opacity-90">{{ t().chat.subtitle }}</p>
      </div>
      <button
        type="button"
        class="grid size-11 place-items-center rounded-full border border-on-accent/40"
        [attr.aria-label]="t().chat.closeAria"
        (click)="closed.emit()"
      >
        <app-icon [icon]="icons.X" [size]="16" />
      </button>
    </div>

    <div
      #log
      class="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-surface-2 p-4"
      aria-live="polite"
    >
      @for (message of store.messages(); track message.id) {
        <div
          class="faq-msg max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.92rem] leading-relaxed"
          [class.self-start]="message.from === 'bot'"
          [class.rounded-bl-sm]="message.from === 'bot'"
          [class.bg-bg]="message.from === 'bot'"
          [class.self-end]="message.from === 'visitor'"
          [class.rounded-br-sm]="message.from === 'visitor'"
          [class.bg-accent]="message.from === 'visitor'"
          [class.text-on-accent]="message.from === 'visitor'"
        >
          @if (message.typing) {
            <span class="faq-typing" role="status" [attr.aria-label]="t().chat.typing"
              ><i></i><i></i><i></i
            ></span>
          } @else {
            {{ message.text }}
            @if (message.offerWhatsapp) {
              <a
                class="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-3 py-2.5 font-bold text-white"
                [href]="waUrl()"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t().chat.whatsapp }}
                <app-icon [icon]="icons.ArrowUpRight" [size]="16" />
                <span class="sr-only">{{ t().newTab }}</span>
              </a>
            }
          }
        </div>
      }
    </div>

    @if (store.suggestions().length) {
      <div
        class="flex flex-wrap gap-1.5 border-t border-line bg-surface-2 px-3 py-2.5"
        [attr.aria-label]="t().chat.suggestions"
        role="group"
      >
        @for (question of store.suggestions(); track question) {
          <button
            type="button"
            class="rounded-full border-[1.5px] border-accent bg-bg px-3 py-1.5 text-left text-[0.8rem] font-semibold text-accent transition hover:bg-accent hover:text-on-accent"
            (click)="ask(question)"
          >
            {{ question }}
          </button>
        }
      </div>
    }

    <form class="flex gap-2 border-t border-line p-3" (submit)="submit($event)">
      <label for="faq-input" class="sr-only">{{ t().chat.inputLabel }}</label>
      <input
        #input
        id="faq-input"
        type="text"
        autocomplete="off"
        maxlength="200"
        [placeholder]="t().chat.placeholder"
        class="min-w-0 flex-1 rounded-full border-[1.5px] border-line bg-bg px-4 py-2.5 text-base text-ink"
        [value]="draft()"
        (input)="draft.set(input.value)"
      />
      <button
        type="submit"
        class="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-on-accent disabled:opacity-50"
        [attr.aria-label]="t().chat.send"
        [disabled]="store.busy() || !draft().trim()"
      >
        <app-icon [icon]="icons.Send" [size]="18" />
      </button>
    </form>
  `,
  styles: `
    :host {
      animation: chat-in 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
      transform-origin: bottom right;
    }
    .faq-msg {
      animation: chat-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .faq-typing {
      display: inline-flex;
      gap: 4px;
      padding: 4px 0;
    }
    .faq-typing i {
      width: 7px;
      height: 7px;
      border-radius: 9px;
      background: var(--c-ink-2);
      animation: dot 1s infinite;
    }
    .faq-typing i:nth-child(2) {
      animation-delay: 0.15s;
    }
    .faq-typing i:nth-child(3) {
      animation-delay: 0.3s;
    }
    @keyframes dot {
      0%,
      60%,
      100% {
        opacity: 0.3;
        transform: none;
      }
      30% {
        opacity: 1;
        transform: translateY(-4px);
      }
    }
    @keyframes chat-in {
      from {
        opacity: 0;
        transform: translateY(16px) scale(0.97);
      }
    }
  `,
})
export class FaqChat {
  readonly closed = output<void>();
  protected readonly store = inject(FaqChatStore);
  protected readonly draft = signal('');
  protected readonly icons = { ArrowUpRight, Send, X };
  protected readonly t = inject(I18n).t;
  protected readonly waUrl = computed(() => whatsappUrl(this.t().whatsappMessage));
  private readonly reducedMotion = injectReducedMotion();
  private readonly log = viewChild.required<ElementRef<HTMLElement>>('log');
  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');

  constructor() {
    let focused = false;
    afterRenderEffect(() => {
      // Keep the latest message in view and focus the input when the panel opens.
      this.store.messages();
      const log = this.log().nativeElement;
      log.scrollTop = log.scrollHeight;
      if (!focused) {
        focused = true;
        this.input().nativeElement.focus();
      }
    });
  }

  protected ask(question: string): void {
    this.store.ask(question, this.reducedMotion());
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const text = this.draft();
    if (!text.trim()) return;
    this.draft.set('');
    this.ask(text);
  }
}
