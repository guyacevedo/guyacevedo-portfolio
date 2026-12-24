import { SITE } from '../config/site.config';
import type { Lang } from '../i18n/i18n';
import { UI } from '../i18n/ui';
import { pageUrl } from './seo';

export interface FaqItem {
  question: string;
  answer: string;
}

const SITE_URL = pageUrl('es', '');
const PERSON_ID = `${SITE_URL}/#person`;
const SITE_ID = `${SITE_URL}/#website`;

const KNOWS_ABOUT = [
  'Angular',
  'TypeScript',
  'Micro-frontends (single-spa)',
  'Java',
  'Spring Boot',
  'WordPress',
  'PHP',
  'Node.js',
  'PostgreSQL',
  'MySQL',
  'Docker',
  'CI/CD',
  'Keycloak',
  'Web accessibility',
];

/** schema.org graph for the home page: Person + WebSite + ProfilePage (+ FAQPage). */
export function homeStructuredData(lang: Lang, faq: readonly FaqItem[]): object {
  const t = UI[lang];
  const url = pageUrl(lang, '/');
  const graph: object[] = [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Guy Nadith Acevedo Anaya',
      alternateName: SITE.name,
      jobTitle: t.role,
      description: t.description,
      url: SITE_URL,
      image: `${SITE_URL}/images/guy-hero.webp`,
      sameAs: [SITE.linkedinUrl, SITE.githubUrl],
      knowsAbout: KNOWS_ABOUT,
      knowsLanguage: ['es', 'en'],
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'CECAR' },
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: lang === 'es' ? 'Matrícula profesional' : 'Professional license',
        recognizedBy: { '@type': 'Organization', name: 'COPNIA' },
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Magangué',
        addressRegion: 'Bolívar',
        addressCountry: 'CO',
      },
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: SITE_URL,
      name: `${SITE.name} · ${t.role}`,
      inLanguage: ['es', 'en'],
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${url}#profile`,
      url,
      name: `${SITE.name} · ${t.titles.home}`,
      inLanguage: lang,
      isPartOf: { '@id': SITE_ID },
      mainEntity: { '@id': PERSON_ID },
    },
  ];
  if (faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
