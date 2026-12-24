import { TestBed } from '@angular/core/testing';

import { PreferencesStore } from '@core/preferences/preferences.store';
import { EXPERIENCE } from '../../data/experience';
import { Experience } from './experience';

function placeTrack(element: HTMLElement, top: number): void {
  const track = element.querySelector<HTMLElement>('[aria-hidden="true"].relative');
  if (!track) throw new Error('track not found');
  track.getBoundingClientRect = () => ({ top, height: 20 }) as DOMRect;
}

describe('Experience', () => {
  beforeEach(() => localStorage.clear());

  it('lights up steps as the timeline scrolls into view', async () => {
    const fixture = TestBed.createComponent(Experience);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    placeTrack(element, window.innerHeight);
    window.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();
    expect(element.querySelectorAll('.timeline-step.is-on')).toHaveLength(1);

    placeTrack(element, -500);
    window.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();
    expect(element.querySelectorAll('.timeline-step.is-on')).toHaveLength(EXPERIENCE.es.length);
  });

  it('shows every step at once when motion is reduced', async () => {
    TestBed.inject(PreferencesStore).toggle('reduceMotion');
    const fixture = TestBed.createComponent(Experience);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    placeTrack(element, 100);
    window.dispatchEvent(new Event('resize'));
    await fixture.whenStable();
    expect(element.querySelectorAll('.timeline-step.is-on')).toHaveLength(EXPERIENCE.es.length);
  });
});
