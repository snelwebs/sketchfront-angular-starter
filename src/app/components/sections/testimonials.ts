import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';

/** Quotes: what people say, who they are. */
@Component({
  selector: 'sf-testimonials',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}<div class="grid quotes">@for (item of shown(s.subMenu); track $index) {<figure class="quote"><blockquote>{{ plain(item.shortDesc || item.fullDesc) }}</blockquote><figcaption><strong>{{ text(item.title) }}</strong>@if (text(item.subTitle)) {<span>{{ text(item.subTitle) }}</span>}</figcaption></figure>}</div></div>
`,
})
export class Testimonials extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
