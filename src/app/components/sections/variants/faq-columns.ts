import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers, RichPipe } from '../../../helpers';

/** faq/columns: questions with their answers in a grid. */
@Component({
  selector: 'sf-faq-columns',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}<div class="grid v-faq-grid">@for (item of shown(s.subMenu); track $index) {<div class="v-faq-card">@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}<h3>{{ text(item.title) }}</h3>@if (safeHtml(item.fullDesc || item.shortDesc)) {<div class="prose" [innerHTML]="item.fullDesc || item.shortDesc | rich"></div>}</div>}</div>@if (buttons(s.linkGroups, st).length) {<div class="buttons center">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div>
`,
})
export class FaqColumns extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
