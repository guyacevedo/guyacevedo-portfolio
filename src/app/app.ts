import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Analytics } from './core/consent/analytics';
import { I18n } from './core/i18n/i18n';
import { PreferencesStore } from './core/preferences/preferences.store';
import { CookieBanner } from './layout/cookie-banner/cookie-banner';
import { FloatingActions } from './layout/floating-actions/floating-actions';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, FloatingActions, CookieBanner],
  template: `
    <a href="#main" class="skip-link">{{ t().skipLink }}</a>
    <app-header />
    <main id="main" tabindex="-1" class="outline-none">
      <router-outlet />
    </main>
    <app-footer />
    <app-floating-actions />
    <app-cookie-banner />
  `,
})
export class App {
  /** Instantiating the store applies saved theme / a11y preferences on startup. */
  protected readonly preferences = inject(PreferencesStore);
  protected readonly t = inject(I18n).t;
  /** Starts analytics only once the visitor accepts cookies. */
  protected readonly analytics = inject(Analytics);
}
