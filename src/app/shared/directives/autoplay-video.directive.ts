import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  PLATFORM_ID,
  effect,
  inject,
  signal,
} from '@angular/core';

import { injectReducedMotion } from '@core/preferences/reduced-motion';

/**
 * Plays a muted <video> only while it is on screen and motion is allowed.
 * Pair it with `preload="none"` and a `poster` so nothing downloads until needed.
 */
@Directive({
  selector: 'video[appAutoplay]',
  host: { '[muted]': 'true', playsinline: '', loop: '' },
})
export class AutoplayVideoDirective {
  private readonly reducedMotion = injectReducedMotion();
  private readonly onScreen = signal(false);

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID)) || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const video = inject<ElementRef<HTMLVideoElement>>(ElementRef).nativeElement;
    const observer = new IntersectionObserver(
      (entries) => this.onScreen.set(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.35 },
    );
    observer.observe(video);
    inject(DestroyRef).onDestroy(() => observer.disconnect());

    effect(() => {
      if (this.onScreen() && !this.reducedMotion()) {
        video.muted = true;
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
  }
}
