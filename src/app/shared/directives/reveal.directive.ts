import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  PLATFORM_ID,
  inject,
  input,
  signal,
} from '@angular/core';

export type RevealVariant = 'up' | 'left' | 'right' | 'pop' | 'drop' | 'rise' | 'wipe';

/**
 * Adds `is-visible` when the host scrolls into view. The motion itself lives in CSS
 * (`.reveal` + `.reveal-<variant>`), so it is disabled globally by `.reduce-motion`.
 *
 * Usage: `<h2 appReveal revealVariant="left" [revealDelay]="2">`.
 */
@Directive({
  selector: '[appReveal]',
  host: {
    '[class]': "'reveal reveal-' + revealVariant()",
    '[class.is-visible]': 'visible()',
    '[style.--reveal-delay]': 'revealDelay()',
  },
})
export class RevealDirective {
  readonly revealVariant = input<RevealVariant>('up');
  /** Stagger step (multiplied by 90 ms in CSS). */
  readonly revealDelay = input(0);
  protected readonly visible = signal(false);

  constructor() {
    // On the server the element stays hidden: the browser reveals it after hydration.
    // index.html has a <noscript> rule that shows everything when JS is disabled.
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    if (typeof IntersectionObserver === 'undefined') {
      this.visible.set(true);
      return;
    }
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          this.visible.set(true);
          observer.disconnect();
        }
      },
      // Start as soon as any part is on screen so fast scrolling never shows empty sections.
      { threshold: 0, rootMargin: '0px 0px -2% 0px' },
    );
    observer.observe(element);
    inject(DestroyRef).onDestroy(() => observer.disconnect());
  }
}
