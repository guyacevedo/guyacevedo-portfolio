import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { PreferencesStore } from '@core/preferences/preferences.store';
import { TiltDirective } from './tilt.directive';

@Component({
  imports: [TiltDirective],
  template: `<div appTilt [tiltMax]="10"></div>`,
})
class HostComponent {}

function move(element: HTMLElement, x: number, y: number): void {
  element.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect;
  const event = new MouseEvent('pointermove', { clientX: x, clientY: y, bubbles: true });
  Object.defineProperty(event, 'pointerType', { value: 'mouse' });
  element.dispatchEvent(event);
}

describe('TiltDirective', () => {
  beforeEach(() => localStorage.clear());

  it('tilts toward the pointer and resets on leave', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement.querySelector('div');
    move(element, 100, 0);
    await fixture.whenStable();
    expect(element.style.getPropertyValue('--tilt-x')).toBe('5deg');
    expect(element.style.getPropertyValue('--tilt-y')).toBe('5deg');
    element.dispatchEvent(new MouseEvent('pointerleave'));
    await fixture.whenStable();
    expect(element.style.getPropertyValue('--tilt-x')).toBe('0deg');
  });

  it('stays still when motion is reduced', async () => {
    TestBed.inject(PreferencesStore).toggle('reduceMotion');
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement.querySelector('div');
    move(element, 100, 0);
    await fixture.whenStable();
    expect(element.style.getPropertyValue('--tilt-x')).toBe('0deg');
  });
});
