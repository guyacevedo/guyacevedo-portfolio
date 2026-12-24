import { Component, inject, input } from '@angular/core';

import { I18n } from '@core/i18n/i18n';

/** Brand mark: a G ring holding an A triangle, plus the name lockup. */
@Component({
  selector: 'app-logo',
  host: { class: 'inline-flex items-center gap-3' },
  template: `
    <svg viewBox="0 0 48 48" [attr.width]="size()" [attr.height]="size()" aria-hidden="true">
      <path
        d="M37.1 13 A17 17 0 1 0 41 24 H28"
        fill="none"
        stroke="currentColor"
        stroke-width="7.5"
      />
      <path class="fill-accent" d="M24 15 L33 32 H15 Z" />
    </svg>
    @if (withName()) {
      <span class="font-brand leading-tight whitespace-nowrap">
        <span class="block text-lg font-bold tracking-tight">Guy Acevedo</span>
        <span class="block text-xs text-ink-2 max-[359px]:hidden">{{ t().role }}</span>
      </span>
    }
  `,
})
export class Logo {
  protected readonly t = inject(I18n).t;
  readonly size = input(40);
  readonly withName = input(true);
}
