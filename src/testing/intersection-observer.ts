/**
 * Controllable IntersectionObserver for jsdom. Tests call `intersect(el)` to simulate
 * an element scrolling into (or out of) view.
 */
type Callback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => void;

// Shared on globalThis: the setup file and the specs may be bundled as separate module copies.
const registry = ((
  globalThis as { __ioInstances?: Set<FakeIntersectionObserver> }
).__ioInstances ??= new Set<FakeIntersectionObserver>());

class FakeIntersectionObserver {
  readonly targets = new Set<Element>();

  constructor(private readonly callback: Callback) {
    registry.add(this);
  }

  observe(target: Element): void {
    this.targets.add(target);
  }
  unobserve(target: Element): void {
    this.targets.delete(target);
  }
  disconnect(): void {
    this.targets.clear();
    registry.delete(this);
  }
  takeRecords(): [] {
    return [];
  }

  trigger(target: Element, isIntersecting: boolean): void {
    const entry = { target, isIntersecting, intersectionRatio: isIntersecting ? 1 : 0 };
    this.callback([entry as IntersectionObserverEntry], this as unknown as IntersectionObserver);
  }
}

export function installIntersectionObserver(): void {
  globalThis.IntersectionObserver =
    FakeIntersectionObserver as unknown as typeof IntersectionObserver;
}

/** Simulates `target` entering (default) or leaving the viewport. */
export function intersect(target: Element, isIntersecting = true): void {
  for (const observer of [...registry]) {
    if (observer.targets.has(target)) observer.trigger(target, isIntersecting);
  }
}
