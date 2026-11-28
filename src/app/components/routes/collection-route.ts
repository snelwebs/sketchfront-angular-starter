import { Component, computed, input } from '@angular/core';
import type { Json, SiteView, View } from '../../../shared/types';
import { ContentHelpers, RichPipe } from '../../helpers';
import { Entries } from '../collections/entries';
import { familyContract, familyOf } from '../collections';

/**
 * A collection or one of its categories: banner, text, the categories, then its entries in the collection's design
 * family (components/collections).
 */
@Component({
  selector: 'sf-collection-route',
  host: { style: 'display: contents' },
  imports: [RichPipe, Entries],
  template: `
@let d = collection().data;
@let root = collection().root;
@let st = site();
<section [class]="image(d) ? 'banner has-image' : 'banner'" [attr.style]="image(d) ? bannerStyle(image(d)) : null"><div class="container">
  @if (text(d['subTitle'])) {<p class="eyebrow">{{ text(d['subTitle']) }}</p>}
  <h1>{{ text(d['title']) }}</h1>
  @if (plain(d['shortDesc'])) {<p class="lead">{{ plain(d['shortDesc']) }}</p>}
</div></section>
<section [class]="'section collection collection-' + (family() || 'default')" [attr.data-opens]="opens()">
  <div class="container">
    @if (safeHtml(d['fullDesc'])) {<div class="prose" [innerHTML]="d['fullDesc'] | rich"></div>}
    @if (categories().length) {
      <nav class="chips" aria-label="Categories">
        @if (rootAddress()) {<a [href]="pageHref(rootAddress()!)" [attr.aria-current]="rootAddress() === address() ? 'page' : null">{{ text(root['title']) }}</a>}
        @for (category of categories(); track category.target) {<a [href]="pageHref(category.target)" [attr.aria-current]="category.target === address() ? 'page' : null">{{ category.title }}</a>}
      </nav>
    }
    @if (collection().entries.length) {<sf-entries [entries]="collection().entries" [site]="st" kind="entry" [family]="family()" />}
  </div>
</section>
`,
})
export class CollectionRoute extends ContentHelpers {
  readonly collection = input.required<NonNullable<View['collection']>>();
  readonly site = input.required<SiteView>();
  readonly address = input.required<string>();
  protected readonly family = computed(() => familyOf(this.collection().root['templateLayoutName'] || this.collection().data['rootModule']?.templateLayoutName));
  protected readonly opens = computed(() => familyContract(this.family()).opens);
  protected readonly rootAddress = computed(() => this.site().byId[`collection-${this.collection().root['id']}`]);
  protected readonly categories = computed(() => ((Array.isArray(this.collection().root['subCategories']) ? this.collection().root['subCategories'] : []) as Json[])
    .map((category) => ({ title: this.text(category['title']), target: this.site().byId[`category-${category['id']}`] ?? '' }))
    .filter((category) => category.target));
  protected bannerStyle(url: string): string {
    return `--banner-image: url("${url.replace(/"/g, '%22')}")`;
  }
}
