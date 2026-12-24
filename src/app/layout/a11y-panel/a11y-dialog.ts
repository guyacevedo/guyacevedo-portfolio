import { Injectable, signal } from '@angular/core';

/** Lets any part of the layout (e.g. the mobile menu) open the accessibility panel. */
@Injectable({ providedIn: 'root' })
export class A11yDialog {
  /** Increments on every request; FloatingActions opens the panel when it changes. */
  readonly requests = signal(0);

  open(): void {
    this.requests.update((n) => n + 1);
  }
}
