import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BrowserWindow } from './browser-window';

@Component({
  imports: [BrowserWindow],
  template: `<app-browser-window><p>Captura</p></app-browser-window>`,
})
class HostComponent {}

describe('BrowserWindow', () => {
  it('projects content under three decorative dots', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelectorAll('.browser-dot')).toHaveLength(3);
    expect(element.querySelector('.browser-content')?.textContent).toContain('Captura');
  });
});
