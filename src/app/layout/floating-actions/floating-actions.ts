import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { I18n } from '@core/i18n/i18n';
import { injectReducedMotion } from '@core/preferences/reduced-motion';
import { FaqChatStore } from '@features/faq-chat/data-access/faq-chat.store';
import { FaqChat } from '@features/faq-chat/ui/faq-chat';
import { Icon } from '@shared/ui/icon/icon';
import { Accessibility, MessageCircle, X } from '@shared/ui/icon/icons';
import { A11yDialog } from '../a11y-panel/a11y-dialog';
import { A11yPanel } from '../a11y-panel/a11y-panel';

/** Home page paths (any language), ignoring fragment and query. */
const isHomeUrl = (url: string) => /^\/(en)?\/?(?:[#?].*)?$/.test(url);

/**
 * Fixed buttons: accessibility (bottom-left) and the FAQ chat (bottom-right).
 * On small screens they stay out of the way while the hero is on screen, so they never
 * cover its buttons (the mobile menu also opens the accessibility panel).
 */
@Component({
  selector: 'app-floating-actions',
  imports: [Icon, A11yPanel, FaqChat],
  template: `
    <button
      type="button"
      class="fab fixed bottom-6 left-4 z-50 grid size-14 place-items-center rounded-full bg-ink text-bg shadow-lg transition hover:scale-105 sm:left-6"
      [class.fab-away]="away()"
      [attr.inert]="away() ? '' : null"
      [attr.aria-label]="t().a11y.open"
      aria-haspopup="dialog"
      (click)="panel().open()"
    >
      <app-icon [icon]="icons.Accessibility" [size]="26" />
    </button>

    <button
      #chatButton
      type="button"
      class="fab fixed right-4 bottom-6 z-50 flex min-h-13 items-center gap-2.5 rounded-full bg-whatsapp px-5 font-bold text-white shadow-[0_10px_24px_-6px] shadow-whatsapp/60 sm:right-6"
      [class.fab-away]="away()"
      [attr.inert]="away() ? '' : null"
      [class.fab-nudge]="!chat.isOpen()"
      aria-controls="faq-chat"
      [attr.aria-expanded]="chat.isOpen()"
      (click)="chat.toggle(reducedMotion())"
    >
      <app-icon [icon]="chat.isOpen() ? icons.X : icons.MessageCircle" [size]="22" />
      {{ chat.isOpen() ? t().chat.close : t().chat.open }}
    </button>

    <!-- The chat code is a separate chunk, downloaded the first time the chat opens. -->
    @if (chat.isOpen()) {
      @defer (on immediate) {
        <app-faq-chat (closed)="closeChat()" />
      }
    }

    <app-a11y-panel />
  `,
})
export class FloatingActions {
  protected readonly chat = inject(FaqChatStore);
  protected readonly t = inject(I18n).t;
  protected readonly reducedMotion = injectReducedMotion();
  protected readonly panel = viewChild.required(A11yPanel);
  private readonly chatButton = viewChild.required<ElementRef<HTMLButtonElement>>('chatButton');
  protected readonly icons = { Accessibility, MessageCircle, X };

  private readonly onHome = signal(true);
  private readonly pastHero = signal(false);
  private readonly narrow = signal(true);
  /** Hidden (slid down) on small screens while the hero is visible. */
  protected readonly away = computed(
    () => this.narrow() && this.onHome() && !this.pastHero() && !this.chat.isOpen(),
  );

  constructor() {
    const router = inject(Router);
    this.onHome.set(isHomeUrl(router.url));
    router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.onHome.set(isHomeUrl(e.urlAfterRedirects)));

    const dialog = inject(A11yDialog);
    effect(() => {
      if (dialog.requests() > 0) untracked(() => this.panel().open());
    });

    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const media = matchMedia('(max-width: 1023px)');
      const update = () => {
        this.narrow.set(media.matches);
        this.pastHero.set(window.scrollY > window.innerHeight * 0.55);
      };
      update();
      window.addEventListener('scroll', update, { passive: true });
      media.addEventListener('change', update);
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', update);
        media.removeEventListener('change', update);
      });
    });
  }

  protected closeChat(): void {
    this.chat.close();
    this.chatButton().nativeElement.focus();
  }
}
