import { Component, inject, input } from '@angular/core';

import { I18n } from '@core/i18n/i18n';

import { RevealDirective } from '@shared/directives/reveal.directive';
import { AutoplayVideoDirective } from '@shared/directives/autoplay-video.directive';
import { BrowserWindow } from '@shared/ui/browser-window/browser-window';
import { Chip } from '@shared/ui/chip/chip';
import { Icon } from '@shared/ui/icon/icon';
import { ArrowUpRight, Code, Target, Trophy } from '@shared/ui/icon/icons';
import type { Project } from '../../data/projects';
import { BankMock } from './bank-mock';

@Component({
  selector: 'app-project-case',
  imports: [RevealDirective, AutoplayVideoDirective, BrowserWindow, Chip, Icon, BankMock],
  host: { class: 'grid items-center gap-10 lg:grid-cols-2 lg:gap-14' },
  template: `
    @let p = project();
    <div
      class="project-visual overflow-hidden rounded-[28px] bg-surface px-6 pt-6 sm:px-10 sm:pt-10"
      [class.lg:order-2]="reversed()"
      appReveal
      [revealVariant]="reversed() ? 'right' : 'left'"
    >
      <app-browser-window>
        @switch (p.media.kind) {
          @case ('video') {
            <video
              appAutoplay
              preload="none"
              class="block aspect-[1280/592] w-full object-cover object-top"
              [attr.poster]="'videos/' + p.media.name + '-escritorio-poster.webp'"
              [attr.aria-label]="p.media.alt"
            >
              <source [src]="'videos/' + p.media.name + '-escritorio.webm'" type="video/webm" />
              <source [src]="'videos/' + p.media.name + '-escritorio.mp4'" type="video/mp4" />
            </video>
          }
          @case ('bank-mock') {
            <app-bank-mock role="img" [attr.aria-label]="p.media.alt" />
          }
        }
      </app-browser-window>
    </div>

    <div>
      <p
        class="inline-block rounded-full bg-surface-2 px-3 py-1.5 text-[0.8rem] font-semibold text-ink-2"
        appReveal
        [revealVariant]="textVariant()"
      >
        {{ p.kicker }}
      </p>
      <h3
        class="mt-4 mb-5 font-display text-[2rem] leading-[1.1] font-extrabold tracking-tight text-balance"
        appReveal
        [revealVariant]="textVariant()"
        [revealDelay]="1"
      >
        {{ p.title }}
      </h3>
      <dl class="space-y-4">
        @for (row of rows; track row.key; let i = $index) {
          <div class="flex gap-3.5" appReveal [revealVariant]="textVariant()" [revealDelay]="i + 2">
            <dt class="contents">
              <span
                class="grid size-9 shrink-0 place-items-center rounded-[10px]"
                [class.bg-surface]="!row.highlight"
                [class.text-accent]="!row.highlight"
                [class.bg-accent]="row.highlight"
                [class.text-on-accent]="row.highlight"
              >
                <app-icon [icon]="row.icon" [size]="17" />
              </span>
            </dt>
            <dd>
              <span class="block text-[0.82rem] font-bold">{{ t().projects[row.key] }}</span>
              <span class="block text-[0.95rem] leading-relaxed text-ink-2">{{ p[row.key] }}</span>
            </dd>
          </div>
        }
      </dl>
      <ul class="my-4 flex flex-wrap gap-2" [attr.aria-label]="t().projects.stack">
        @for (tech of p.stack; track tech; let i = $index) {
          <li appReveal revealVariant="pop" [revealDelay]="i + 5">
            <app-chip>{{ tech }}</app-chip>
          </li>
        }
      </ul>
      @if (p.link; as link) {
        <a
          class="inline-flex items-center gap-1.5 font-bold text-accent hover:underline"
          [href]="link.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ link.label }}
          <app-icon [icon]="icons.ArrowUpRight" [size]="17" />
          <span class="sr-only">{{ t().newTab }}</span>
        </a>
      } @else if (p.linkNote) {
        <p class="font-bold text-ink-2">{{ p.linkNote }}</p>
      }
    </div>
  `,
  styles: `
    .project-visual :is(video, app-bank-mock) {
      transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .project-visual:hover :is(video, app-bank-mock) {
      transform: scale(1.03);
    }
  `,
})
export class ProjectCase {
  readonly project = input.required<Project>();
  readonly reversed = input(false);
  protected readonly t = inject(I18n).t;
  protected readonly icons = { ArrowUpRight };
  protected readonly rows = [
    { key: 'challenge', icon: Target, highlight: false },
    { key: 'work', icon: Code, highlight: false },
    { key: 'result', icon: Trophy, highlight: true },
  ] as const;

  protected textVariant(): 'left' | 'right' {
    return this.reversed() ? 'left' : 'right';
  }
}
