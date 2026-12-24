import { Component, inject } from '@angular/core';

import { I18n } from '@core/i18n/i18n';

import { CountUpDirective } from '@shared/directives/count-up.directive';

/** Illustrative loan simulator (no real client design or data). */
@Component({
  selector: 'app-bank-mock',
  imports: [CountUpDirective],
  // Container queries: the frame is narrower on laptops (two columns) than on tablets.
  host: { class: '@container block bg-surface-2 text-[0.7rem]' },
  template: `
    <div class="grid min-h-[270px] grid-cols-1 @min-[520px]:grid-cols-[130px_1fr]">
      <div class="hidden flex-col gap-1 bg-bg px-2.5 py-4 text-[0.66rem] @min-[520px]:flex">
        <span class="px-2 pb-2 font-extrabold text-ink">■ {{ t().bank.brand }}</span>
        @for (item of t().bank.menu; track item; let i = $index) {
          <span
            class="rounded-lg px-2 py-1.5 whitespace-nowrap"
            [class.bg-surface]="i === 2"
            [class.font-bold]="i === 2"
            [class.text-ink-2]="i !== 2"
          >
            {{ item }}
          </span>
        }
      </div>
      <div class="min-w-0 px-4.5 py-4">
        <p class="mb-2.5 font-display text-base font-extrabold">{{ t().bank.title }}</p>
        <div class="grid gap-2.5 @min-[340px]:grid-cols-[1fr_140px]">
          <div class="rounded-xl bg-bg p-3">
            {{ t().bank.amount }}
            <p class="my-1 font-display text-lg font-extrabold whitespace-nowrap">
              <span [appCountUp]="8000000" [countFrom]="4000000" countPrefix="$ "></span>
            </p>
            <div class="bank-slider my-3 h-1 rounded bg-line"><i></i></div>
            {{ t().bank.term }}
            <div class="mt-1.5 flex gap-1">
              <span class="rounded-full bg-surface-2 px-2 py-1 whitespace-nowrap"
                >24 {{ t().bank.months }}</span
              >
              <span class="rounded-full bg-accent px-2 py-1 whitespace-nowrap text-on-accent"
                >36 {{ t().bank.months }}</span
              >
            </div>
          </div>
          <div class="rounded-xl bg-ink p-3 text-bg">
            {{ t().bank.fee }}
            <p class="font-display text-lg font-extrabold whitespace-nowrap">
              <span [appCountUp]="289400" [countFrom]="144700" countPrefix="$ "></span>
            </p>
            <small class="opacity-70">{{ t().bank.feeNote }}</small>
            <span
              class="mt-2 block rounded-lg bg-accent py-1.5 text-center font-bold text-on-accent"
            >
              {{ t().bank.apply }}
            </span>
          </div>
        </div>
        <p class="mt-3.5 text-ink-2">{{ t().bank.disclaimer }}</p>
      </div>
    </div>
  `,
  styles: `
    .bank-slider {
      position: relative;
    }
    .bank-slider i {
      position: absolute;
      inset: 0 auto 0 0;
      width: 20%;
      border-radius: 4px;
      background: var(--c-accent);
      transition: width 1.6s 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    :host-context(.is-visible) .bank-slider i {
      width: 45%;
    }
  `,
})
export class BankMock {
  protected readonly t = inject(I18n).t;
}
