import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject } from '@angular/core';

import { I18n } from '@core/i18n/i18n';

import { RevealDirective } from '@shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, RevealDirective],
  host: { class: 'block bg-surface py-28' },
  template: `
    <div class="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2">
      <div class="about-photo relative h-80 sm:h-96" appReveal revealVariant="wipe">
        <div
          class="about-shadow absolute inset-[20px_-20px_-20px_20px] rounded-[28px] bg-accent"
        ></div>
        <div class="relative size-full overflow-hidden rounded-[28px]">
          <img
            ngSrc="images/guy-trabajando.webp"
            width="1024"
            height="360"
            class="about-img size-full object-cover"
            [alt]="t().about.photoAlt"
          />
        </div>
        <span
          class="about-note absolute right-8 -bottom-6 rounded-[14px] bg-accent px-4 py-2 font-note text-2xl text-on-accent"
          aria-hidden="true"
        >
          {{ t().about.photoNote }}
        </span>
      </div>
      <div>
        <p class="font-note text-3xl text-accent" appReveal>{{ t().about.note }}</p>
        <h2
          id="sobre-mi-title"
          class="mt-2 mb-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-[3.3rem]"
          [attr.aria-label]="t().about.title"
        >
          @for (word of titleWords(); track $index) {
            <span class="inline-block" aria-hidden="true" appReveal [revealDelay]="$index + 1"
              >{{ word }}&nbsp;</span
            >
          }
        </h2>
        <p class="mb-4 text-[1.05rem] leading-relaxed text-ink-2" appReveal [revealDelay]="3">
          {{ t().about.p1 }}
        </p>
        <p class="mb-6 text-[1.05rem] leading-relaxed text-ink-2" appReveal [revealDelay]="4">
          {{ t().about.p2 }}
        </p>
        <ul class="flex flex-wrap gap-2.5">
          @for (value of t().about.values; track value; let i = $index) {
            <li
              class="rounded-full bg-bg px-3.5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-lg"
              appReveal
              revealVariant="pop"
              [revealDelay]="i + 5"
            >
              {{ value }}
            </li>
          }
        </ul>
      </div>
    </div>
  `,
  styles: `
    .about-shadow {
      transform: translate(-30px, -30px);
      opacity: 0;
      transition:
        transform 1s 0.5s,
        opacity 0.6s 0.5s;
    }
    .about-photo.is-visible .about-shadow {
      transform: none;
      opacity: 1;
    }
    .about-img {
      transform: scale(1.08);
      transition: transform 1.6s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .about-photo.is-visible .about-img {
      transform: none;
    }
    .about-photo:hover .about-img {
      transform: scale(1.02) rotate(-1deg);
    }
    .about-note {
      transform: rotate(-3deg) scale(0);
      transition: transform 0.6s 1s cubic-bezier(0.3, 1.6, 0.5, 1);
    }
    .about-photo.is-visible .about-note {
      transform: rotate(-3deg) scale(1);
    }
  `,
})
export class About {
  protected readonly t = inject(I18n).t;
  protected readonly titleWords = computed(() => this.t().about.title.split(' '));
}
