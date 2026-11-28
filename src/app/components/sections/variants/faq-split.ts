import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers, RichPipe } from '../../../helpers';

/** faq/split: heading, text, facts, buttons and photo beside the questions. */
@Component({
  selector: 'sf-faq-split',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
<div class="container v-split v-top"><div>@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}@if (facts(s.textGroups).length) {<dl class="facts">@for (row of facts(s.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (buttons(s.linkGroups, st).length) {<div class="buttons">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}@if (image(s)) {<div class="v-photo-frame"><img [src]="image(s)" alt="" loading="lazy"></div>}</div><div class="accordion">@for (item of shown(s.subMenu); track $index) {<details><summary>{{ text(item.title) }}</summary>@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}@if (safeHtml(item.fullDesc || item.shortDesc)) {<div class="prose" [innerHTML]="item.fullDesc || item.shortDesc | rich"></div>}</details>}</div></div>
`,
})
export class FaqSplit extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
