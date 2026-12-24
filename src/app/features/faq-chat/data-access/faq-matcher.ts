import type { FaqEntry } from '../data/faq';

/** Lowercase, strip accents and punctuation: "¿Cuánto cuesta?" → "cuanto cuesta". */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9ñ ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const GREETING_WORDS = new Set(
  'hola buenas buenos buen dia dias tardes noches saludos hello hi hey good morning afternoon evening'.split(
    ' ',
  ),
);

/** True when the message is only a greeting ("hola", "buenas tardes", "good morning"). */
export function isGreeting(question: string): boolean {
  const words = normalize(question).split(' ');
  return words[0] !== '' && words.every((word) => GREETING_WORDS.has(word));
}

/**
 * Scores every entry by keyword hits (long keywords weigh more, short ones must match a
 * whole word) and returns the best one, or `null` when nothing matches.
 */
export function findAnswer(question: string, entries: readonly FaqEntry[]): FaqEntry | null {
  const text = ` ${normalize(question)} `;
  let best: FaqEntry | null = null;
  let bestScore = 0;
  for (const entry of entries) {
    let score = normalize(entry.question) === text.trim() ? 10 : 0;
    for (const keyword of entry.keywords) {
      const k = normalize(keyword);
      const hit = k.length <= 3 ? text.includes(` ${k} `) : text.includes(k);
      if (hit) score += k.length > 4 ? 2 : 1;
    }
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return best;
}
