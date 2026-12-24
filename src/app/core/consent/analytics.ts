import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject } from '@angular/core';

import { environment } from '@env/environment';

import { ConsentStore } from './consent.store';

/**
 * Loads Google Analytics (via Firebase) only after the visitor accepts analytics cookies
 * and only when a measurement ID is configured. Rejecting later turns collection off.
 */
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly consent = inject(ConsentStore);
  private loaded = false;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    effect(() => {
      const allowed = this.consent.analyticsAllowed();
      if (allowed && !this.loaded) void this.load();
      else if (this.loaded) void this.setCollection(allowed);
    });
  }

  private configured(): boolean {
    const { apiKey, appId, measurementId } = environment.firebase;
    return environment.production && !!apiKey && !!appId && !!measurementId;
  }

  private async load(): Promise<void> {
    if (!this.configured()) return;
    const [{ initializeApp, getApps }, { getAnalytics, isSupported }] = await Promise.all([
      import('firebase/app'),
      import('firebase/analytics'),
    ]);
    if (!(await isSupported())) return;
    const app = getApps()[0] ?? initializeApp(environment.firebase);
    getAnalytics(app);
    this.loaded = true;
  }

  private async setCollection(enabled: boolean): Promise<void> {
    const [{ getApps }, { getAnalytics, setAnalyticsCollectionEnabled }] = await Promise.all([
      import('firebase/app'),
      import('firebase/analytics'),
    ]);
    const app = getApps()[0];
    if (app) setAnalyticsCollectionEnabled(getAnalytics(app), enabled);
  }
}
