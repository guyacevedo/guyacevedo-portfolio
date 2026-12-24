import { TestBed } from '@angular/core/testing';

import { SITE } from '@core/config/site.config';
import { a11yViolations, describeViolations } from '../../../../testing/axe';
import { WhatsappCta } from './whatsapp-cta';

describe('WhatsappCta', () => {
  it('links to wa.me without printing the number', async () => {
    const fixture = TestBed.createComponent(WhatsappCta);
    fixture.componentRef.setInput('message', 'Hola');
    await fixture.whenStable();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.href).toBe(`https://wa.me/${SITE.whatsappNumber}?text=Hola`);
    expect(link.textContent).not.toContain(SITE.whatsappNumber);
    expect(link.rel).toContain('noopener');
    const violations = await a11yViolations(fixture.nativeElement);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
