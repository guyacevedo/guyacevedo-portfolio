import { Routes } from '@angular/router';

import { UI } from './core/i18n/ui';

const home = () => import('./features/home/home.page').then((m) => m.HomePage);
const legal = () => import('./features/legal/legal.page').then((m) => m.LegalPage);
const notFound = () => import('./features/not-found/not-found.page').then((m) => m.NotFoundPage);

export const routes: Routes = [
  { path: '', title: UI.es.titles.home, loadComponent: home },
  { path: 'legal/:slug', title: 'Legal', loadComponent: legal },
  { path: 'en', title: UI.en.titles.home, loadComponent: home },
  { path: 'en/legal/:slug', title: 'Legal', loadComponent: legal },
  // Prerendered to /404 and copied to /404.html, the page Firebase Hosting serves for unknown URLs.
  { path: '404', title: UI.es.titles.notFound, loadComponent: notFound },
  { path: 'en/**', title: UI.en.titles.notFound, loadComponent: notFound },
  { path: '**', title: UI.es.titles.notFound, loadComponent: notFound },
];
