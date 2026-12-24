export interface Environment {
  production: boolean;
  /** Canonical address of this environment, without a trailing slash. */
  siteUrl: string;
  /** False keeps the site out of search engines (robots noindex on every page). */
  indexable: boolean;
  /** Public Firebase web config (not a secret). Fill from Firebase console > Project settings. */
  firebase: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    appId: string;
    measurementId: string;
  };
}
