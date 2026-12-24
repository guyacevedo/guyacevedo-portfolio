import { Component } from '@angular/core';

import { RevealDirective } from '../../directives/reveal.directive';

/**
 * Fake browser frame for project screenshots. When it scrolls into view the window
 * rises, the three dots blink in and the content unrolls top-down (CSS in styles.css).
 */
@Component({
  selector: 'app-browser-window',
  imports: [RevealDirective],
  host: { class: 'block' },
  template: `
    <div
      class="browser-window overflow-hidden rounded-t-2xl bg-bg shadow-[0_-6px_30px] shadow-ink/15"
      appReveal
      revealVariant="rise"
    >
      <div class="flex gap-1.5 bg-surface-2 px-4 py-3" aria-hidden="true">
        <i class="browser-dot" [style.--i]="0"></i>
        <i class="browser-dot" [style.--i]="1"></i>
        <i class="browser-dot" [style.--i]="2"></i>
      </div>
      <div class="browser-content">
        <ng-content />
      </div>
    </div>
  `,
})
export class BrowserWindow {}
