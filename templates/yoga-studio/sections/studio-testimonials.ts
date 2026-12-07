import { Component, input } from '@angular/core';
import { ContentHelpers, type Json, type SiteView } from '@sketchfront/angular';

/** testimonials_or_reviews: a wide section photo, then the first quote large and the others beside it. */
@Component({
  selector: 'sf-studio-testimonials',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
<div class="container studio-testimonials">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {<header class="section-head">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>}@if (image(s)) {<img class="studio-section-photo" [src]="image(s)" alt="" loading="lazy">}
  <div class="studio-testimonial-grid">@for (item of shown(s.subMenu); track $index) {<figure [class]="$first ? 'quote v-quote-big' : 'quote'"><blockquote>{{ plain(item.shortDesc || item.fullDesc) }}</blockquote><figcaption class="v-quote-by">@if (image(item)) {<img [src]="image(item)" alt="" loading="lazy">}<div>@if (text(item.title)) {<strong>{{ text(item.title) }}</strong>}@if (text(item.subTitle)) {<span>{{ text(item.subTitle) }}</span>}</div></figcaption></figure>}</div>
</div>
`,
})
export class StudioTestimonials extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
