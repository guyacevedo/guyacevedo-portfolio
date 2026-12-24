import { TestBed } from '@angular/core/testing';

import { environment } from '@env/environment';

import { Analytics } from './analytics';
import { ConsentStore } from './consent.store';

const firebase = vi.hoisted(() => ({
  initializeApp: vi.fn(() => ({ name: 'app' })),
  getApps: vi.fn((): object[] => []),
  getAnalytics: vi.fn(() => ({})),
  isSupported: vi.fn(async () => true),
  setAnalyticsCollectionEnabled: vi.fn(),
}));
vi.mock('firebase/app', () => ({
  initializeApp: firebase.initializeApp,
  getApps: firebase.getApps,
}));
vi.mock('firebase/analytics', () => ({
  getAnalytics: firebase.getAnalytics,
  isSupported: firebase.isSupported,
  setAnalyticsCollectionEnabled: firebase.setAnalyticsCollectionEnabled,
}));

const flush = () => new Promise((resolve) => setTimeout(resolve, 20));

describe('Analytics', () => {
  const original = { ...environment.firebase, production: environment.production };

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });
  afterEach(() => {
    Object.assign(environment.firebase, {
      apiKey: original.apiKey,
      appId: original.appId,
      measurementId: original.measurementId,
    });
    (environment as { production: boolean }).production = original.production;
  });

  function configure(): void {
    (environment as { production: boolean }).production = true;
    Object.assign(environment.firebase, { apiKey: 'k', appId: 'a', measurementId: 'G-TEST' });
  }

  it('does nothing until the visitor accepts', async () => {
    configure();
    TestBed.inject(Analytics);
    TestBed.tick();
    await flush();
    expect(firebase.initializeApp).not.toHaveBeenCalled();
  });

  it('does nothing without a Firebase configuration, even with consent', async () => {
    TestBed.inject(Analytics);
    TestBed.inject(ConsentStore).accept();
    TestBed.tick();
    await flush();
    expect(firebase.initializeApp).not.toHaveBeenCalled();
  });

  it('loads Analytics after consent and turns collection off when rejected later', async () => {
    configure();
    TestBed.inject(Analytics);
    const consent = TestBed.inject(ConsentStore);
    consent.accept();
    TestBed.tick();
    await flush();
    expect(firebase.initializeApp).toHaveBeenCalledOnce();
    expect(firebase.getAnalytics).toHaveBeenCalled();

    firebase.getApps.mockReturnValue([{ name: 'app' }]);
    consent.reject();
    TestBed.tick();
    await flush();
    expect(firebase.setAnalyticsCollectionEnabled).toHaveBeenCalledWith(expect.anything(), false);
  });

  it('skips unsupported browsers', async () => {
    configure();
    firebase.isSupported.mockResolvedValueOnce(false);
    TestBed.inject(Analytics);
    TestBed.inject(ConsentStore).accept();
    TestBed.tick();
    await flush();
    expect(firebase.getAnalytics).not.toHaveBeenCalled();
  });
});
