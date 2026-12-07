import { Component, DOCUMENT, TransferState, inject, makeStateKey } from '@angular/core';
import { PlatformLocation } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import type { View } from '../../shared/types';
import { pageHref } from '../../shared/content';
import { fontUrls, themeCss } from '../../shared/theme';
import { VIEW_LOADER } from '../view-loader';
import { Nav } from './nav';
import { Footer } from './footer';
import { PageRoute } from './routes/page-route';
import { CollectionRoute } from './routes/collection-route';
import { EntryRoute } from './routes/entry-route';
import { PageForms } from './sections/forms-context';
import { palette, template } from '../templates/active';

const VIEW = makeStateKey<View>('sketchfront-view');

/**
 * Every web address of the website: its View (everything it needs) is read from snapshot/ while prerendering
 * (VIEW_LOADER, server only) and handed to the browser with the page (TransferState). Then the <head>, menu, the route
 * (page, collection or category, entry) or the 404 text, footer, and the trial badge.
 */
@Component({
  selector: 'sf-site-page',
  host: { style: 'display: contents' },
  imports: [Nav, Footer, PageRoute, CollectionRoute, EntryRoute],
  template: `
@let v = view;
@if (!v.hasContent) {
  <main class="container notice">
    <h1>No content yet</h1>
    <p>Run <code>npm run fetch</code> (with <code>SKETCHFRONT_SITE</code> set), or copy the <code>api/</code> folder of the website download to <code>snapshot/</code>. Then build again.</p>
  </main>
} @else {
  @if (v.found) {<a class="skip" href="#main">Skip to content</a>}
  <sf-nav [site]="v.site" [current]="v.found ? v.address : ''" [languages]="v.languages" />
  @if (v.found) {
    <main id="main">
      @if (v.page) {<sf-page-route [page]="v.page" [site]="v.site" />}
      @else if (v.collection) {<sf-collection-route [collection]="v.collection" [site]="v.site" [address]="v.address" />}
      @else if (v.entry) {<sf-entry-route [entry]="v.entry" [site]="v.site" />}
    </main>
  } @else {
    <main id="main" class="section"><div class="container narrow center">
      <p class="eyebrow">404</p>
      <h1>This page does not exist</h1>
      <p class="lead">It may have moved, or the address has a typo.</p>
      <div class="buttons center"><a class="btn btn-primary" [href]="home">Home</a></div>
    </div></main>
  }
  <sf-footer [site]="v.site" />
}
<!-- The owner is on the free trial: "Built with Sketchfront" (settings.showBadge; goes at the next build after they choose a plan). -->
@if (v.site.settings['showBadge']) {<a class="sf-badge" href="https://sketchfront.io/?ref=badge" rel="noopener">Built with Sketchfront</a>}
`,
})
export class SitePage {
  protected readonly view: View;
  protected readonly home = pageHref('/');

  constructor() {
    const loader = inject(VIEW_LOADER, { optional: true });
    const state = inject(TransferState);
    if (loader) {
      this.view = loader(inject(PlatformLocation).pathname);
      state.set(VIEW, this.view);
    } else {
      this.view = state.get(VIEW, null)!;
    }
    const forms = inject(PageForms);
    forms.forms.set(this.view.forms);
    forms.target.set(this.view.formTarget);
    if (loader) this.writeHead(inject(DOCUMENT), inject(Title), inject(Meta));
  }

  /** The <head> and <html> attributes, written into the prerendered page (the browser keeps them). */
  private writeHead(document: Document, title: Title, meta: Meta): void {
    const view = this.view;
    const m = view.meta;
    // The CMS palette with the local overrides of sketchfront.template.json "theme" (docs/TEMPLATE_PACKAGES.md).
    const settings = { ...view.site.settings, colorScheme: { ...(view.site.settings['colorScheme'] ?? {}), ...palette } };
    const html = document.documentElement;
    const background = settings.colorScheme.baseBackground === 'dark' ? 'dark' : 'light';
    html.setAttribute('lang', view.site.lang);
    html.setAttribute('data-background', background);
    html.setAttribute('data-template', template.id);
    if (template.appearanceControl) {
      // A visitor's Light or Dark choice (components/appearance-select.ts), applied before the page paints.
      html.setAttribute('data-site-background', background);
      const script = document.createElement('script');
      script.textContent = "try{var a=localStorage.getItem('sketchfront-appearance');if(a==='light'||a==='dark')document.documentElement.setAttribute('data-background',a)}catch(e){}";
      document.head.appendChild(script);
    }
    title.setTitle(view.hasContent ? m.title : 'No content yet');
    if (m.description) meta.addTag({ name: 'description', content: m.description });
    if (m.noindex || !view.hasContent) meta.addTag({ name: 'robots', content: 'noindex, nofollow' });
    const link = (attributes: Record<string, string>) => {
      const element = document.createElement('link');
      for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
      document.head.appendChild(element);
    };
    if (m.canonical) link({ rel: 'canonical', href: m.canonical });
    for (const alternate of m.alternates) link({ rel: 'alternate', hreflang: alternate.lang, href: alternate.href });
    if (m.favicon) link({ rel: 'icon', href: m.favicon });
    const fonts = fontUrls(settings);
    if (fonts.length) link({ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' });
    for (const url of fonts) link({ rel: 'stylesheet', href: url });
    const style = document.createElement('style');
    style.textContent = themeCss(settings);
    document.head.appendChild(style);
  }
}
