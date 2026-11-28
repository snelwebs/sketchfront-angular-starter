import { RenderMode, type ServerRoute } from '@angular/ssr';
import { MAX_DEPTH } from './app.routes';
import { allAddresses } from '../server/view';

/** The addresses of snapshot/routes.json with this many segments (and /404, made into 404.html after the build). */
function addressesOfDepth(depth: number): Record<string, string>[] {
  return [...allAddresses(), '/404']
    .map((address) => address.split('/').filter(Boolean))
    .filter((segments) => segments.length === depth)
    .map((segments) => Object.fromEntries(segments.map((segment, i) => [`p${i + 1}`, segment])));
}

/** Every address is prerendered; nothing is rendered in the browser alone. */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  ...Array.from({ length: MAX_DEPTH }, (_, i): ServerRoute => ({
    path: Array.from({ length: i + 1 }, (_, j) => `:p${j + 1}`).join('/'),
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => addressesOfDepth(i + 1),
  })),
  { path: '**', renderMode: RenderMode.Client },
];
