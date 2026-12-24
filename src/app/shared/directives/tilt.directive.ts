import { Directive, input, signal } from '@angular/core';

import { injectReducedMotion } from '@core/preferences/reduced-motion';

/**
 * 3D tilt that follows the pointer (used on the hero photo).
 * Writes `--tilt-x` / `--tilt-y` CSS variables; `.tilt` in styles.css applies them.
 */
@Directive({
  selector: '[appTilt]',
  host: {
    class: 'tilt',
    '[style.--tilt-x.deg]': 'x()',
    '[style.--tilt-y.deg]': 'y()',
    '(pointermove)': 'onMove($event)',
    '(pointerleave)': 'reset()',
  },
})
export class TiltDirective {
  /** Maximum rotation in degrees. */
  readonly tiltMax = input(10);
  protected readonly x = signal(0);
  protected readonly y = signal(0);
  private readonly reducedMotion = injectReducedMotion();

  protected onMove(event: PointerEvent): void {
    if (this.reducedMotion() || event.pointerType !== 'mouse') return;
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    this.x.set(+(px * this.tiltMax()).toFixed(2));
    this.y.set(+(-py * this.tiltMax()).toFixed(2));
  }

  protected reset(): void {
    this.x.set(0);
    this.y.set(0);
  }
}
