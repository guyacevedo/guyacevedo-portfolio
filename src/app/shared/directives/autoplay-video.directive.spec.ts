import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { intersect } from '../../../testing/intersection-observer';
import { AutoplayVideoDirective } from './autoplay-video.directive';

@Component({
  imports: [AutoplayVideoDirective],
  template: `<video appAutoplay preload="none"></video>`,
})
class HostComponent {}

describe('AutoplayVideoDirective', () => {
  it('makes the video muted, looping and inline', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    expect(video.muted).toBe(true);
    expect(video.hasAttribute('loop')).toBe(true);
    expect(video.hasAttribute('playsinline')).toBe(true);
  });
});

describe('AutoplayVideoDirective playback', () => {
  beforeEach(() => localStorage.clear());

  it('plays while on screen and pauses when it leaves', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');

    intersect(video);
    await fixture.whenStable();
    expect(play).toHaveBeenCalled();

    intersect(video, false);
    await fixture.whenStable();
    expect(pause).toHaveBeenCalled();
    vi.restoreAllMocks();
  });
});
