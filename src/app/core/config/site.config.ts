/** Public contact data and links. Single source of truth for the whole site. */
export const SITE = {
  name: 'Guy Acevedo',
  role: 'Ingeniero de Sistemas',
  /** Public contact email shown on the site. */
  email: 'guy.acevedoa@gmail.com',
  location: 'Colombia',
  /** WhatsApp number in international format, digits only. Never rendered as text. */
  whatsappNumber: '573003571923',
  linkedinUrl: 'https://www.linkedin.com/in/guyacevedo/',
  githubUrl: 'https://github.com/guyacevedo',
  /** One résumé per site language. */
  cvPath: { es: '/cv/guy-acevedo-cv.pdf', en: '/cv/guy-acevedo-cv-en.pdf' },
  availability: 'Disponible · remoto, híbrido o presencial',
} as const;

/** Builds a wa.me link with an optional prefilled message. */
export function whatsappUrl(
  message = 'Hola Guy, vi tu portafolio y me gustaría hablar contigo.',
): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
