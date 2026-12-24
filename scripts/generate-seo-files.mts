// Generates robots.txt, llms.txt, llms-full.txt and sitemap.xml from the site data,
// so AI answer engines (AEO) and search engines always read the same content as the page.
//   pnpm gen:seo                             → public/ with the production address (every build)
//   node scripts/generate-seo-files.mts staging → staging build folder with the staging address
import { writeFileSync } from 'node:fs';

import { SITE } from '../src/app/core/config/site.config.ts';
import { UI } from '../src/app/core/i18n/ui.ts';
import { FAQ } from '../src/app/features/faq-chat/data/faq.ts';
import { EDUCATION } from '../src/app/features/home/data/education.ts';
import { EXPERIENCE } from '../src/app/features/home/data/experience.ts';
import { PROJECTS } from '../src/app/features/home/data/projects.ts';
import { TECH_GROUPS } from '../src/app/features/home/data/tech.ts';
import { LEGAL_DOCUMENTS, LEGAL_SLUGS } from '../src/app/features/legal/legal-documents.ts';
import { environment as production } from '../src/environments/environment.ts';
import { environment as stagingEnv } from '../src/environments/environment.staging.ts';
import { OUT, staging } from './target.mjs';

const SITE_URL = (staging ? stagingEnv : production).siteUrl;
const DIR = staging ? OUT : 'public';
type Lang = 'es' | 'en';
/** Same rule as pageUrl() in src/app/core/seo/seo.ts: `/` (es), `/en`, `/legal/x`, `/en/legal/x`. */
const url = (lang: Lang, path = '/') =>
  lang === 'en' ? `${SITE_URL}/en${path === '/' ? '' : path}` : `${SITE_URL}${path}`;

function fullProfile(lang: Lang): string {
  const t = UI[lang];
  const es = lang === 'es';
  const out: string[] = [];
  out.push(`## ${es ? 'Perfil' : 'Profile'}`, '', t.hero.intro, '', t.about.p1, '', t.about.p2, '');
  out.push(`- ${es ? 'Disponibilidad' : 'Availability'}: ${t.availability}`);
  out.push(`- ${es ? 'Ubicación' : 'Location'}: Magangué, Bolívar, Colombia`, '');

  out.push(`## ${es ? 'Proyectos' : 'Projects'}`, '');
  for (const p of PROJECTS[lang]) {
    out.push(`### ${p.title}`, '', `*${p.kicker}*`, '');
    out.push(`- ${t.projects.challenge}: ${p.challenge}`);
    out.push(`- ${t.projects.work}: ${p.work}`);
    out.push(`- ${t.projects.result}: ${p.result}`);
    out.push(`- Stack: ${p.stack.join(', ')}`);
    if (p.link) out.push(`- ${p.link.label}: ${p.link.url}`);
    out.push('');
  }

  out.push(`## ${t.experience.title}`, '');
  for (const job of [...EXPERIENCE[lang]].reverse()) {
    out.push(`- **${job.role}** · ${job.company} (${job.period}): ${job.summary}`);
  }
  out.push('', `## ${t.techStack.title}`, '');
  for (const group of TECH_GROUPS[lang]) out.push(`- ${group.title}: ${group.items.join(', ')}`);
  out.push('', `## ${t.education.title}`, '');
  for (const item of EDUCATION[lang]) out.push(`- ${item.title} · ${item.detail}`);

  out.push('', `## ${es ? 'Preguntas frecuentes' : 'Frequently asked questions'}`, '');
  for (const item of FAQ[lang]) out.push(`### ${item.question}`, '', item.answer, '');
  return out.join('\n');
}

function contact(lang: Lang): string {
  const es = lang === 'es';
  return [
    `## ${es ? 'Contacto' : 'Contact'}`,
    '',
    // The WhatsApp number is never published as text (also keeps it away from scrapers).
    `- WhatsApp: ${es ? 'botón «Escríbeme por WhatsApp» en' : '“Message me on WhatsApp” button at'} ${url(lang, '/')}`,
    `- LinkedIn: ${SITE.linkedinUrl}`,
    `- GitHub: ${SITE.githubUrl}`,
    `- ${es ? 'Hoja de vida (PDF)' : 'Résumé (PDF)'}: ${SITE_URL}${SITE.cvPath[lang]}`,
    ...(SITE.email ? [`- Email: ${SITE.email}`] : []),
  ].join('\n');
}

const header = (lang: Lang) =>
  [`# ${SITE.name} · ${UI[lang].role}`, '', `> ${UI[lang].description}`].join('\n');

// llms.txt: short index (https://llmstxt.org).
const llms = [
  header('es'),
  '',
  'Portafolio personal de Guy Nadith Acevedo Anaya, Ingeniero de Sistemas (CECAR, matrícula COPNIA) en Magangué, Bolívar, Colombia. Frontend con Angular (incluye micro-frontends con single-spa), backend con Java/Spring Boot y PHP, y sitios WordPress. Disponible para trabajo remoto, híbrido o presencial.',
  '',
  `English: ${UI.en.description} Based in Colombia, available for remote, hybrid or on-site work.`,
  '',
  '## Páginas',
  '',
  `- [Inicio (español)](${url('es', '/')}): proyectos, experiencia, tecnologías, formación y contacto`,
  `- [Home (English)](${url('en', '/')}): same content in English`,
  `- [Perfil completo en texto](${SITE_URL}/llms-full.txt): todo el contenido del sitio en Markdown, en español e inglés`,
  '',
  '## Legal',
  '',
  ...LEGAL_DOCUMENTS.es.map(
    (d) => `- [${d.title}](${url('es', `/legal/${d.slug}`)}): ${d.description}`,
  ),
  '',
  contact('es'),
  '',
].join('\n');

const llmsFull = [
  header('es'),
  '',
  fullProfile('es'),
  contact('es'),
  '',
  '---',
  '',
  header('en'),
  '',
  fullProfile('en'),
  contact('en'),
  '',
].join('\n');

// sitemap.xml with hreflang alternates for every page.
const paths = ['/', ...LEGAL_SLUGS.map((slug) => `/legal/${slug}`)];
const entry = (lang: Lang, path: string) => `  <url>
    <loc>${url(lang, path)}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${url('es', path)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url('en', path)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url('es', path)}"/>
  </url>`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${paths.flatMap((p) => [entry('es', p), entry('en', p)]).join('\n')}
</urlset>
`;

const robots = `# Search engines and AI assistants are welcome: everything here is public.
User-agent: *
Allow: /

# AI crawlers (answer engines). Listed explicitly so the intent is clear.
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Google-Extended
User-agent: Applebot-Extended
Allow: /

# Plain-text summary for AI assistants: ${SITE_URL}/llms.txt
Sitemap: ${SITE_URL}/sitemap.xml
`;
// Staging stays crawlable on purpose: crawlers must read the page to see its "noindex".
const stagingRobots = `# Staging site: every page is marked "noindex".
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

writeFileSync(`${DIR}/robots.txt`, staging ? stagingRobots : robots);
writeFileSync(`${DIR}/llms.txt`, llms);
writeFileSync(`${DIR}/llms-full.txt`, llmsFull);
writeFileSync(`${DIR}/sitemap.xml`, sitemap);
console.log(
  `Generated robots.txt, llms.txt, llms-full.txt and sitemap.xml in ${DIR} (${SITE_URL})`,
);
