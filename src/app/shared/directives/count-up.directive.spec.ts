import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { intersect } from '../../../testing/intersection-observer';
import { CountUpDirective } from './count-up.directive';

@Component({
  imports: [CountUpDirective],
  template: `<span [appCountUp]="8000000" countPrefix="$ "></span>`,
})
class HostComponent {}

describe('CountUpDirective', () => {
  it('renders the final formatted value before animating (prerender / no-JS)', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const text = fixture.nativeElement.querySelector('span').textContent.replace(/\s/g, ' ');
    expect(text).toBe('$ 8.000.000');
  });
});

describe('CountUpDirective animation', () => {
  it('counts from 0 to the target when it scrolls into view', async () => {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => frames.push(cb));
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const span: HTMLElement = fixture.nativeElement.querySelector('span');

    intersect(span);
    await fixture.whenStable();
    expect(span.textContent?.replace(/\s/g, ' ')).toBe('$ 0');

    // Angular's scheduler may also queue frames: run everything pending at a given time.
    const runFrames = (time: number) => frames.splice(0).forEach((cb) => cb(time));
    runFrames(0);
    runFrames(800);
    await fixture.whenStable();
    const middle = Number(span.textContent?.replace(/\D/g, ''));
    expect(middle).toBeGreaterThan(0);
    expect(middle).toBeLessThan(8_000_000);

    runFrames(2000);
    await fixture.whenStable();
    expect(span.textContent?.replace(/\s/g, ' ')).toBe('$ 8.000.000');
    vi.restoreAllMocks();
  });
});
