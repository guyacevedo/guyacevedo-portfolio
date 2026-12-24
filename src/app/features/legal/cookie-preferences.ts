import { Component, computed, inject } from '@angular/core';

import { ConsentStore } from '@core/consent/consent.store';
import { I18n } from '@core/i18n/i18n';
import { Button } from '@shared/ui/button/button';

/** Lets the visitor review and change the analytics cookie choice at any time. */
@Component({
  selector: 'app-cookie-preferences',
  imports: [Button],
  host: { class: 'block' },
  template: `
    <section
      id="preferencias"
      class="mb-10 rounded-[22px] border border-line bg-surface p-6"
      aria-labelledby="cookie-prefs-title"
    >
      <h2 id="cookie-prefs-title" class="font-display text-xl font-extrabold">
        {{ t().cookies.prefsTitle }}
      </h2>
      <p class="mt-2 text-[0.95rem] text-ink-2">{{ t().cookies.prefsBody }}</p>
      <p class="mt-4 text-[0.95rem]" role="status">
        <span class="font-semibold">{{ t().cookies.statusLabel }}</span>
        <span
          class="ml-1.5 rounded-full px-3 py-1 text-[0.85rem] font-bold"
          [class.bg-accent]="consent.analytics() === 'granted'"
          [class.text-on-accent]="consent.analytics() === 'granted'"
          [class.bg-surface-2]="consent.analytics() !== 'granted'"
        >
          {{ status() }}
        </span>
      </p>
      <div class="mt-5 flex flex-wrap gap-2.5">
        <button
          appButton
          variant="outline"
          size="sm"
          type="button"
          [attr.aria-pressed]="consent.analytics() === 'denied'"
          (click)="consent.reject()"
        >
          {{ t().cookies.reject }}
        </button>
        <button
          appButton
          variant="dark"
          size="sm"
          type="button"
          [attr.aria-pressed]="consent.analytics() === 'granted'"
          (click)="consent.accept()"
        >
          {{ t().cookies.accept }}
        </button>
      </div>
    </section>
  `,
})
export class CookiePreferences {
  protected readonly consent = inject(ConsentStore);
  protected readonly t = inject(I18n).t;
  protected readonly status = computed(() => {
    const c = this.t().cookies;
    const value = this.consent.analytics();
    return value === 'granted'
      ? c.statusGranted
      : value === 'denied'
        ? c.statusDenied
        : c.statusUnset;
  });
}
