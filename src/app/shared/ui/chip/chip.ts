import { Component, input } from '@angular/core';

export type ChipTone = 'outline' | 'soft' | 'accent';

/**
 * Small label for technologies and tags. `buzz` adds the hover shake used in the tech section.
 * Usage: `<app-chip tone="soft" buzz>Angular</app-chip>`
 */
@Component({
  selector: 'app-chip',
  host: {
    class:
      'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.82rem] leading-none font-semibold transition-colors',
    '[class.border-[1.5px]]': "tone() === 'outline'",
    '[class.border-line]': "tone() === 'outline'",
    '[class.bg-bg]': "tone() === 'outline'",
    '[class.bg-surface-2]': "tone() === 'soft'",
    '[class.bg-accent]': "tone() === 'accent'",
    '[class.text-on-accent]': "tone() === 'accent'",
    '[class.chip-buzz]': 'buzz()',
  },
  template: '<span class="chip-label inline-flex items-center gap-1.5"><ng-content /></span>',
})
export class Chip {
  readonly tone = input<ChipTone>('outline');
  readonly buzz = input(false, { transform: (value: boolean | '') => value !== false });
}
