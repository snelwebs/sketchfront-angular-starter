#!/usr/bin/env node
/**
 * After `ng build`: dist/404/index.html becomes dist/404.html (the page static hosts serve for unknown addresses), and
 * robots.txt and sitemap.xml are written as in the other starters (src/server/seo-files.ts: the same rules). Angular
 * prerenders HTML pages only, hence this step.
 */
import { existsSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const env = (name) => (process.env[name] || readEnv(name) || '').trim();
const snapshot = path.resolve(ROOT, env('SKETCHFRONT_SNAPSHOT') || 'snapshot');
const read = (file) => (existsSync(path.join(snapshot, file)) ? JSON.parse(readFileSync(path.join(snapshot, file), 'utf8')) : null);

// The 404 page.
const notFound = path.join(DIST, '404', 'index.html');
if (existsSync(notFound)) {
  renameSync(notFound, path.join(DIST, '404.html'));
  rmSync(path.join(DIST, '404'), { recursive: true, force: true });
}
// Angular's client-side fallback page: not used (every address is prerendered).
rmSync(path.join(DIST, 'index.csr.html'), { force: true });

// Where the site is published: SITE_URL, else what Vercel or Netlify tell the build.
function siteUrl() {
  const vercel = env('VERCEL_PROJECT_PRODUCTION_URL');
  for (const candidate of [env('SITE_URL'), vercel && `https://${vercel.replace(/^https?:\/\//i, '')}`, env('NETLIFY') === 'true' ? env('URL') : '']) {
    const url = (candidate || '').replace(/\/+$/, '');
    if (/^https?:\/\/[^\s/]+/i.test(url)) return url;
  }
  return null;
}
const pageHref = (address) => {
  const [pathPart = '', rest = ''] = address.split(/(?=[?#])/);
  if (pathPart === '/' || pathPart.endsWith('/') || /\.[a-z0-9]{2,5}$/i.test(pathPart)) return address;
  return `${pathPart}/${rest}`;
};
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const routes = read('routes.json') ?? {};
const defaultLanguage = read('manifest.json')?.defaultLanguage || 'en';
const allow = read(`${defaultLanguage}/settings.json`)?.data?.allowIndexing !== false;
const base = siteUrl();

const lines = ['User-Agent: *', allow ? 'Allow: /' : 'Disallow: /'];
if (allow && base) lines.push('', `Sitemap: ${base}/sitemap.xml`);
writeFileSync(path.join(DIST, 'robots.txt'), `${lines.join('\n')}\n`);

const urls = base ? Object.values(routes).flatMap((list) => Object.keys(list).map((address) => base + pageHref(address))) : [];
writeFileSync(path.join(DIST, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + urls.map((url) => `<url>\n<loc>${escape(encodeURI(url))}</loc>\n</url>`).join('\n') + '\n</urlset>\n');
console.log(`404.html, robots.txt and sitemap.xml written (${urls.length} addresses in the sitemap)`);

function readEnv(name) {
  for (const file of ['.env.local', '.env']) {
    const p = path.join(ROOT, file);
    if (!existsSync(p)) continue;
    const match = readFileSync(p, 'utf8').match(new RegExp(`^\\s*${name}\\s*=\\s*(.*?)\\s*$`, 'm'));
    if (match) return match[1].replace(/^(['"])(.*)\1$/, '$2');
  }
  return '';
}
