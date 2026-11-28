import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';

/** People: portrait, name, role, a line about them. */
@Component({
  selector: 'sf-teams',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}<div class="grid people">@for (item of shown(s.subMenu); track $index) {<div class="person">@if (image(item)) {<img [src]="image(item)" [alt]="''" loading="lazy">}<h3>{{ text(item.title) }}</h3>@if (text(item.subTitle)) {<p class="muted">{{ text(item.subTitle) }}</p>}@if (plain(item.shortDesc)) {<p>{{ plain(item.shortDesc) }}</p>}</div>}</div></div>
`,
})
export class Teams extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
