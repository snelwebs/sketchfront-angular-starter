import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';

/** Projects: a photo grid with captions. */
@Component({
  selector: 'sf-portfolio-or-projects',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}<div class="grid gallery">@for (item of shown(s.subMenu); track $index) {<figure class="gallery-item">@if (image(item)) {<img [src]="image(item)" [alt]="''" loading="lazy">}<figcaption>@if (text(item.subTitle)) {<span class="eyebrow">{{ text(item.subTitle) }}</span>}@if (text(item.title)) {<strong>{{ text(item.title) }}</strong>}@if (plain(item.shortDesc || item.fullDesc)) {<span class="caption-text">{{ plain(item.shortDesc || item.fullDesc) }}</span>}</figcaption></figure>}</div></div>
`,
})
export class PortfolioOrProjects extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
