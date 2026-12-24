import { isPlatformServer } from '@angular/common';
import { Component, PLATFORM_ID, PendingTasks, effect, inject } from '@angular/core';

import { SITE } from '@core/config/site.config';
import { I18n } from '@core/i18n/i18n';
import { Seo } from '@core/seo/seo';
import { homeStructuredData } from '@core/seo/structured-data';

import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Education } from './sections/education/education';
import { Experience } from './sections/experience/experience';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { TechStack } from './sections/tech-stack/tech-stack';

@Component({
  selector: 'app-home-page',
  imports: [Hero, Projects, About, Experience, TechStack, Education, Contact],
  template: `
    <app-hero id="top" />
    <app-projects
      id="proyectos"
      class="anchor-padded"
      aria-labelledby="proyectos-title"
      role="region"
    />
    <app-about id="sobre-mi" class="anchor-padded" aria-labelledby="sobre-mi-title" role="region" />
    <app-experience
      id="experiencia"
      class="anchor-padded"
      aria-labelledby="experiencia-title"
      role="region"
    />
    <app-tech-stack
      id="tecnologias"
      class="anchor-flush"
      aria-labelledby="tecnologias-title"
      role="region"
    />
    <app-education
      id="formacion"
      class="anchor-flush"
      aria-labelledby="formacion-title"
      role="region"
    />
    <app-contact
      id="contacto"
      class="anchor-flush"
      aria-labelledby="contacto-title"
      role="region"
    />
  `,
})
export class HomePage {
  constructor() {
    const i18n = inject(I18n);
    const seo = inject(Seo);
    effect(() => {
      const t = i18n.t();
      seo.update({
        lang: i18n.lang(),
        title: `${t.titles.home} · ${SITE.name}`,
        description: t.description,
        path: '/',
      });
    });
    // Structured data is written only at prerender time; the FAQ stays out of the browser bundle.
    if (isPlatformServer(inject(PLATFORM_ID))) {
      const lang = i18n.lang();
      void inject(PendingTasks).run(async () => {
        const { FAQ } = await import('@features/faq-chat/data/faq');
        seo.setJsonLd(homeStructuredData(lang, FAQ[lang]));
      });
    }
  }
}
