import { Component, computed, inject } from '@angular/core';

import { I18n } from '@core/i18n/i18n';

import { RevealDirective } from '@shared/directives/reveal.directive';
import { Icon } from '@shared/ui/icon/icon';
import { BadgeCheck, GraduationCap, IconNode, Sparkles, Type } from '@shared/ui/icon/icons';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { EDUCATION, EducationIcon } from '../../data/education';

/** Icons pop in with a spin; titles get a marker highlight drawn left to right. */
@Component({
  selector: 'app-education',
  imports: [SectionHeader, Icon, RevealDirective],
  host: { class: 'block pb-28' },
  template: `
    <div class="mx-auto max-w-6xl px-6">
      <app-section-header
        [note]="t().education.note"
        [title]="t().education.title"
        headingId="formacion-title"
      />
      <ul class="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        @for (item of items(); track item.title; let i = $index) {
          <li
            class="edu-card flex flex-col gap-3.5 rounded-[18px] bg-surface-2 p-5.5"
            appReveal
            [revealDelay]="i"
          >
            <span class="edu-icon grid size-13 place-items-center rounded-[14px] bg-bg text-accent">
              <app-icon [icon]="icons[item.icon]" [size]="24" />
            </span>
            <span class="font-bold"
              ><span class="edu-title">{{ item.title }}</span></span
            >
            <small class="text-ink-2">{{ item.detail }}</small>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    .edu-icon {
      transform: scale(0.4) rotate(-30deg);
      opacity: 0;
      transition: 0.7s calc(var(--reveal-delay, 0) * 120ms) cubic-bezier(0.3, 1.6, 0.5, 1);
    }
    .edu-card.is-visible .edu-icon {
      transform: none;
      opacity: 1;
    }
    .edu-card:hover .edu-icon {
      background: var(--c-accent);
      color: var(--c-on-accent);
      transform: rotate(-8deg) scale(1.08);
    }
    .edu-title {
      --mark: color-mix(in srgb, var(--c-accent) 22%, transparent);
      background: linear-gradient(var(--mark), var(--mark)) no-repeat 0 85% / 0% 40%;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
      transition: background-size 0.8s calc(0.3s + var(--reveal-delay, 0) * 120ms)
        cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .edu-card.is-visible .edu-title {
      background-size: 100% 40%;
    }
  `,
})
export class Education {
  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly items = computed(() => EDUCATION[this.i18n.lang()]);
  protected readonly icons: Record<EducationIcon, IconNode> = {
    badge: BadgeCheck,
    cap: GraduationCap,
    award: Sparkles,
    languages: Type,
  };
}
