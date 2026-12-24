import { Component, input } from '@angular/core';

import { RevealDirective } from '../../directives/reveal.directive';

/**
 * Handwritten note + big title used at the top of every section.
 * Optional aside text is projected (e.g. a disclaimer aligned to the right).
 */
@Component({
  selector: 'app-section-header',
  imports: [RevealDirective],
  host: { class: 'flex flex-wrap items-end justify-between gap-6' },
  template: `
    <div>
      <p class="font-note text-3xl text-accent" appReveal>{{ note() }}</p>
      <h2
        class="font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-balance md:text-[3.3rem]"
        appReveal
        [revealDelay]="1"
        [id]="headingId()"
      >
        {{ title() }}
      </h2>
    </div>
    <div class="max-w-80 leading-relaxed text-ink-2" appReveal [revealDelay]="2">
      <ng-content />
    </div>
  `,
})
export class SectionHeader {
  readonly note = input.required<string>();
  readonly title = input.required<string>();
  /** Use it as `aria-labelledby` on the parent <section>. */
  readonly headingId = input<string | null>(null);
}
