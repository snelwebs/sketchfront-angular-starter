import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input } from '@angular/core';
import type { Json, LanguageLink, SiteView } from '../../shared/types';
import { pageHref, text } from '../../shared/content';
import { template } from '../templates/active';
import { AppearanceSelect } from './appearance-select';
import { adaptiveNav } from '../templates/adaptive-nav';

const KIND: Record<string, string> = { page: 'page', 'sub-page': 'page', collection: 'collection', 'collection-category': 'category' };

/**
 * The menu: the home page and the pages and collections shown in the menu, with their sub-pages or categories, and the
 * language links (to the same page in each language). On phones it opens with a button (a checkbox: no JavaScript).
 */
@Component({
  selector: 'sf-nav',
  imports: [AppearanceSelect],
  host: { style: 'display: contents' },
  template: `
<header class="site-header">
  <div class="container nav-bar">
    <a class="brand" [href]="pageHref(site().prefix || '/')">
      @if (site().settings['siteLogo']) {<img [src]="site().settings['siteLogo']" [alt]="siteName()" height="40">} @else { {{ siteName() }} }
    </a>
    <input id="nav-toggle" type="checkbox" class="nav-toggle" aria-label="Menu">
    <label for="nav-toggle" class="nav-burger" aria-hidden="true"><span></span><span></span><span></span></label>
    <nav class="nav" aria-label="Main">
      <ul>
        @for (item of items(); track item.address) {
          <li [attr.class]="item.children.length ? 'has-children' : null">
            <a [href]="pageHref(item.address)" [attr.aria-current]="item.address === current() ? 'page' : null">{{ item.title }}</a>
            @if (item.children.length) {
              <ul>
                @for (child of item.children; track child.address) {
                  <li><a [href]="pageHref(child.address)" [attr.aria-current]="child.address === current() ? 'page' : null">{{ child.title }}</a></li>
                }
              </ul>
            }
          </li>
        }
      </ul>
      @if (languages().length > 1) {
        <ul class="languages" aria-label="Language">
          @for (language of languages(); track language.code) {
            <li><a [href]="language.href" [attr.hreflang]="language.code" [attr.lang]="language.code" [attr.aria-current]="language.current ? 'true' : null" [title]="language.name">{{ language.code.toUpperCase() }}</a></li>
          }
        </ul>
      }
      @if (appearanceControl) {<sf-appearance-select />}
    </nav>
  </div>
</header>
`,
})
export class Nav {
  readonly site = input.required<SiteView>();
  readonly current = input.required<string>();
  readonly languages = input.required<LanguageLink[]>();
  protected readonly pageHref = pageHref;
  protected readonly appearanceControl = template.appearanceControl === true;

  constructor() {
    // A template's adaptiveNav: the menu row only when it fits (measured in the browser, after hydration).
    if (!template.adaptiveNav) return;
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const header = host.nativeElement.querySelector<HTMLElement>('header.site-header');
      if (header) destroyRef.onDestroy(adaptiveNav(header));
    });
  }
  protected readonly siteName = computed(() => text(this.site().settings['siteName']) || this.site().website);
  private addressOf(item: Json): string | undefined {
    return this.site().byId[`${KIND[item['type']] ?? 'page'}-${item['id']}`];
  }
  // The top level of navigation.json is flat (the home page and its children side by side); deeper levels are nested in
  // subMenu (a page's sub-pages, a collection's categories).
  protected readonly items = computed(() => (this.site().navigation ?? [])
    .filter((item) => item['showInNavigation'] === 'yes' && this.addressOf(item))
    .map((item) => ({
      title: text(item['title']),
      address: this.addressOf(item)!,
      children: ((item['parentId'] !== null && Array.isArray(item['subMenu']) ? item['subMenu'] : []) as Json[])
        .filter((child) => child['showInNavigation'] === 'yes' && this.addressOf(child))
        .map((child) => ({ title: text(child['title']), address: this.addressOf(child)! })),
    })));
}
