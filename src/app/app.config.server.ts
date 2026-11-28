/**
 * The server side (prerendering only): the app as in the browser, plus VIEW_LOADER, which reads snapshot/ at build time
 * (src/server/view.ts). It is in the server bundle only: the browser gets each page's View with the page (TransferState).
 */
import { mergeApplicationConfig, type ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { VIEW_LOADER } from './view-loader';
import { viewFor } from '../server/view';

const config: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes)), { provide: VIEW_LOADER, useValue: viewFor }],
};

export const serverConfig = mergeApplicationConfig(appConfig, config);
