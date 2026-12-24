import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Chip } from './chip';

@Component({
  imports: [Chip],
  template: `<app-chip buzz>Angular</app-chip><app-chip tone="accent">36 meses</app-chip>`,
})
class HostComponent {}

describe('Chip', () => {
  it('maps tone and buzz to classes', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const [outline, accent] = fixture.nativeElement.querySelectorAll('app-chip');
    expect(outline.classList.contains('border-line')).toBe(true);
    expect(outline.classList.contains('chip-buzz')).toBe(true);
    expect(accent.classList.contains('bg-accent')).toBe(true);
    expect(accent.textContent).toContain('36 meses');
  });
});
