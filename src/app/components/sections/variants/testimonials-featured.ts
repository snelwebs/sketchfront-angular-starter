import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers } from '../../../helpers';

/** testimonials_or_reviews/featured: the first quote large, the others beside it. */
@Component({
  selector: 'sf-testimonials-featured',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
@let items = shown(s.subMenu);
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}<div [class]="items.length === 1 ? 'v-featured v-featured-solo' : 'v-featured'">@for (item of items; track $index) {<figure [class]="$first ? 'quote v-quote-big' : 'quote'"><blockquote>{{ plain(item.shortDesc || item.fullDesc) }}</blockquote><figcaption class="v-quote-by">@if (image(item)) {<img [src]="image(item)" [alt]="''" loading="lazy">}<div><strong>{{ text(item.title) }}</strong>@if (text(item.subTitle)) {<span>{{ text(item.subTitle) }}</span>}</div></figcaption></figure>}</div></div>
`,
})
export class TestimonialsFeatured extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
