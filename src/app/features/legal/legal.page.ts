import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { SITE } from '@core/config/site.config';
import { I18n } from '@core/i18n/i18n';
import { Seo } from '@core/seo/seo';
import { Icon } from '@shared/ui/icon/icon';
import {
  ChevronRight,
  IconNode,
  Accessibility,
  BadgeCheck,
  Type,
  Sparkles,
} from '@shared/ui/icon/icons';
import { LEGAL_CONTENT } from './legal-content';
import { LEGAL_DOCUMENTS } from './legal-documents';
import { CookiePreferences } from './cookie-preferences';
import { renderLegal } from './render-legal';

const NAV_ICONS: Record<string, IconNode> = {
  'tratamiento-datos': BadgeCheck,
  terminos: Type,
  accesibilidad: Accessibility,
  cookies: Sparkles,
};

/** /legal/:slug — prerendered for every document in LEGAL_DOCUMENTS. */
@Component({
  selector: 'app-legal-page',
  imports: [RouterLink, RouterLinkActive, Icon, CookiePreferences],
  template: `
    @if (document(); as doc) {
      <div class="bg-surface">
        <div class="mx-auto max-w-6xl px-6 pt-14 pb-10">
          <nav [attr.aria-label]="t().legal.breadcrumb">
            <ol class="flex items-center gap-1.5 text-sm text-ink-2">
              <li>
                <a [routerLink]="i18n.home()" class="hover:text-accent">{{ t().legal.home }}</a>
              </li>
              <li aria-hidden="true"><app-icon [icon]="chevron" [size]="14" /></li>
              <li aria-current="page" class="font-semibold text-ink">{{ t().legal.legal }}</li>
            </ol>
          </nav>
          <h1
            class="mt-3 max-w-3xl font-display text-4xl leading-tight font-extrabold tracking-tight text-balance md:text-5xl"
          >
            {{ doc.title }}
          </h1>
          @if (rendered()?.updated; as updated) {
            <p class="mt-3 text-ink-2">{{ t().legal.updated }} {{ updated }}</p>
          }
        </div>
      </div>

      <div class="mx-auto grid max-w-6xl gap-12 px-6 pt-12 pb-24 lg:grid-cols-[260px_1fr]">
        <aside class="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <nav [attr.aria-label]="t().legal.documentsAria">
            <p class="mb-2 text-xs font-bold tracking-[0.08em] text-ink-2">
              {{ t().legal.documents }}
            </p>
            <ul class="space-y-1">
              @for (item of documents(); track item.slug) {
                <li>
                  <a
                    class="flex min-h-11 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[0.95rem] text-ink-2 transition hover:text-ink"
                    [routerLink]="i18n.path('/legal/' + item.slug)"
                    routerLinkActive="bg-surface font-bold !text-ink"
                    ariaCurrentWhenActive="page"
                  >
                    <app-icon class="text-accent" [icon]="icons[item.slug]!" [size]="18" />
                    {{ item.navLabel }}
                  </a>
                </li>
              }
            </ul>
          </nav>
          <div class="rounded-2xl bg-surface-2 p-5 text-sm">
            <p class="font-bold">{{ t().legal.helpTitle }}</p>
            <p class="mt-1.5 leading-relaxed text-ink-2">
              {{ t().legal.helpText }}
              @if (email) {
                a <a class="font-bold text-accent" [href]="'mailto:' + email">{{ email }}</a>
              }
              {{ t().legal.helpOr }}
            </p>
          </div>
        </aside>

        <div class="max-w-[70ch] min-w-0">
          @if (slug() === 'cookies') {
            <app-cookie-preferences />
          }
          <article class="legal-prose" [innerHTML]="rendered()?.html"></article>
        </div>
      </div>
    } @else {
      <section class="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 class="font-display text-4xl font-extrabold">{{ t().legal.notFound }}</h1>
        <a [routerLink]="i18n.home()" class="mt-6 inline-block font-bold text-accent underline">
          {{ t().legal.backHome }}
        </a>
      </section>
    }
  `,
})
export class LegalPage {
  /** Bound from the `:slug` route param (withComponentInputBinding). */
  readonly slug = input.required<string>();
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly documents = computed(() => LEGAL_DOCUMENTS[this.i18n.lang()]);
  protected readonly icons = NAV_ICONS;
  protected readonly chevron = ChevronRight;
  protected readonly email = SITE.email;
  protected readonly document = computed(() =>
    this.documents().find((d) => d.slug === this.slug()),
  );
  protected readonly rendered = computed(() => {
    const doc = this.document();
    const markdown = doc ? LEGAL_CONTENT[this.i18n.lang()][doc.slug] : undefined;
    return markdown ? renderLegal(markdown, this.i18n.lang()) : null;
  });

  constructor() {
    const title = inject(Title);
    const seo = inject(Seo);
    effect(() => {
      const doc = this.document();
      const pageTitle = `${doc?.title ?? this.t().legal.notFound} · ${SITE.name}`;
      title.setTitle(pageTitle);
      seo.update({
        lang: this.i18n.lang(),
        title: pageTitle,
        description: doc?.description ?? this.t().description,
        path: `/legal/${this.slug()}`,
        noindex: !doc,
      });
    });
  }
}
