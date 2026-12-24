import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  PLATFORM_ID,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';

import { injectReducedMotion } from '@core/preferences/reduced-motion';

const formatter = new Intl.NumberFormat('es-CO');

/**
 * Counts from `countFrom` to `appCountUp` when the host scrolls into view.
 * Prerendered HTML already shows the final value (good for SEO and no-JS).
 *
 * Usage: `<span [appCountUp]="8000000" countPrefix="$ "></span>`
 */
@Directive({
  selector: '[appCountUp]',
  host: { '[textContent]': 'text()' },
})
export class CountUpDirective {
  readonly appCountUp = input.required<number>();
  readonly countFrom = input(0);
  readonly countDuration = input(1600);
  readonly countPrefix = input('');
  readonly countSuffix = input('');

  private readonly current = signal<number | null>(null);
  protected readonly text = computed(() => {
    const value = this.current() ?? this.appCountUp();
    return `${this.countPrefix()}${formatter.format(Math.round(value))}${this.countSuffix()}`;
  });

  private readonly reducedMotion = injectReducedMotion();
  private frame = 0;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID)) || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        this.start();
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    inject(DestroyRef).onDestroy(() => {
      observer.disconnect();
      cancelAnimationFrame(this.frame);
    });
  }

  private start(): void {
    if (this.reducedMotion()) return;
    const from = this.countFrom();
    const to = this.appCountUp();
    const duration = this.countDuration();
    let startTime: number | null = null;
    const step = (time: number) => {
      startTime ??= time;
      const progress = Math.min(1, (time - startTime) / duration);
      const eased = 1 - (1 - progress) ** 3;
      this.current.set(from + (to - from) * eased);
      if (progress < 1) this.frame = requestAnimationFrame(step);
    };
    this.current.set(from);
    this.frame = requestAnimationFrame(step);
  }
}
