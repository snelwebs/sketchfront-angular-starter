import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers } from '../../../helpers';

/** testimonials_or_reviews/list: one per row in a narrow column. */
@Component({
  selector: 'sf-testimonials-list',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
<div class="container narrow">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}<div class="v-quote-list">@for (item of shown(s.subMenu); track $index) {<figure [class]="false ? 'quote v-quote-big' : 'quote'"><blockquote>{{ plain(item.shortDesc || item.fullDesc) }}</blockquote><figcaption class="v-quote-by">@if (image(item)) {<img [src]="image(item)" [alt]="''" loading="lazy">}<div><strong>{{ text(item.title) }}</strong>@if (text(item.subTitle)) {<span>{{ text(item.subTitle) }}</span>}</div></figcaption></figure>}</div></div>
`,
})
export class TestimonialsList extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
