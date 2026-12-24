import { TestBed } from '@angular/core/testing';

import { BrandIcon } from './brand-icon';
import { Icon } from './icon';
import { ArrowUpRight, LINKEDIN, MapPin } from './icons';

describe('Icon', () => {
  it('renders every node of a Lucide icon as SVG and hides it from assistive tech', async () => {
    const fixture = TestBed.createComponent(Icon);
    fixture.componentRef.setInput('icon', ArrowUpRight);
    fixture.componentRef.setInput('size', 18);
    await fixture.whenStable();
    const host: HTMLElement = fixture.nativeElement;
    expect(host.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelectorAll('path')).toHaveLength(ArrowUpRight.length);
    expect(host.querySelector('svg')?.getAttribute('width')).toBe('18');
  });

  it('supports circles', async () => {
    const fixture = TestBed.createComponent(Icon);
    fixture.componentRef.setInput('icon', MapPin);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('circle')).not.toBeNull();
  });
});

describe('BrandIcon', () => {
  it('renders the brand path', async () => {
    const fixture = TestBed.createComponent(BrandIcon);
    fixture.componentRef.setInput('icon', LINKEDIN);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('path')?.getAttribute('d')).toBe(LINKEDIN.path);
  });
});
