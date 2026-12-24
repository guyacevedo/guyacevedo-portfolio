import type { Lang } from '@core/i18n/i18n';

export interface Job {
  year: string;
  milestone: string;
  period: string;
  role: string;
  company: string;
  summary: string;
}

/** Oldest first: the timeline fills left to right. */
export const EXPERIENCE: Record<Lang, readonly Job[]> = {
  es: [
    {
      year: '2020',
      milestone: 'Primeros proyectos',
      period: 'Jun 2020 – Nov 2021',
      role: 'Desarrollador Full Stack y Soporte Técnico',
      company: 'Trabajo independiente',
      summary: 'Sistemas a la medida y soporte técnico para pequeños negocios.',
    },
    {
      year: '2022',
      milestone: 'Banca en línea',
      period: 'Ene 2022 – Sep 2025',
      role: 'Desarrollador Frontend Angular (semi senior)',
      company: 'Efficode S.A.S · remoto',
      summary:
        'Secciones de préstamos de una banca en línea, trabajando en equipo de forma remota.',
    },
    {
      year: '2025',
      milestone: 'C. Neymar',
      period: 'Dic 2025 – hoy',
      role: 'Desarrollador Full Stack y Responsable de TI',
      company: 'Comercializadora Neymar',
      summary: 'Llevé el negocio a lo digital: página web, app de pedidos y sistema de ventas.',
    },
    {
      year: '2026',
      milestone: 'Cámara de Comercio',
      period: 'Oct – Dic 2026',
      role: 'Profesional de Desarrollo, Administración y Soporte Web',
      company: 'Cámara de Comercio de Magangué · Proyecto TURISTIC',
      summary:
        'Páginas web para 10 hoteles de Mompox, su publicación y la capacitación de cada equipo.',
    },
  ],
  en: [
    {
      year: '2020',
      milestone: 'First projects',
      period: 'Jun 2020 – Nov 2021',
      role: 'Full Stack Developer and Tech Support',
      company: 'Freelance',
      summary: 'Custom systems and technical support for small businesses.',
    },
    {
      year: '2022',
      milestone: 'Online banking',
      period: 'Jan 2022 – Sep 2025',
      role: 'Angular Frontend Developer (mid-level)',
      company: 'Efficode S.A.S · remote',
      summary: 'Loan sections of an online banking platform, working remotely as part of a team.',
    },
    {
      year: '2025',
      milestone: 'C. Neymar',
      period: 'Dec 2025 – today',
      role: 'Full Stack Developer and IT Lead',
      company: 'Comercializadora Neymar',
      summary: 'Took the business digital: website, ordering app and sales system.',
    },
    {
      year: '2026',
      milestone: 'Chamber of Commerce',
      period: 'Oct – Dec 2026',
      role: 'Web Development, Administration and Support Professional',
      company: 'Magangué Chamber of Commerce · TURISTIC project',
      summary: 'Websites for 10 hotels in Mompox, their launch and training for each team.',
    },
  ],
};
