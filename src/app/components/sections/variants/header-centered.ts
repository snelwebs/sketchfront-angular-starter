import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers, RichPipe } from '../../../helpers';

/** headers/centered: a large centred heading on a soft background; no photo. */
@Component({
  selector: 'sf-header-centered',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
<div class="v-hero-soft v-hero-centered"><div class="container narrow center">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h1>{{ text(s.title) }}</h1>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}@if (buttons(s.linkGroups, st).length) {<div class="buttons center">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}@if (facts(s.textGroups).length) {<dl class="facts">@for (row of facts(s.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}</div></div>
`,
})
export class HeaderCentered extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
