import { DOCUMENT, isPlatformServer } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

import { environment } from '@env/environment';

import { SITE } from '../config/site.config';
import type { Lang } from '../i18n/i18n';

export interface PageSeo {
  lang: Lang;
  /** Full document title. */
  title: string;
  description: string;
  /** Path without the language prefix: `/` or `/legal/cookies`. */
  path: string;
  /** Not-found pages: keep out of search results and skip canonical/alternates. */
  noindex?: boolean;
}

const OG_LOCALE: Record<Lang, string> = { es: 'es_CO', en: 'en_US' };

/** Absolute URL of a page in a language: `/legal/x` → `https://…/en/legal/x`. */
export function pageUrl(lang: Lang, path: string): string {
  const base = environment.siteUrl.replace(/\/+$/, '');
  return lang === 'en' ? `${base}/en${path === '/' ? '' : path}` : `${base}${path}`;
}

/**
 * Meta description, canonical, hreflang alternates, Open Graph and Twitter tags.
 * Runs on every page (prerender and browser). JSON-LD is only written at prerender time,
 * which is what crawlers read, so it costs nothing in the browser bundle.
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));

  update(page: PageSeo): void {
    const url = pageUrl(page.lang, page.path);
    const image = `${pageUrl('es', '')}/og/og-${page.lang}.jpg`;
    const tags: Record<string, string> = {
      description: page.description,
      robots:
        page.noindex || !environment.indexable
          ? 'noindex, follow'
          : 'index, follow, max-image-preview:large',
      'twitter:card': 'summary_large_image',
      'twitter:title': page.title,
      'twitter:description': page.description,
      'twitter:image': image,
    };
    for (const [name, content] of Object.entries(tags)) this.meta.updateTag({ name, content });

    const og: Record<string, string> = {
      'og:type': 'website',
      'og:site_name': SITE.name,
      'og:title': page.title,
      'og:description': page.description,
      'og:url': url,
      'og:image': image,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': page.title,
      'og:locale': OG_LOCALE[page.lang],
      'og:locale:alternate': OG_LOCALE[page.lang === 'es' ? 'en' : 'es'],
    };
    for (const [property, content] of Object.entries(og))
      this.meta.updateTag({ property, content });

    this.setLinks(
      page.noindex
        ? []
        : [
            { rel: 'canonical', href: url },
            { rel: 'alternate', hreflang: 'es', href: pageUrl('es', page.path) },
            { rel: 'alternate', hreflang: 'en', href: pageUrl('en', page.path) },
            { rel: 'alternate', hreflang: 'x-default', href: pageUrl('es', page.path) },
          ],
    );
  }

  /** Structured data for search engines and AI answer engines (prerender only). */
  setJsonLd(data: object): void {
    if (!this.isServer) return;
    const head = this.document.head;
    head.querySelector('script[data-seo="ld"]')?.remove();
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo', 'ld');
    // Escape "<" so text can never close the script element.
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    head.appendChild(script);
  }

  private setLinks(links: Record<string, string>[]): void {
    const head = this.document.head;
    head.querySelectorAll('link[data-seo]').forEach((link) => link.remove());
    for (const attrs of links) {
      const link = this.document.createElement('link');
      for (const [key, value] of Object.entries(attrs)) link.setAttribute(key, value);
      link.setAttribute('data-seo', '');
      head.appendChild(link);
    }
  }
}
