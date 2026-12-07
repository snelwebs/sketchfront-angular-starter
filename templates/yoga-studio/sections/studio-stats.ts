import { Component, input } from '@angular/core';
import { ContentHelpers, type Json, type SiteView } from '@sketchfront/angular';

/**
 * logo_clouds_stats: the section photo, then the section's own figures (facts: value and label), logos (items with a
 * photo and no title) and figures (items with a title, e.g. "500+", and a label), in the content's order.
 */
@Component({
  selector: 'sf-studio-stats',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>}@if (image(s)) {<img class="studio-section-photo" [src]="image(s)" alt="" loading="lazy">}<div class="stats">@for (row of facts(s.textGroups); track $index) {<div class="stat"><strong>{{ row.value }}</strong>@if (row.title) {<span>{{ row.title }}</span>}</div>}@for (item of shown(s.subMenu); track $index) {@if (image(item) && !text(item.title)) {<img class="logo" [src]="image(item)" alt="" loading="lazy">} @else {<div class="stat"><strong>{{ text(item.title) }}</strong>@if (plain(item.subTitle || item.shortDesc)) {<span>{{ plain(item.subTitle || item.shortDesc) }}</span>}</div>}}</div></div>
`,
})
export class StudioStats extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
