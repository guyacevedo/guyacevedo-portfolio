import { Service, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

import { SITE } from '../config/site.config';
import { langFromUrl } from '../i18n/i18n';
import { UI } from '../i18n/ui';

/** Sets "<route title> · Guy Acevedo" on every navigation. */
@Service()
export class PageTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const routeTitle = this.buildTitle(snapshot);
    const role = UI[langFromUrl(snapshot.url)].role;
    this.title.setTitle(routeTitle ? `${routeTitle} · ${SITE.name}` : `${SITE.name} · ${role}`);
  }
}
