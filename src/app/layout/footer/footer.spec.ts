import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SITE } from '@core/config/site.config';
import { LEGAL_DOCUMENTS } from '@features/legal/legal-documents';
import { a11yViolations, describeViolations } from '../../../testing/axe';
import { Footer } from './footer';

describe('Footer', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('links every legal document and social profile', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    for (const doc of LEGAL_DOCUMENTS.es) {
      expect(element.querySelector(`a[href="/legal/${doc.slug}"]`)).not.toBeNull();
    }
    expect(element.querySelector(`a[href="${SITE.linkedinUrl}"]`)).not.toBeNull();
    expect(element.querySelector(`a[href="${SITE.githubUrl}"]`)).not.toBeNull();
  });

  it('never prints the WhatsApp number', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).not.toContain(SITE.whatsappNumber);
  });

  it('has no accessibility violations', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const violations = await a11yViolations(fixture.nativeElement);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
