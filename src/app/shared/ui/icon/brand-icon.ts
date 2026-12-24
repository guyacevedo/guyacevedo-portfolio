import { Component, input } from '@angular/core';

import type { BrandIcon as BrandIconData } from './icons';

/**
 * Renders a filled brand mark (Simple Icons format: one 24×24 path).
 * Usage: `<app-brand-icon [icon]="siAngular" />`
 */
@Component({
  selector: 'app-brand-icon',
  host: { 'aria-hidden': 'true', class: 'inline-flex shrink-0' },
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      [attr.width]="size()"
      [attr.height]="size()"
    >
      <path [attr.d]="icon().path" />
    </svg>
  `,
})
export class BrandIcon {
  readonly icon = input.required<BrandIconData>();
  readonly size = input(20);
}
