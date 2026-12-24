import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE, whatsappUrl } from '@core/config/site.config';
import { ConsentStore } from '@core/consent/consent.store';
import { I18n } from '@core/i18n/i18n';
import { LEGAL_DOCUMENTS } from '@features/legal/legal-documents';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { Icon } from '@shared/ui/icon/icon';
import { Briefcase, FileDown, IconNode, Mail, MapPin, MessageCircle } from '@shared/ui/icon/icons';
import { Logo } from '@shared/ui/logo/logo';
import { WhatsappCta } from '@shared/ui/whatsapp-cta/whatsapp-cta';
import { NAV_LINKS } from '../navigation';

interface FooterItem {
  label: string;
  icon?: IconNode;
  route?: string;
  fragment?: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  /** Renders a button instead of a link. */
  action?: () => void;
}

interface FooterColumn {
  title: string;
  letters: string[];
  items: FooterItem[];
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Logo, Icon, WhatsappCta, RevealDirective],
  host: { class: 'block bg-surface-2' },
  template: `
    <div class="mx-auto max-w-6xl px-6 pt-16 pb-28">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1.1fr_1fr_1fr_1.2fr]">
        <div class="space-y-4">
          <app-logo class="text-ink" />
          <p class="max-w-72 text-sm leading-relaxed text-ink-2">{{ t().footer.tagline }}</p>
          <app-whatsapp-cta size="sm" />
        </div>

        @for (column of columns(); track column.title; let c = $index) {
          <div>
            <h2
              class="footer-title mb-4 text-xs font-bold tracking-[0.08em]"
              appReveal
              [revealDelay]="c"
              [attr.aria-label]="column.title"
            >
              @for (letter of column.letters; track $index) {
                <span aria-hidden="true" [style.--j]="$index">{{ letter }}</span>
              }
            </h2>
            <ul class="space-y-2.5 text-sm text-ink-2">
              @for (item of column.items; track item.label) {
                <li class="flex items-center gap-2">
                  @if (item.icon) {
                    <app-icon class="text-accent" [icon]="item.icon" [size]="15" />
                  }
                  @if (item.action) {
                    <button
                      type="button"
                      class="text-left underline decoration-dotted underline-offset-3 transition hover:text-accent"
                      (click)="item.action()"
                    >
                      {{ item.label }}
                    </button>
                  } @else if (item.route) {
                    <a
                      class="transition hover:text-accent"
                      [routerLink]="item.route"
                      [fragment]="item.fragment"
                    >
                      {{ item.label }}
                    </a>
                  } @else if (item.href) {
                    <a
                      class="transition hover:text-accent"
                      [href]="item.href"
                      [attr.target]="item.external ? '_blank' : null"
                      [attr.rel]="item.external ? 'noopener noreferrer' : null"
                      [attr.download]="item.download ? '' : null"
                    >
                      {{ item.label }}
                    </a>
                  } @else {
                    <span>{{ item.label }}</span>
                  }
                </li>
              }
            </ul>
          </div>
        }
      </div>

      <div
        class="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-[0.82rem] text-ink-2"
      >
        <p>© {{ year }} Guy Acevedo · {{ t().footer.copyright }}</p>
        <p class="flex items-center gap-2 font-note text-2xl text-accent">
          {{ t().footer.madeWith }}
          <svg width="22" height="22" viewBox="0 0 250 250" aria-hidden="true">
            <path fill="#DD0031" d="M125 30 31.9 63.2l14.2 123.1L125 230l78.9-43.7 14.2-123.1z" />
            <path
              fill="#fff"
              d="M125 52.1 66.8 182.6h21.7l11.7-29.2h49.4l11.7 29.2H183L125 52.1zm17 83.3h-34l17-40.9 17 40.9z"
            />
          </svg>
        </p>
      </div>
    </div>
  `,
})
export class Footer {
  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly year = new Date().getFullYear();
  protected readonly consent = inject(ConsentStore);

  protected readonly columns = computed<FooterColumn[]>(() => {
    const t = this.t();
    const column = (title: string, items: FooterItem[]): FooterColumn => ({
      title,
      letters: [...title],
      items,
    });
    const contact: FooterItem[] = [
      ...(SITE.email ? [{ label: SITE.email, icon: Mail, href: `mailto:${SITE.email}` }] : []),
      {
        label: 'WhatsApp',
        icon: MessageCircle,
        href: whatsappUrl(t.whatsappMessage),
        external: true,
      },
      { label: t.location, icon: MapPin },
      { label: t.footer.modality, icon: Briefcase },
    ];
    return [
      column(t.footer.contact, contact),
      column(
        t.footer.sections,
        NAV_LINKS.slice(1).map((link) => ({
          label: t.nav[link.key],
          route: this.i18n.home(),
          fragment: link.fragment,
        })),
      ),
      column(t.footer.social, [
        { label: 'LinkedIn', href: SITE.linkedinUrl, external: true },
        { label: 'GitHub', href: SITE.githubUrl, external: true },
        {
          label: t.footer.cvPdf,
          icon: FileDown,
          href: SITE.cvPath[this.i18n.lang()],
          download: true,
        },
      ]),
      column(t.footer.legal, [
        ...LEGAL_DOCUMENTS[this.i18n.lang()].map((doc) => ({
          label: doc.title,
          route: this.i18n.path(`/legal/${doc.slug}`),
        })),
        { label: t.footer.cookieSettings, action: () => this.consent.reset() },
      ]),
    ];
  });
}
