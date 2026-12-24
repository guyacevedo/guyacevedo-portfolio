import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { a11yViolations, describeViolations } from '../../../testing/axe';
import { LEGAL_DOCUMENTS } from './legal-documents';
import { LegalPage } from './legal.page';

describe('LegalPage', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  async function render(slug: string) {
    const fixture = TestBed.createComponent(LegalPage);
    fixture.componentRef.setInput('slug', slug);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it.each(LEGAL_DOCUMENTS.es.map((d) => [d.slug, d.title]))('renders %s', async (slug, title) => {
    const element = await render(slug);
    expect(element.querySelector('h1')?.textContent).toContain(title);
    expect(element.querySelectorAll('.legal-prose h2').length).toBeGreaterThan(0);
    expect(TestBed.inject(Title).getTitle()).toContain(title);
  });

  it('links all legal documents in the sidebar', async () => {
    const element = await render('cookies');
    const links = element.querySelectorAll('nav[aria-label="Documentos legales"] a');
    expect(links).toHaveLength(LEGAL_DOCUMENTS.es.length);
  });

  it('shows a not-found message for an unknown slug', async () => {
    const element = await render('no-existe');
    expect(element.querySelector('h1')?.textContent).toContain('Documento no encontrado');
  });

  it('has no accessibility violations', async () => {
    const element = await render('tratamiento-datos');
    const violations = await a11yViolations(element);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
