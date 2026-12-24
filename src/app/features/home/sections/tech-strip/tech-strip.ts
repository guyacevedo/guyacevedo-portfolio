import { Component, inject } from '@angular/core';

import { I18n } from '@core/i18n/i18n';

import { BrandIcon } from '@shared/ui/icon/brand-icon';
import { TECH_STRIP } from '../../data/tech';

/** Endless blue band with technologies (style inspired by comercializadora-neymar.com). */
@Component({
  selector: 'app-tech-strip',
  imports: [BrandIcon],
  host: { class: 'block overflow-hidden bg-accent py-4 text-on-accent' },
  template: `
    <div class="tech-reel flex w-max items-center">
      @for (copy of copies; track copy) {
        <ul
          class="flex items-center"
          [attr.aria-hidden]="copy === 1 ? 'true' : null"
          [attr.aria-label]="copy === 0 ? t().techStripLabel : null"
        >
          @for (tech of items; track tech.name) {
            <li
              class="tech-item flex items-center gap-5 px-5 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-none font-extrabold tracking-tight whitespace-nowrap"
            >
              <app-brand-icon [icon]="tech.icon" [size]="34" />
              {{ tech.name }}
            </li>
          }
        </ul>
      }
    </div>
  `,
  styles: `
    .tech-reel {
      animation: reel 45s linear infinite;
    }
    :host(:hover) .tech-reel {
      animation-play-state: paused;
    }
    .tech-item app-brand-icon {
      transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .tech-item:hover app-brand-icon {
      transform: rotate(-12deg) scale(1.15);
    }
    @keyframes reel {
      to {
        transform: translateX(-50%);
      }
    }
  `,
})
export class TechStrip {
  protected readonly t = inject(I18n).t;
  protected readonly items = TECH_STRIP;
  /** Two identical lists make the loop seamless; the second is hidden from screen readers. */
  protected readonly copies = [0, 1];
}
