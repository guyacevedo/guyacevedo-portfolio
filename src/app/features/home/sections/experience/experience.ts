import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  PLATFORM_ID,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import { I18n } from '@core/i18n/i18n';
import { injectReducedMotion } from '@core/preferences/reduced-motion';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { EXPERIENCE } from '../../data/experience';

/**
 * Horizontal timeline that fills while the visitor scrolls; each year lights up and
 * its card appears when the line reaches it.
 */
@Component({
  selector: 'app-experience',
  imports: [SectionHeader],
  host: { class: 'block py-28', '(window:scroll)': 'update()', '(window:resize)': 'update()' },
  template: `
    <div class="mx-auto max-w-6xl px-6">
      <app-section-header
        [note]="t().experience.note"
        [title]="t().experience.title"
        headingId="experiencia-title"
      />

      <div #track class="relative mt-12 mb-7 hidden h-5 lg:block" aria-hidden="true">
        <div class="absolute top-2 right-0 left-2 h-[3px] rounded bg-line"></div>
        <div
          class="absolute top-2 left-2 h-[3px] rounded bg-accent"
          [style.width.%]="progress() * 100"
        ></div>
      </div>

      <ol class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        @for (job of jobs(); track job.year; let i = $index) {
          <li class="timeline-step" [class.is-on]="reached(i)">
            <div class="relative -mt-12 mb-7 hidden pt-8 lg:block">
              <span class="timeline-dot absolute top-0 left-0" aria-hidden="true"></span>
              <span class="timeline-year block font-display text-3xl font-extrabold">{{
                job.year
              }}</span>
              <small class="text-ink-2">{{ job.milestone }}</small>
            </div>
            <article class="timeline-card h-full rounded-[22px] border-[1.5px] border-line p-6">
              <p class="text-[0.82rem] font-bold text-accent">{{ job.period }}</p>
              <h3 class="my-2.5 font-display text-xl leading-tight font-bold">{{ job.role }}</h3>
              <p class="mb-2.5 text-sm font-semibold text-ink-2">{{ job.company }}</p>
              <p class="text-[0.92rem] leading-relaxed text-ink-2">{{ job.summary }}</p>
            </article>
          </li>
        }
      </ol>
    </div>
  `,
  styles: `
    .timeline-dot {
      width: 18px;
      height: 18px;
      border-radius: 99px;
      background: var(--c-bg);
      border: 3px solid var(--c-line);
      transition: 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .is-on .timeline-dot {
      border-color: var(--c-accent);
      transform: scale(1.25);
    }
    .timeline-year {
      /* Dimmed until the line reaches it, but still readable (WCAG large text 3:1). */
      opacity: 0.55;
      transition: opacity 0.5s;
    }
    .is-on .timeline-year {
      opacity: 1;
    }
    .timeline-card {
      opacity: 0;
      transform: translateY(40px) scale(0.97);
      transition: 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .is-on .timeline-card {
      opacity: 1;
      transform: none;
    }
    :host-context(.reduce-motion) .timeline-card {
      opacity: 1;
      transform: none;
    }
  `,
})
export class Experience {
  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly jobs = computed(() => EXPERIENCE[this.i18n.lang()]);
  private readonly track = viewChild<ElementRef<HTMLElement>>('track');
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly reducedMotion = injectReducedMotion();
  /** 0 → 1 while the timeline crosses the viewport. Prerendered HTML shows everything. */
  protected readonly progress = signal(this.isBrowser ? 0 : 1);
  private readonly steps = computed(() => this.jobs().map((_, i, all) => i / all.length));

  protected reached(index: number): boolean {
    return this.progress() >= (this.steps()[index] ?? 1);
  }

  protected update(): void {
    const element = this.track()?.nativeElement;
    if (!this.isBrowser || !element) return;
    const rect = element.getBoundingClientRect();
    const viewport = window.innerHeight;
    if (this.reducedMotion() || rect.height === 0) {
      this.progress.set(rect.top < viewport ? 1 : 0);
      return;
    }
    const raw = (viewport * 0.85 - rect.top) / (viewport * 0.55);
    this.progress.set(Math.max(0, Math.min(1, raw)));
  }
}
