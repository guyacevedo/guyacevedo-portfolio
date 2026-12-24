import { Component, computed, inject } from '@angular/core';

import { I18n } from '@core/i18n/i18n';

import { SectionHeader } from '@shared/ui/section-header/section-header';
import { PROJECTS } from '../../data/projects';
import { ProjectCase } from './project-case';

@Component({
  selector: 'app-projects',
  imports: [SectionHeader, ProjectCase],
  host: { class: 'block py-28' },
  template: `
    <div class="mx-auto max-w-6xl px-6">
      <app-section-header
        [note]="t().projects.note"
        [title]="t().projects.title"
        headingId="proyectos-title"
      >
        {{ t().projects.disclaimer }}
      </app-section-header>
      <div class="mt-14 space-y-24">
        @for (project of projects(); track project.id; let odd = $odd) {
          <app-project-case [project]="project" [reversed]="odd" />
        }
      </div>
    </div>
  `,
})
export class Projects {
  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly projects = computed(() => PROJECTS[this.i18n.lang()]);
}
