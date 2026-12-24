import { DOCUMENT } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { environment } from '@env/environment';

import { Seo, pageUrl } from './seo';
import { homeStructuredData } from './structured-data';

const base = environment.siteUrl;

describe('pageUrl', () => {
  it('builds language-aware absolute URLs', () => {
    expect(pageUrl('es', '/')).toBe(`${base}/`);
    expect(pageUrl('en', '/')).toBe(`${base}/en`);
    expect(pageUrl('en', '/legal/cookies')).toBe(`${base}/en/legal/cookies`);
  });
});

describe('Seo', () => {
  function head(): HTMLHeadElement {
    return TestBed.inject(DOCUMENT).head;
  }

  it('writes description, Open Graph, canonical and hreflang alternates', () => {
    TestBed.inject(Seo).update({
      lang: 'en',
      title: 'Cookies · Guy Acevedo',
      description: 'Cookie policy',
      path: '/legal/cookies',
    });
    const h = head();
    expect(h.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'Cookie policy',
    );
    expect(h.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      `${base}/en/legal/cookies`,
    );
    expect(h.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe('en_US');
    expect(h.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${base}/en/legal/cookies`,
    );
    expect(h.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(3);
  });

  it('lets search engines index only the environments marked as indexable', () => {
    const env = environment as { indexable: boolean };
    const original = env.indexable;
    const robots = () => head().querySelector('meta[name="robots"]')?.getAttribute('content');
    const page = { lang: 'es', title: 'a', description: 'b', path: '/' } as const;
    env.indexable = true;
    TestBed.inject(Seo).update(page);
    expect(robots()).toContain('index, follow');
    expect(robots()).not.toContain('noindex');
    env.indexable = false;
    TestBed.inject(Seo).update(page);
    expect(robots()).toContain('noindex');
    env.indexable = original;
  });

  it('marks not-found pages noindex and drops canonical links', () => {
    const seo = TestBed.inject(Seo);
    seo.update({ lang: 'es', title: 'a', description: 'b', path: '/' });
    seo.update({ lang: 'es', title: 'a', description: 'b', path: '/404', noindex: true });
    const h = head();
    expect(h.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain('noindex');
    expect(h.querySelector('link[data-seo]')).toBeNull();
  });

  it('writes JSON-LD only on the server', () => {
    TestBed.inject(Seo).setJsonLd({ a: 1 });
    expect(head().querySelector('script[data-seo="ld"]')).toBeNull();

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    TestBed.inject(Seo).setJsonLd({ text: '</script>' });
    const script = head().querySelector('script[data-seo="ld"]');
    expect(script?.textContent).toContain('\\u003c/script>');
    script?.remove();
  });
});

describe('homeStructuredData', () => {
  it('describes the person, site, profile page and FAQ', () => {
    const data = homeStructuredData('es', [{ question: '¿Quién eres?', answer: 'Guy.' }]) as {
      '@graph': { '@type': string }[];
    };
    expect(data['@graph'].map((n) => n['@type'])).toEqual([
      'Person',
      'WebSite',
      'ProfilePage',
      'FAQPage',
    ]);
  });

  it('omits the FAQ node when there are no questions', () => {
    const data = homeStructuredData('en', []) as { '@graph': unknown[] };
    expect(data['@graph']).toHaveLength(3);
  });
});
