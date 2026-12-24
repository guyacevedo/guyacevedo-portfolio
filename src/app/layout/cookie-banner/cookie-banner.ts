import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ConsentStore } from '@core/consent/consent.store';
import { I18n } from '@core/i18n/i18n';
import { Button } from '@shared/ui/button/button';

/**
 * First-visit analytics cookie notice. Accept and reject carry equal weight.
 * Prerendered with the page; index.html hides it before first paint when a choice is saved.
 */
@Component({
  selector: 'app-cookie-banner',
  imports: [RouterLink, Button],
  template: `
    @if (consent.showBanner()) {
      <section
        class="cookie-banner fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl rounded-[22px] border border-line bg-bg p-5 shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-6"
        role="region"
        aria-labelledby="cookie-title"
      >
        <div class="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
          <div class="flex-1">
            <h2 id="cookie-title" class="font-display text-lg font-extrabold">
              {{ t().cookies.title }}
            </h2>
            <p class="mt-1 text-[0.85rem] leading-snug text-ink-2">
              {{ t().cookies.body }}
              <a
                [routerLink]="i18n.path('/legal/cookies')"
                class="font-semibold text-accent underline"
              >
                {{ t().cookies.policy }}
              </a>
            </p>
          </div>
          <div class="flex shrink-0 gap-2.5">
            <button appButton variant="outline" size="sm" type="button" (click)="consent.reject()">
              {{ t().cookies.reject }}
            </button>
            <button appButton variant="dark" size="sm" type="button" (click)="consent.accept()">
              {{ t().cookies.accept }}
            </button>
          </div>
        </div>
      </section>
    }
  `,
})
export class CookieBanner {
  protected readonly consent = inject(ConsentStore);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
}
