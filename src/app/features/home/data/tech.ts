import {
  siAngular,
  siDocker,
  siFirebase,
  siGit,
  siGithubactions,
  siGitlab,
  siIonic,
  siJavascript,
  siMysql,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siReactivex,
  siSpringboot,
  siTailwindcss,
  siTypescript,
  siWordpress,
} from 'simple-icons';

import type { Lang } from '@core/i18n/i18n';
import type { BrandIcon } from '@shared/ui/icon/icons';

export interface TechItem {
  name: string;
  icon: BrandIcon;
}

/** Moving strip at the end of the hero. */
export const TECH_STRIP: readonly TechItem[] = [
  { name: 'Angular', icon: siAngular },
  { name: 'TypeScript', icon: siTypescript },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'RxJS', icon: siReactivex },
  { name: 'Ionic', icon: siIonic },
  { name: 'Tailwind', icon: siTailwindcss },
  { name: 'Java', icon: siOpenjdk },
  { name: 'Spring Boot', icon: siSpringboot },
  { name: 'PHP', icon: siPhp },
  { name: 'Node.js', icon: siNodedotjs },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'MySQL', icon: siMysql },
  { name: 'Firebase', icon: siFirebase },
  { name: 'Docker', icon: siDocker },
  { name: 'GitHub Actions', icon: siGithubactions },
  { name: 'GitLab', icon: siGitlab },
  { name: 'WordPress', icon: siWordpress },
  { name: 'Git', icon: siGit },
];

export interface TechGroup {
  title: string;
  items: readonly string[];
}

const FRONTEND = [
  'Angular 8 → 22',
  'TypeScript',
  'RxJS · Signals',
  'single-spa',
  'Ionic',
  'Tailwind',
];
const BACKEND = ['Java 21', 'Spring Boot', 'PHP', 'Node.js', 'PostgreSQL', 'MySQL'];
const DELIVERY = [
  'Docker',
  'GitHub Actions',
  'GitLab CI',
  'JUnit · Vitest',
  'Keycloak',
  'WordPress',
];

/** "Tecnologías que uso" section. */
export const TECH_GROUPS: Record<Lang, readonly TechGroup[]> = {
  es: [
    { title: 'Frontend', items: FRONTEND },
    { title: 'Backend', items: BACKEND },
    { title: 'Entrega y calidad', items: DELIVERY },
  ],
  en: [
    { title: 'Frontend', items: FRONTEND },
    { title: 'Backend', items: BACKEND },
    { title: 'Delivery and quality', items: DELIVERY },
  ],
};
