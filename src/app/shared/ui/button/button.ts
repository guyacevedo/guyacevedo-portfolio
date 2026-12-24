import { Component, ElementRef, Renderer2, computed, effect, inject, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'whatsapp' | 'outline' | 'dark' | 'ghost';
export type ButtonSize = 'sm' | 'md';

const BASE =
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-bold transition duration-200 ease-out-soft hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-on-accent shadow-[0_10px_24px_-8px] shadow-accent/50 hover:brightness-110',
  whatsapp:
    'bg-whatsapp text-white shadow-[0_10px_24px_-8px] shadow-whatsapp/60 hover:brightness-105',
  outline: 'border-2 border-ink text-ink hover:bg-ink hover:text-bg',
  dark: 'bg-ink text-bg hover:brightness-125',
  ghost: 'text-accent hover:bg-surface',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 text-sm',
  md: 'min-h-13 px-6 text-base',
};

/**
 * Styles a native <a> or <button>, so semantics and keyboard behaviour stay native.
 * Usage: `<a appButton variant="whatsapp" [href]="url">…</a>`
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- attribute selector keeps native <a>/<button> semantics
  selector: 'a[appButton], button[appButton]',
  template: '<ng-content />',
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  protected readonly classes = computed(() =>
    `${BASE} ${VARIANTS[this.variant()]} ${SIZES[this.size()]}`.split(/\s+/),
  );

  constructor() {
    // Add/remove our classes without touching the consumer's own `class` attribute
    // (a host [class] binding would overwrite utilities like `hidden sm:inline-flex`).
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const renderer = inject(Renderer2);
    let applied: string[] = [];
    effect(() => {
      const next = this.classes();
      for (const cls of applied) if (!next.includes(cls)) renderer.removeClass(element, cls);
      for (const cls of next) renderer.addClass(element, cls);
      applied = next;
    });
  }
}
