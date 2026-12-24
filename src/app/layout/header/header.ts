import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE } from '@core/config/site.config';
import { I18n } from '@core/i18n/i18n';
import { PreferencesStore } from '@core/preferences/preferences.store';
import { Button } from '@shared/ui/button/button';
import { Icon } from '@shared/ui/icon/icon';
import { Accessibility, Download, Menu, Moon, Sun, X } from '@shared/ui/icon/icons';
import { Logo } from '@shared/ui/logo/logo';
import { A11yDialog } from '../a11y-panel/a11y-dialog';
import { NAV_LINKS } from '../navigation';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Logo, Icon, Button],
  host: {
    class:
      'sticky top-0 z-[60] block border-b bg-bg/80 backdrop-blur-md transition-colors duration-300',
    '[class.border-line]': 'scrolled()',
    '[class.border-transparent]': '!scrolled()',
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'menuOpen.set(false)',
  },
  template: `
    <div
      class="mx-auto flex h-19 max-w-6xl items-center justify-between gap-4 px-6 max-[359px]:gap-2 max-[359px]:px-4"
    >
      <a [routerLink]="i18n.home()" fragment="top" class="rounded-xl">
        <app-logo class="text-ink" />
        <span class="sr-only">, {{ t().nav.homeAria }}</span>
      </a>

      <nav [attr.aria-label]="t().nav.label" class="nav-desktop hidden lg:block">
        <ul class="flex gap-1 rounded-full bg-surface-2 p-1.5">
          @for (link of links; track link.fragment) {
            <li>
              <a
                [routerLink]="i18n.home()"
                [fragment]="link.fragment"
                class="block rounded-full px-3 py-2 text-[0.9rem] font-medium whitespace-nowrap text-ink-2 transition hover:bg-bg hover:text-ink xl:px-4"
              >
                {{ t().nav[link.key] }}
              </a>
            </li>
          }
        </ul>
      </nav>

      <div class="flex items-center gap-2.5">
        <a
          class="lang-switch flex h-11 items-center gap-1 rounded-full border-[1.5px] border-line px-3 text-[0.8rem] font-bold"
          [routerLink]="i18n.otherLangUrl()"
          [attr.hreflang]="i18n.lang() === 'es' ? 'en' : 'es'"
        >
          <span [class.text-ink-2]="i18n.lang() !== 'es'" [class.font-normal]="i18n.lang() !== 'es'"
            >ES</span
          >
          <span class="text-ink-2" aria-hidden="true">·</span>
          <span [class.text-ink-2]="i18n.lang() !== 'en'" [class.font-normal]="i18n.lang() !== 'en'"
            >EN</span
          >
          <span class="sr-only">{{ t().nav.switchTo }}</span>
        </a>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-full border-[1.5px] border-line text-ink transition hover:border-accent hover:text-accent max-sm:hidden"
          [attr.aria-label]="prefs.dark() ? t().nav.toLight : t().nav.toDark"
          [attr.aria-pressed]="prefs.dark()"
          (click)="prefs.toggle('dark')"
        >
          <app-icon [icon]="prefs.dark() ? icons.Sun : icons.Moon" [size]="18" />
        </button>
        <span class="header-cv hidden sm:block">
          <a appButton variant="dark" size="sm" [href]="cvPath()" download>
            <!-- Between lg and xl the menu leaves little room: show just "CV". -->
            <span class="lg:max-xl:sr-only">{{ t().nav.downloadCv }}</span>
            <span class="hidden lg:max-xl:inline" aria-hidden="true">CV</span>
            <app-icon [icon]="icons.Download" [size]="16" />
          </a>
        </span>
        <button
          type="button"
          class="nav-toggle grid size-11 place-items-center rounded-full border-[1.5px] border-line text-ink lg:hidden"
          aria-controls="mobile-menu"
          [attr.aria-expanded]="menuOpen()"
          [attr.aria-label]="menuOpen() ? t().nav.closeMenu : t().nav.openMenu"
          (click)="menuOpen.set(!menuOpen())"
        >
          <app-icon [icon]="menuOpen() ? icons.X : icons.Menu" [size]="20" />
        </button>
      </div>
    </div>

    @if (menuOpen()) {
      <nav
        id="mobile-menu"
        [attr.aria-label]="t().nav.mobileLabel"
        class="h-[calc(100dvh-4.75rem)] overflow-y-auto overscroll-contain border-t border-line bg-bg px-6 pt-2 pb-28 lg:hidden"
      >
        <ul class="flex flex-col">
          @for (link of links; track link.fragment; let i = $index) {
            <li class="mobile-menu-item" [style.--i]="i">
              <a
                [routerLink]="i18n.home()"
                [fragment]="link.fragment"
                class="block border-b border-line py-4 font-display text-2xl font-bold"
                (click)="menuOpen.set(false)"
              >
                {{ t().nav[link.key] }}
              </a>
            </li>
          }
        </ul>
        <a appButton variant="dark" class="mt-6 w-full" [href]="cvPath()" download>
          {{ t().nav.downloadCv }}
          <app-icon [icon]="icons.Download" [size]="16" />
        </a>
        <!-- Small screens have no room for the theme button in the header. -->
        <button
          appButton
          variant="outline"
          type="button"
          class="mt-3 w-full sm:hidden"
          (click)="prefs.toggle('dark')"
        >
          <app-icon [icon]="prefs.dark() ? icons.Sun : icons.Moon" [size]="18" />
          {{ prefs.dark() ? t().nav.toLight : t().nav.toDark }}
        </button>
        <button
          appButton
          variant="outline"
          type="button"
          class="mt-3 w-full"
          aria-haspopup="dialog"
          (click)="openA11y()"
        >
          <app-icon [icon]="icons.Accessibility" [size]="18" />
          {{ t().a11y.title }}
        </button>
      </nav>
    }
  `,
})
export class Header {
  protected readonly prefs = inject(PreferencesStore);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly links = NAV_LINKS;
  protected readonly cvPath = computed(() => SITE.cvPath[this.i18n.lang()]);
  protected readonly icons = { Accessibility, Download, Menu, Moon, Sun, X };
  private readonly a11yDialog = inject(A11yDialog);

  protected openA11y(): void {
    this.menuOpen.set(false);
    this.a11yDialog.open();
  }
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected onScroll(): void {
    if (this.isBrowser) this.scrolled.set(window.scrollY > 10);
  }
}
