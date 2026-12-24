import { Component, computed, inject } from '@angular/core';

import { SITE, whatsappUrl } from '@core/config/site.config';
import { I18n } from '@core/i18n/i18n';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { BrandIcon } from '@shared/ui/icon/brand-icon';
import { Icon } from '@shared/ui/icon/icon';
import {
  ArrowUpRight,
  FileDown,
  IconNode,
  LINKEDIN,
  Mail,
  MessageCircle,
} from '@shared/ui/icon/icons';

interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon?: IconNode;
  brand?: typeof LINKEDIN;
  whatsapp?: boolean;
  external?: boolean;
  download?: boolean;
}

/** Title appears word by word; the links drop in one after another. */
@Component({
  selector: 'app-contact',
  imports: [RevealDirective, Icon, BrandIcon],
  host: { class: 'block' },
  template: `
    <div class="mx-auto max-w-6xl px-6">
      <div
        class="contact-box grid grid-cols-[minmax(0,1fr)] items-center gap-12 overflow-hidden rounded-[36px] bg-accent px-5 py-10 text-on-accent sm:p-16 lg:grid-cols-[1fr_420px]"
        appReveal
      >
        <div>
          <p class="font-note text-3xl">{{ t().contact.note }}</p>
          <h2
            id="contacto-title"
            class="my-3 font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-[3.3rem]"
            [attr.aria-label]="t().contact.title"
          >
            @for (word of titleWords(); track $index) {
              <span class="contact-word inline-block" aria-hidden="true" [style.--i]="$index"
                >{{ word }}&nbsp;</span
              >
            }
          </h2>
          <p class="opacity-90">{{ t().availability }}.</p>
        </div>
        <ul class="flex flex-col gap-3">
          @for (link of links(); track link.label; let i = $index) {
            <li class="contact-link" [style.--i]="i">
              <a
                class="flex items-center gap-3.5 rounded-[18px] px-4 py-4 transition hover:translate-x-1.5 sm:px-5"
                [class.bg-whatsapp]="link.whatsapp"
                [class.text-white]="link.whatsapp"
                [class.bg-bg]="!link.whatsapp"
                [class.text-ink]="!link.whatsapp"
                [href]="link.href"
                [attr.target]="link.external ? '_blank' : null"
                [attr.rel]="link.external ? 'noopener noreferrer' : null"
                [attr.download]="link.download ? '' : null"
              >
                @if (link.icon) {
                  <app-icon [class.text-accent]="!link.whatsapp" [icon]="link.icon" [size]="22" />
                } @else if (link.brand) {
                  <app-brand-icon class="text-accent" [icon]="link.brand" [size]="20" />
                }
                <span class="min-w-0 flex-1 wrap-anywhere">
                  <small class="block text-xs">{{ link.label }}</small>
                  <b class="max-[399px]:text-[0.9rem]">{{ link.value }}</b>
                </span>
                <app-icon class="max-[399px]:hidden" [icon]="arrow" [size]="18" />
              </a>
            </li>
          }
        </ul>
      </div>
    </div>
  `,
  styles: `
    .contact-word {
      opacity: 0;
      transform: translateY(0.6em) rotate(4deg);
      transition: 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
      transition-delay: calc(var(--i) * 70ms);
    }
    .contact-box.is-visible .contact-word {
      opacity: 1;
      transform: none;
    }
    .contact-link {
      opacity: 0;
      transform: translateY(-80px) rotate(-3deg);
    }
    .contact-box.is-visible .contact-link {
      animation: drop 0.8s calc(0.4s + var(--i) * 130ms) cubic-bezier(0.3, 1.4, 0.5, 1) forwards;
    }
    .contact-box.reveal {
      opacity: 1;
      transform: none;
    }
    @keyframes drop {
      to {
        opacity: 1;
        transform: none;
      }
    }
  `,
})
export class Contact {
  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly titleWords = computed(() => this.t().contact.title.split(' '));
  protected readonly arrow = ArrowUpRight;
  protected readonly links = computed<ContactLink[]>(() => {
    const c = this.t().contact;
    return [
      {
        label: c.fastest,
        value: c.whatsapp,
        href: whatsappUrl(this.t().whatsappMessage),
        icon: MessageCircle,
        whatsapp: true,
        external: true,
      },
      ...(SITE.email
        ? [{ label: c.email, value: SITE.email, href: `mailto:${SITE.email}`, icon: Mail }]
        : []),
      {
        label: c.linkedin,
        value: c.seeProfile,
        href: SITE.linkedinUrl,
        brand: LINKEDIN,
        external: true,
      },
      {
        label: c.cv,
        value: c.downloadPdf,
        href: SITE.cvPath[this.i18n.lang()],
        icon: FileDown,
        download: true,
      },
    ];
  });
}
