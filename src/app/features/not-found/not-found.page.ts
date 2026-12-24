import { Component, inject } from '@angular/core';

import { SITE } from '@core/config/site.config';
import { RouterLink } from '@angular/router';

import { I18n } from '@core/i18n/i18n';
import { Seo } from '@core/seo/seo';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 class="font-display text-5xl font-extrabold">{{ t().notFound.title }}</h1>
      <a [routerLink]="i18n.home()" class="mt-8 inline-block font-bold text-accent underline">
        {{ t().notFound.back }}
      </a>
    </section>
  `,
})
export class NotFoundPage {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;

  constructor() {
    const t = this.t();
    inject(Seo).update({
      lang: this.i18n.lang(),
      title: `${t.titles.notFound} · ${SITE.name}`,
      description: t.description,
      path: '/404',
      noindex: true,
    });
  }
}
