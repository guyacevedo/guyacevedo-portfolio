import { TestBed } from '@angular/core/testing';

import { a11yViolations, describeViolations } from '../../../../testing/axe';
import { SectionHeader } from './section-header';

describe('SectionHeader', () => {
  it('renders note, title and heading id without a11y violations', async () => {
    const fixture = TestBed.createComponent(SectionHeader);
    fixture.componentRef.setInput('note', 'lo que he hecho');
    fixture.componentRef.setInput('title', 'Proyectos reales, en uso hoy.');
    fixture.componentRef.setInput('headingId', 'projects-title');
    await fixture.whenStable();
    const heading: HTMLElement = fixture.nativeElement.querySelector('h2');
    expect(heading.textContent).toContain('Proyectos reales');
    expect(heading.id).toBe('projects-title');
    const violations = await a11yViolations(fixture.nativeElement);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
