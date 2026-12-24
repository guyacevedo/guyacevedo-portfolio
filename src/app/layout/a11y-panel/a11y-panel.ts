import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { I18n } from '@core/i18n/i18n';

import {
  BooleanPreference,
  FontScale,
  PreferencesStore,
} from '@core/preferences/preferences.store';
import { Icon } from '@shared/ui/icon/icon';
import {
  Accessibility,
  Contrast,
  IconNode,
  Moon,
  MousePointer2,
  Pause,
  RotateCcw,
  Type,
  Underline,
  X,
} from '@shared/ui/icon/icons';

interface Option {
  key: BooleanPreference;
  icon: IconNode;
}

/** Accessibility settings dialog. Opened by the floating button (FloatingActions). */
@Component({
  selector: 'app-a11y-panel',
  imports: [Icon, RouterLink],
  template: `
    <dialog
      #dialog
      class="a11y-dialog fixed top-auto bottom-24 left-4 m-0 w-[min(400px,calc(100vw-2rem))] rounded-3xl bg-bg p-6 text-ink shadow-2xl backdrop:bg-ink/60 sm:left-6"
      aria-labelledby="a11y-title"
      closedby="any"
    >
      <div class="mb-2 flex items-center justify-between">
        <h2 id="a11y-title" class="flex items-center gap-2.5 font-display text-2xl font-extrabold">
          <app-icon class="text-accent" [icon]="icons.Accessibility" [size]="22" />
          {{ t().a11y.title }}
        </h2>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-full bg-surface-2"
          [attr.aria-label]="t().a11y.close"
          (click)="close()"
        >
          <app-icon [icon]="icons.X" [size]="18" />
        </button>
      </div>
      <p class="text-sm leading-relaxed text-ink-2">
        {{ t().a11y.intro }}
      </p>

      <fieldset class="mt-4">
        <legend class="mb-2 text-sm font-bold">{{ t().a11y.textSize }}</legend>
        <div class="flex gap-1 rounded-2xl bg-surface-2 p-1">
          @for (size of sizes; track size.value; let i = $index) {
            <button
              type="button"
              class="h-11 flex-1 rounded-xl font-display font-extrabold transition"
              [class.bg-accent]="prefs.fontScale() === size.value"
              [class.text-on-accent]="prefs.fontScale() === size.value"
              [attr.aria-pressed]="prefs.fontScale() === size.value"
              [attr.aria-label]="t().a11y.sizes[i]"
              (click)="prefs.setFontScale(size.value)"
            >
              {{ size.label }}
            </button>
          }
        </div>
      </fieldset>

      <div class="mt-4 grid grid-cols-2 gap-2.5">
        @for (option of options; track option.key) {
          <button
            type="button"
            class="flex min-h-23 flex-col justify-between rounded-2xl border-[1.5px] p-3.5 text-left text-sm font-semibold transition"
            [class.border-accent]="prefs[option.key]()"
            [class.bg-surface]="prefs[option.key]()"
            [class.border-line]="!prefs[option.key]()"
            [attr.aria-pressed]="prefs[option.key]()"
            (click)="prefs.toggle(option.key)"
          >
            <span class="flex w-full items-center justify-between text-accent">
              <app-icon [icon]="option.icon" [size]="20" />
              <span class="switch" [class.is-on]="prefs[option.key]()" aria-hidden="true"></span>
            </span>
            {{ t().a11y[option.key] }}
          </button>
        }
      </div>

      <div class="mt-4 flex items-center justify-between text-sm">
        <button
          type="button"
          class="flex min-h-11 items-center gap-1.5 font-semibold text-ink-2"
          (click)="prefs.reset()"
        >
          <app-icon [icon]="icons.RotateCcw" [size]="15" />
          {{ t().a11y.reset }}
        </button>
        <a
          [routerLink]="i18n.path('/legal/accesibilidad')"
          class="font-semibold text-accent underline"
          (click)="close()"
        >
          {{ t().a11y.statement }}
        </a>
      </div>
    </dialog>
  `,
})
export class A11yPanel {
  protected readonly prefs = inject(PreferencesStore);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly icons = { Accessibility, RotateCcw, X };
  protected readonly sizes: { value: FontScale; label: string }[] = [
    { value: 0.9, label: 'A−' },
    { value: 1, label: 'A' },
    { value: 1.12, label: 'A+' },
    { value: 1.25, label: 'A++' },
  ];
  protected readonly options: Option[] = [
    { key: 'highContrast', icon: Contrast },
    { key: 'dark', icon: Moon },
    { key: 'underlineLinks', icon: Underline },
    { key: 'reduceMotion', icon: Pause },
    { key: 'readableFont', icon: Type },
    { key: 'bigCursor', icon: MousePointer2 },
  ];

  open(): void {
    const dialog = this.dialog().nativeElement;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  close(): void {
    const dialog = this.dialog().nativeElement;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  get isOpen(): boolean {
    return this.dialog().nativeElement.hasAttribute('open');
  }

  constructor() {
    // Light dismiss: clicking the backdrop (the <dialog> itself, outside the card) closes it.
    // `closedby="any"` does this natively where supported; this covers the rest (Safari).
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const dialog = this.dialog().nativeElement;
      const onClick = (event: MouseEvent) => {
        if (event.target === dialog) this.close();
      };
      dialog.addEventListener('click', onClick);
      destroyRef.onDestroy(() => dialog.removeEventListener('click', onClick));
    });
  }
}
