import { TestBed } from '@angular/core/testing';

import { a11yViolations, describeViolations } from '../../../../testing/axe';
import { Logo } from './logo';

describe('Logo', () => {
  it('renders the name and has no accessibility violations', async () => {
    const fixture = TestBed.createComponent(Logo);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain('Guy Acevedo');
    const violations = await a11yViolations(element);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
