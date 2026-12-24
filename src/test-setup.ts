import { installIntersectionObserver } from './testing/intersection-observer';

// Global test setup. jsdom lacks IntersectionObserver and matchMedia.
installIntersectionObserver();
globalThis.matchMedia ??= ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener: () => undefined,
  removeEventListener: () => undefined,
  addListener: () => undefined,
  removeListener: () => undefined,
  dispatchEvent: () => false,
})) as unknown as typeof matchMedia;

// Saved preferences (e.g. "reduce motion") must not leak between test files.
beforeEach(() => localStorage.clear());
