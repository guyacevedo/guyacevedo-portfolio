import { NgOptimizedImage } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { I18n } from '@core/i18n/i18n';
import { injectReducedMotion } from '@core/preferences/reduced-motion';
import { TiltDirective } from '@shared/directives/tilt.directive';
import { Button } from '@shared/ui/button/button';
import { Icon } from '@shared/ui/icon/icon';
import { GraduationCap, MapPin } from '@shared/ui/icon/icons';
import { WhatsappCta } from '@shared/ui/whatsapp-cta/whatsapp-cta';
import { HERO_FLOATERS } from '../../data/hero';
import { TechStrip } from '../tech-strip/tech-strip';

/** True once the hero has been shown in this browser tab (the entrance plays only once). */
let introPlayed = false;

/** Test helper: lets each test start as a first visit. */
export function resetHeroIntro(): void {
  introPlayed = false;
}

/**
 * Full-height hero. Entrance animations are pure CSS (they run before JS loads, so the
 * LCP is not delayed); JS only rotates the highlighted word and drives the photo tilt.
 */
@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, RouterLink, Button, Icon, WhatsappCta, TiltDirective, TechStrip],
  host: {
    class: 'flex min-h-[calc(100svh-4.75rem)] flex-col',
    '[class.no-intro]': 'noIntro',
  },
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly floaters = HERO_FLOATERS;
  protected readonly icons = { GraduationCap, MapPin };
  protected readonly current = signal(0);
  private readonly reducedMotion = injectReducedMotion();
  /** Returning to the home page within the app: skip the entrance animation. */
  protected readonly noIntro = isPlatformBrowser(inject(PLATFORM_ID)) && introPlayed;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      introPlayed = true;
      const id = setInterval(() => {
        if (!this.reducedMotion()) this.current.update((i) => (i + 1) % this.t().hero.words.length);
      }, 2600);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }
}
