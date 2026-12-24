import { Component, computed, inject, input } from '@angular/core';

import { whatsappUrl } from '@core/config/site.config';
import { I18n } from '@core/i18n/i18n';
import { Button, ButtonSize } from '../button/button';
import { Icon } from '../icon/icon';
import { MessageCircle } from '../icon/icons';

/** WhatsApp call to action. The number is only inside the link, never shown as text. */
@Component({
  selector: 'app-whatsapp-cta',
  imports: [Button, Icon],
  template: `
    <a
      appButton
      variant="whatsapp"
      [size]="size()"
      [href]="url()"
      target="_blank"
      rel="noopener noreferrer"
    >
      <app-icon [icon]="icon" [size]="size() === 'sm' ? 17 : 20" />
      {{ label() ?? t().hero.whatsapp }}
      <span class="sr-only">{{ t().waNewTab }}</span>
    </a>
  `,
})
export class WhatsappCta {
  /** Defaults to "Escríbeme por WhatsApp" in the current language. */
  readonly label = input<string | undefined>(undefined);
  /** Prefilled message. Defaults to the generic one in the current language. */
  readonly message = input<string | undefined>(undefined);
  readonly size = input<ButtonSize>('md');
  protected readonly t = inject(I18n).t;
  protected readonly icon = MessageCircle;
  protected readonly url = computed(() => whatsappUrl(this.message() ?? this.t().whatsappMessage));
}
