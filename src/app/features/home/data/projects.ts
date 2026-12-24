import type { Lang } from '@core/i18n/i18n';

export type ProjectMedia =
  { kind: 'video'; name: string; alt: string } | { kind: 'bank-mock'; alt: string };

export interface Project {
  id: string;
  kicker: string;
  title: string;
  challenge: string;
  work: string;
  result: string;
  stack: readonly string[];
  link?: { label: string; url: string };
  linkNote?: string;
  media: ProjectMedia;
}

const HOTEL_URL = 'https://casaisabelitahotel.com';
const NEYMAR_URL = 'https://comercializadora-neymar.com';

export const PROJECTS: Record<Lang, readonly Project[]> = {
  es: [
    {
      id: 'turistic',
      kicker: 'Cámara de Comercio de Magangué · 2026',
      title: 'Páginas web para 10 hoteles de Mompox',
      challenge:
        'Que 10 hoteles pudieran mostrarse y recibir reservas por internet, cada uno con su propio estilo.',
      work: 'Creé una base común y la adapté a cada hotel: fotos, habitaciones, reservas y pagos en línea, y versión en inglés. Luego capacité a cada equipo para que maneje su página.',
      result:
        '10 hoteles con su página publicada, 32 videos de ayuda y capacitación presencial en cada uno.',
      stack: ['WordPress', 'PHP', 'JavaScript', 'Bash'],
      link: { label: 'Ver una página publicada', url: HOTEL_URL },
      media: {
        kind: 'video',
        name: 'hotel',
        alt: 'Página web de Casa Isabelita, uno de los hoteles',
      },
    },
    {
      id: 'neymar',
      kicker: 'Comercializadora Neymar · 2025 – hoy',
      title: 'Ventas, pedidos e inventario para una distribuidora de pescado',
      challenge:
        'Dejar los cuadernos y los pedidos sueltos por WhatsApp y tener la información ordenada en un solo lugar.',
      work: 'Hice su página web, una app de pedidos que funciona incluso sin internet y un sistema de caja para registrar ventas e inventario.',
      result:
        'Aparece en la primera página de Google y maneja su operación diaria con mucho menos trabajo manual.',
      stack: ['Angular 21', 'Spring Boot', 'PostgreSQL', 'Ionic', 'Docker'],
      link: { label: 'Ver comercializadora-neymar.com', url: NEYMAR_URL },
      media: { kind: 'video', name: 'neymar', alt: 'Página web de Comercializadora Neymar' },
    },
    {
      id: 'banking',
      kicker: 'Efficode S.A.S · 2022 – 2025 · remoto',
      title: 'Secciones de préstamos en la banca en línea de una entidad financiera',
      challenge:
        'Mejorar las pantallas donde los clientes piden préstamos y pagan en cuotas, sin interrumpir el servicio.',
      work: 'Estuve a cargo de esas secciones casi 3 años: nuevas funciones, corrección de errores, actualización a una versión más moderna y trabajo en equipo con los desarrolladores del sistema central.',
      result: 'Entregas constantes y 32 % menos errores para los usuarios.',
      stack: ['Angular', 'single-spa', 'RxJS', 'Keycloak'],
      linkNote: 'Detalles reservados por confidencialidad',
      media: { kind: 'bank-mock', alt: 'Pantalla ilustrativa de un simulador de préstamos' },
    },
  ],
  en: [
    {
      id: 'turistic',
      kicker: 'Magangué Chamber of Commerce · 2026',
      title: 'Websites for 10 hotels in Mompox',
      challenge:
        'Help 10 hotels show themselves and take bookings online, each one with its own style.',
      work: 'I built a shared base and adapted it to each hotel: photos, rooms, online bookings and payments, and an English version. Then I trained each team to run its own site.',
      result: '10 hotels with their site live, 32 help videos and in-person training at each one.',
      stack: ['WordPress', 'PHP', 'JavaScript', 'Bash'],
      link: { label: 'See a live site', url: HOTEL_URL },
      media: { kind: 'video', name: 'hotel', alt: 'Casa Isabelita website, one of the hotels' },
    },
    {
      id: 'neymar',
      kicker: 'Comercializadora Neymar · 2025 – today',
      title: 'Sales, orders and inventory for a fish distributor',
      challenge:
        'Leave paper notebooks and scattered WhatsApp orders behind and keep everything in one place.',
      work: 'I built its website, an ordering app that works even offline and a point-of-sale system to record sales and inventory.',
      result:
        'It ranks on the first page of Google and runs its daily operation with far less manual work.',
      stack: ['Angular 21', 'Spring Boot', 'PostgreSQL', 'Ionic', 'Docker'],
      link: { label: 'Visit comercializadora-neymar.com', url: NEYMAR_URL },
      media: { kind: 'video', name: 'neymar', alt: 'Comercializadora Neymar website' },
    },
    {
      id: 'banking',
      kicker: 'Efficode S.A.S · 2022 – 2025 · remote',
      title: "Loan sections of a financial institution's online banking",
      challenge:
        'Improve the screens where customers apply for loans and pay in installments, without interrupting the service.',
      work: 'I owned those sections for almost 3 years: new features, bug fixes, an upgrade to a more modern version and teamwork with the core system developers.',
      result: 'Steady releases and 32% fewer errors for users.',
      stack: ['Angular', 'single-spa', 'RxJS', 'Keycloak'],
      linkNote: 'Details kept confidential',
      media: { kind: 'bank-mock', alt: 'Illustrative loan simulator screen' },
    },
  ],
};
