import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SITE } from '@core/config/site.config';
import { a11yViolations, describeViolations } from '../../../testing/axe';
import { NAV_LINKS } from '../../layout/navigation';
import { EXPERIENCE } from './data/experience';
import { PROJECTS } from './data/projects';
import { HomePage } from './home.page';

describe('HomePage', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  async function render() {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('has a target for every navigation link', async () => {
    const element = await render();
    for (const link of NAV_LINKS) expect(element.querySelector(`#${link.fragment}`)).not.toBeNull();
  });

  it('renders all projects and jobs from the data files', async () => {
    const element = await render();
    expect(element.querySelectorAll('app-project-case')).toHaveLength(PROJECTS.es.length);
    expect(element.querySelectorAll('.timeline-card')).toHaveLength(EXPERIENCE.es.length);
  });

  it('has a single h1 and never prints the WhatsApp number', async () => {
    const element = await render();
    expect(element.querySelectorAll('h1')).toHaveLength(1);
    expect(element.textContent).not.toContain(SITE.whatsappNumber);
  });

  it('has no accessibility violations', async () => {
    const element = await render();
    const violations = await a11yViolations(element);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
