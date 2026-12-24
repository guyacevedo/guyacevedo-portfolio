import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { a11yViolations, describeViolations } from '../../../../testing/axe';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <a appButton variant="whatsapp" href="https://wa.me/1">Escríbeme</a>
    <button appButton variant="outline" size="sm" type="button" class="mt-4">Ver proyectos</button>
  `,
})
class HostComponent {}

describe('Button', () => {
  it('applies variant and size classes to native elements', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const [link, button] = fixture.nativeElement.querySelectorAll('[appbutton]');
    expect(link.className).toContain('bg-whatsapp');
    expect(button.className).toContain('border-ink');
    expect(button.className).toContain('min-h-11');
    expect(button.classList.contains('mt-4')).toBe(true);
  });

  it('has no accessibility violations', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const violations = await a11yViolations(fixture.nativeElement);
    expect(violations, describeViolations(violations)).toHaveLength(0);
  });
});
