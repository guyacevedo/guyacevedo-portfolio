import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { intersect } from '../../../testing/intersection-observer';
import { RevealDirective } from './reveal.directive';

@Component({
  imports: [RevealDirective],
  template: `
    <p appReveal [revealDelay]="2">Hola</p>
    <p appReveal revealVariant="drop">Chip</p>
  `,
})
class HostComponent {}

describe('RevealDirective', () => {
  it('adds the reveal classes and the stagger variable', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const [first, second] = fixture.nativeElement.querySelectorAll('p');
    expect(first.classList.contains('reveal')).toBe(true);
    expect(first.classList.contains('reveal-up')).toBe(true);
    expect(first.style.getPropertyValue('--reveal-delay')).toBe('2');
    expect(second.classList.contains('reveal-drop')).toBe(true);
  });
});

describe('RevealDirective visibility', () => {
  it('becomes visible once it scrolls into view and stays visible', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const first: HTMLElement = fixture.nativeElement.querySelector('p');
    expect(first.classList.contains('is-visible')).toBe(false);

    intersect(first);
    await fixture.whenStable();
    expect(first.classList.contains('is-visible')).toBe(true);

    intersect(first, false);
    await fixture.whenStable();
    expect(first.classList.contains('is-visible')).toBe(true);
  });
});
