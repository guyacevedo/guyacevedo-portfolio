import { FAQ } from '../data/faq';
import { findAnswer, isGreeting, normalize } from './faq-matcher';

describe('normalize', () => {
  it('removes accents, punctuation and extra spaces', () => {
    expect(normalize('  ¿Cuánto   CUESTA una página?  ')).toBe('cuanto cuesta una pagina');
  });
});

describe('findAnswer', () => {
  it.each([
    ['cuanto cobras por una tienda?', '¿Cuánto cuesta una página web?'],
    ['¿Trabajas remoto?', '¿Trabajas de forma remota?'],
    ['que tecnologias manejas', '¿Qué tecnologías manejas?'],
    ['¿Usas IA?', '¿Usas inteligencia artificial?'],
    ['Tengo una pregunta de experiencia', '¿Qué experiencia tienes?'],
    ['¿Cuántos años tienes de experiencia?', '¿Qué experiencia tienes?'],
    ['¿Dónde trabajas ahora?', '¿Qué experiencia tienes?'],
    ['Muéstrame tus proyectos', '¿Qué proyectos has hecho?'],
    ['¿Cuánto vale una página?', '¿Cuánto cuesta una página web?'],
    ['¿Tienes disponibilidad inmediata?', '¿Estás disponible para trabajar?'],
    ['¿Cuándo puedes empezar?', '¿Estás disponible para trabajar?'],
    ['¿Cuánto demora un proyecto?', '¿Cuánto tiempo tarda un proyecto?'],
    ['¿Me puedes hacer una app?', '¿Qué servicios ofreces?'],
    ['¿Tienes WhatsApp?', '¿Cómo te contacto?'],
  ])('matches "%s"', (question, expected) => {
    expect(findAnswer(question, FAQ.es)?.question).toBe(expected);
  });

  it('prefers an exact question match', () => {
    expect(findAnswer('¿Dónde estás ubicado?', FAQ.es)?.question).toBe('¿Dónde estás ubicado?');
  });

  it('returns null when nothing matches', () => {
    expect(findAnswer('¿tienes mascotas?', FAQ.es)).toBeNull();
  });

  it('works in English', () => {
    expect(findAnswer('how much do you charge?', FAQ.en)?.question).toBe(
      'How much does a website cost?',
    );
    expect(findAnswer('do you have pets?', FAQ.en)).toBeNull();
    expect(findAnswer('when can you start?', FAQ.en)?.question).toBe('Are you available to work?');
    expect(findAnswer('show me your projects', FAQ.en)?.question).toBe(
      'What projects have you built?',
    );
  });
});

describe('isGreeting', () => {
  it.each(['hola', '¡Buenas tardes!', 'Good morning'])('accepts "%s"', (text) => {
    expect(isGreeting(text)).toBe(true);
  });
  it.each(['', 'hola, ¿cuánto cuesta?'])('rejects "%s"', (text) => {
    expect(isGreeting(text)).toBe(false);
  });
});
