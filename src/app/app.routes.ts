import type { Routes } from '@angular/router';
import { SitePage } from './components/site-page';

/** The longest web address the router takes, in segments (/blog/category/post = 3). */
export const MAX_DEPTH = 6;

/**
 * One component for every web address: it shows the address's View (components/site-page.ts). One route per depth
 * ("", ":p1", ":p1/:p2", …), so the server routes can list every address to prerender (app.routes.server.ts).
 */
export const routes: Routes = [
  ...Array.from({ length: MAX_DEPTH + 1 }, (_, depth) => ({
    path: Array.from({ length: depth }, (_, i) => `:p${i + 1}`).join('/'),
    component: SitePage,
  })),
  { path: '**', component: SitePage },
];
