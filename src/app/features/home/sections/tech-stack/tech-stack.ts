import { Component, computed, inject } from '@angular/core';

import { I18n } from '@core/i18n/i18n';

import { RevealDirective } from '@shared/directives/reveal.directive';
import { Chip } from '@shared/ui/chip/chip';
import { Icon } from '@shared/ui/icon/icon';
import { Code } from '@shared/ui/icon/icons';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { TECH_GROUPS } from '../../data/tech';

/**
 * No overflow-hidden on the cards: IntersectionObserver would treat the chips (which start
 * above their final spot) as clipped and never reveal them.
 * Chips fall into place when the section scrolls in; on hover they buzz. */
@Component({
  selector: 'app-tech-stack',
  imports: [SectionHeader, Chip, Icon, RevealDirective],
  host: { class: 'block pb-28' },
  template: `
    <div class="mx-auto max-w-6xl px-6">
      <app-section-header
        [note]="t().techStack.note"
        [title]="t().techStack.title"
        headingId="tecnologias-title"
      />
      <div class="mt-9 grid gap-5 md:grid-cols-3">
        @for (group of groups(); track group.title; let g = $index) {
          <section class="rounded-3xl bg-surface-2 p-7" [attr.aria-label]="group.title">
            <h3 class="mb-5 flex items-center gap-2.5 font-display text-[1.35rem] font-extrabold">
              <app-icon class="text-accent" [icon]="icon" [size]="22" />
              {{ group.title }}
            </h3>
            <ul class="flex flex-wrap gap-2">
              @for (item of group.items; track item; let i = $index) {
                <li appReveal revealVariant="drop" [revealDelay]="g * 2 + i">
                  <app-chip buzz>{{ item }}</app-chip>
                </li>
              }
            </ul>
          </section>
        }
      </div>
    </div>
  `,
})
export class TechStack {
  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly groups = computed(() => TECH_GROUPS[this.i18n.lang()]);
  protected readonly icon = Code;
}
