import type { Lang } from '@core/i18n/i18n';

/** Chat FAQ entries. `keywords` are matched accent-insensitively against the visitor question. */
export interface FaqEntry {
  question: string;
  keywords: readonly string[];
  answer: string;
  /** Offer the WhatsApp button after the answer. */
  offerWhatsapp?: boolean;
}

const FAQ_ES: readonly FaqEntry[] = [
  {
    question: '¿Quién eres?',
    keywords: ['quien', 'eres', 'presentate', 'sobre ti', 'guy'],
    answer:
      'Soy Guy Acevedo, Ingeniero de Sistemas egresado de CECAR, con matrícula profesional COPNIA vigente. Tengo más de 4 años creando páginas web, apps y sistemas a la medida. Vivo en Magangué, Bolívar.',
  },
  {
    question: '¿Qué servicios ofreces?',
    keywords: [
      'servicio',
      'ofreces',
      'haces',
      'que hace',
      'puedes hacer',
      'app',
      'apps',
      'ayudar',
      'trabajo hace',
    ],
    answer:
      'Hago páginas web para negocios, apps que funcionan en el celular (incluso sin internet), sistemas para ventas, inventario y pedidos, y les doy soporte y mantenimiento. También trabajo como desarrollador dentro de empresas.',
  },
  {
    question: '¿Estás disponible para trabajar?',
    keywords: [
      'disponib',
      'empezar',
      'comenzar',
      'vacante',
      'empleo',
      'contratar',
      'contratacion',
      'buscando',
      'oferta',
      'trasladar',
      'mudar',
      'presencial',
      'hibrido',
    ],
    answer:
      'Sí. Estoy disponible para trabajo remoto, híbrido o presencial, y puedo trasladarme a cualquier ciudad de Colombia.',
  },
  {
    question: '¿Qué tecnologías manejas?',
    keywords: [
      'tecnologia',
      'lenguaje',
      'stack',
      'angular',
      'java',
      'spring',
      'php',
      'wordpress',
      'framework',
      'base de datos',
      'herramientas',
    ],
    answer:
      'En la parte visual trabajo con Angular (desde la versión 8 hasta la 22) y TypeScript. En el servidor, con Java y Spring Boot, PHP y Node.js. Para bases de datos uso PostgreSQL y MySQL. Para publicar, Docker y despliegues automáticos. También hago sitios en WordPress.',
  },
  {
    question: '¿Cuánto cuesta una página web?',
    keywords: [
      'cuesta',
      'cuanto vale',
      'precio',
      'valor',
      'cotiza',
      'cotizacion',
      'tarifa',
      'cobras',
      'presupuesto',
      'plata',
    ],
    answer:
      'Depende de lo que necesites: no cuesta lo mismo una página informativa que una tienda o un sistema de inventario. Cuéntame tu idea por WhatsApp y te envío una cotización sin compromiso.',
    offerWhatsapp: true,
  },
  {
    question: '¿Cuánto tiempo tarda un proyecto?',
    keywords: ['tiempo', 'tarda', 'demora', 'cuando', 'plazo', 'rapido', 'entrega'],
    answer:
      'Depende del alcance. Una página sencilla puede estar lista en pocas semanas. Como referencia, los sitios de 10 hoteles de Mompox se construyeron y publicaron en unas semanas. Al conocer tu proyecto te doy una fecha concreta.',
    offerWhatsapp: true,
  },
  {
    question: '¿Puedo administrar mi página yo mismo?',
    keywords: ['administrar', 'editar', 'cambiar', 'actualizar', 'yo mismo', 'panel', 'manejar'],
    answer:
      'Sí. Te entrego la página con un panel fácil de usar y te capacito para que cambies textos, fotos y precios sin depender de nadie. En el proyecto de los hoteles, por ejemplo, grabé 32 videos de ayuda y capacité a cada equipo.',
  },
  {
    question: '¿Ofreces soporte después de entregar?',
    keywords: [
      'soporte',
      'despues',
      'mantenimiento',
      'garantia',
      'falla',
      'error',
      'ayuda despues',
    ],
    answer:
      'Sí. Acompaño la publicación y doy soporte después de la entrega. El tipo y la duración del soporte los acordamos según tu proyecto.',
  },
  {
    question: '¿Puedes integrar pagos o reservas en línea?',
    keywords: [
      'pago',
      'pagos',
      'reserva',
      'reservas',
      'tienda',
      'vender',
      'wompi',
      'pasarela',
      'ecommerce',
      'carrito',
    ],
    answer:
      'Sí. En los sitios de los hoteles integré reservas en línea y pagos con Wompi. También puedo conectar catálogos y pedidos por WhatsApp.',
  },
  {
    question: '¿Trabajas de forma remota?',
    keywords: ['remoto', 'distancia', 'otra ciudad', 'virtual', 'fuera'],
    answer:
      'Sí. Trabajé casi 3 años de forma remota para Efficode, en la banca en línea de una entidad financiera. Atiendo clientes de cualquier ciudad.',
  },
  {
    question: '¿Qué nivel de inglés tienes?',
    keywords: ['ingles', 'english', 'idioma'],
    answer: 'Tengo inglés B1 certificado. Leo y escribo documentación técnica sin problema.',
  },
  {
    question: '¿Usas inteligencia artificial?',
    keywords: ['ia', 'inteligencia artificial', 'chatgpt', 'claude', 'ai'],
    answer:
      'Sí, como apoyo para escribir código, pruebas y documentación. Me ayuda a avanzar más rápido sin descuidar la calidad. Este chat es un ejemplo de lo que se puede hacer.',
  },
  {
    question: '¿Qué estudios tienes?',
    keywords: [
      'estudio',
      'titulo',
      'universidad',
      'formacion',
      'copnia',
      'matricula',
      'certificacion',
      'diplomado',
    ],
    answer:
      'Soy Ingeniero de Sistemas de CECAR (2021), con matrícula profesional COPNIA vigente. También tengo un diplomado en Gestión de TI de 112 horas y cursos de la ruta de Angular en Platzi.',
  },
  {
    question: '¿Dónde estás ubicado?',
    keywords: ['donde', 'ubicado', 'ciudad', 'vives', 'magangue', 'bolivar', 'colombia'],
    answer: 'Estoy en Magangué, Bolívar, Colombia. Trabajo con clientes de todo el país.',
  },
  {
    question: '¿Qué experiencia tienes?',
    keywords: ['experiencia', 'trayectoria', 'has trabajado', 'donde trabajas', 'trabajas ahora'],
    answer:
      'Tengo más de 4 años de experiencia. Entre 2022 y 2025 trabajé en Efficode, en la banca en línea de una entidad financiera. Desde diciembre de 2025 llevo la parte digital de Comercializadora Neymar, y a finales de 2026 hice las páginas web de 10 hoteles de Mompox para la Cámara de Comercio de Magangué.',
  },
  {
    question: '¿Qué proyectos has hecho?',
    keywords: ['proyecto', 'has hecho', 'portafolio', 'ejemplos'],
    answer:
      'Los más recientes son las páginas web de 10 hoteles de Mompox; la página, la app de pedidos y el sistema de ventas de Comercializadora Neymar, y las secciones de préstamos de una banca en línea. Los encuentras en la sección Proyectos.',
  },
  {
    question: '¿Cómo te contacto?',
    keywords: [
      'contacto',
      'contactar',
      'correo',
      'email',
      'whatsapp',
      'numero',
      'telefono',
      'hablar',
      'llamar',
      'hoja de vida',
      'cv',
    ],
    answer:
      'La forma más rápida es WhatsApp. También puedes escribirme por correo desde la sección Contacto o descargar mi hoja de vida desde el botón "Descargar CV".',
    offerWhatsapp: true,
  },
];

const FAQ_EN: readonly FaqEntry[] = [
  {
    question: 'Who are you?',
    keywords: ['who', 'yourself', 'about you', 'guy', 'introduce'],
    answer:
      "I'm Guy Acevedo, a Systems Engineer from CECAR with an active COPNIA professional license. I've spent 4+ years building websites, apps and custom systems. I live in Magangué, Bolívar, Colombia.",
  },
  {
    question: 'What services do you offer?',
    keywords: ['service', 'offer', 'do you do', 'can you make', 'app', 'apps', 'help', 'build'],
    answer:
      'I build websites for businesses, apps that work on phones (even offline), systems for sales, inventory and orders, and I provide support and maintenance. I also work as a developer inside companies.',
  },
  {
    question: 'Are you available to work?',
    keywords: [
      'available',
      'availability',
      'can you start',
      'hire',
      'hiring',
      'job',
      'jobs',
      'opening',
      'position',
      'relocate',
      'on-site',
      'hybrid',
    ],
    answer:
      "Yes. I'm available for remote, hybrid or on-site work, and I can relocate to any city in Colombia.",
  },
  {
    question: 'What technologies do you use?',
    keywords: [
      'technolog',
      'stack',
      'language',
      'angular',
      'java',
      'spring',
      'php',
      'wordpress',
      'framework',
      'database',
      'tools',
    ],
    answer:
      'On the frontend I work with Angular (from version 8 to 22) and TypeScript. On the backend, Java with Spring Boot, PHP and Node.js. For databases, PostgreSQL and MySQL. To ship, Docker and automated deployments. I also build WordPress sites.',
  },
  {
    question: 'How much does a website cost?',
    keywords: ['cost', 'price', 'pricing', 'quote', 'rate', 'charge', 'budget', 'how much'],
    answer:
      "It depends on what you need: an informational site doesn't cost the same as an online store or an inventory system. Tell me about your idea on WhatsApp and I'll send you a no-obligation quote.",
    offerWhatsapp: true,
  },
  {
    question: 'How long does a project take?',
    keywords: ['how long', 'time', 'take', 'deadline', 'when', 'fast', 'delivery'],
    answer:
      'It depends on the scope. A simple site can be ready in a few weeks. For reference, the websites for 10 hotels in Mompox were built and launched in a few weeks. Once I know your project I give you a concrete date.',
    offerWhatsapp: true,
  },
  {
    question: 'Can I manage my website myself?',
    keywords: ['manage', 'edit', 'update', 'change', 'myself', 'admin', 'panel'],
    answer:
      'Yes. I hand over the site with an easy admin panel and train you to change texts, photos and prices without depending on anyone. In the hotels project, for example, I recorded 32 help videos and trained each team.',
  },
  {
    question: 'Do you offer support after delivery?',
    keywords: ['support', 'after', 'maintenance', 'warranty', 'bug', 'bugs', 'issue'],
    answer:
      'Yes. I accompany the launch and provide support after delivery. We agree on the type and length of support for each project.',
  },
  {
    question: 'Can you add online payments or bookings?',
    keywords: [
      'payment',
      'pay',
      'booking',
      'reservation',
      'store',
      'shop',
      'ecommerce',
      'checkout',
      'wompi',
    ],
    answer:
      'Yes. On the hotel websites I integrated online bookings and payments with Wompi. I can also connect catalogs and orders via WhatsApp.',
  },
  {
    question: 'Do you work remotely?',
    keywords: ['remote', 'remotely', 'distance', 'another city', 'abroad'],
    answer:
      'Yes. I worked remotely for almost 3 years at Efficode, on the online banking platform of a financial institution. I work with clients in any city.',
  },
  {
    question: "What's your English level?",
    keywords: ['english', 'language level', 'speak'],
    answer:
      'I hold a B1 English certificate. I read and write technical documentation without trouble.',
  },
  {
    question: 'Do you use artificial intelligence?',
    keywords: ['ai', 'artificial intelligence', 'chatgpt', 'claude'],
    answer:
      'Yes, as a helper for writing code, tests and documentation. It helps me move faster without cutting corners on quality. This chat is an example of what can be done.',
  },
  {
    question: 'What is your education?',
    keywords: [
      'education',
      'degree',
      'university',
      'study',
      'studies',
      'copnia',
      'license',
      'certification',
      'diploma',
    ],
    answer:
      "I'm a Systems Engineer from CECAR (2021) with an active COPNIA professional license. I also hold a 112-hour IT Management diploma and Platzi's Angular learning path courses.",
  },
  {
    question: 'Where are you based?',
    keywords: ['where', 'based', 'located', 'city', 'live', 'colombia', 'magangue'],
    answer: "I'm in Magangué, Bolívar, Colombia, and I work with clients all over the country.",
  },
  {
    question: 'What experience do you have?',
    keywords: [
      'experience',
      'background',
      'have you worked',
      'do you work now',
      'where do you work',
    ],
    answer:
      'I have 4+ years of experience. From 2022 to 2025 I worked at Efficode, on the online banking platform of a financial institution. Since December 2025 I have led the digital side of Comercializadora Neymar, and in late 2026 I built the websites of 10 hotels in Mompox for the Magangué Chamber of Commerce.',
  },
  {
    question: 'What projects have you built?',
    keywords: ['project', 'have you built', 'have you done', 'portfolio', 'examples'],
    answer:
      'The most recent ones are the websites of 10 hotels in Mompox; the website, ordering app and sales system of Comercializadora Neymar; and the loan sections of an online banking platform. You can see them in the Projects section.',
  },
  {
    question: 'How can I contact you?',
    keywords: ['contact', 'reach', 'email', 'whatsapp', 'phone', 'call', 'talk', 'resume', 'cv'],
    answer:
      'The fastest way is WhatsApp. You can also email me from the Contact section or download my résumé with the "Download CV" button.',
    offerWhatsapp: true,
  },
];

export const FAQ: Record<Lang, readonly FaqEntry[]> = { es: FAQ_ES, en: FAQ_EN };
