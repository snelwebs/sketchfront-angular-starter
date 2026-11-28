import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers, RichPipe } from '../../helpers';

/** Text first: the full description, then items each with their own text, side by side. */
@Component({
  selector: 'sf-content',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
<div class="container narrow">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}</div>
@if (shown(s.subMenu).length) {<div class="container"><div class="grid columns">@for (item of shown(s.subMenu); track $index) {<div>@if (text(item.title)) {<h3>{{ text(item.title) }}</h3>}@if (safeHtml(item.fullDesc || item.shortDesc)) {<div class="prose" [innerHTML]="item.fullDesc || item.shortDesc | rich"></div>}</div>}</div></div>}
`,
})
export class Content extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
