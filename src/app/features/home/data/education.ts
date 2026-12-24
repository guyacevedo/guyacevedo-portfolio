import type { Lang } from '@core/i18n/i18n';

export type EducationIcon = 'badge' | 'cap' | 'award' | 'languages';

export interface Credential {
  title: string;
  detail: string;
  icon: EducationIcon;
}

export const EDUCATION: Record<Lang, readonly Credential[]> = {
  es: [
    {
      title: 'Matrícula profesional COPNIA',
      detail: 'Ingeniero de Sistemas · vigente',
      icon: 'badge',
    },
    { title: 'Ingeniería de Sistemas', detail: 'CECAR · 2021', icon: 'cap' },
    { title: 'Diplomado en Gestión de TI', detail: '112 horas', icon: 'award' },
    { title: 'Inglés B1 certificado', detail: 'Lectura y escritura técnica', icon: 'languages' },
  ],
  en: [
    { title: 'COPNIA professional license', detail: 'Systems Engineer · active', icon: 'badge' },
    { title: 'Systems Engineering degree', detail: 'CECAR · 2021', icon: 'cap' },
    { title: 'IT Management diploma', detail: '112 hours', icon: 'award' },
    { title: 'English B1 certified', detail: 'Technical reading and writing', icon: 'languages' },
  ],
};
