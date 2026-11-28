import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers, RichPipe } from '../../../helpers';

/** features_or_services/icons: open columns with a number badge; no cards. */
@Component({
  selector: 'sf-features-icons',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}<div class="grid v-icons">@for (item of shown(s.subMenu); track $index) {<div class="v-icon-item"><span class="v-badge" aria-hidden="true">{{ $index + 1 }}</span><h3>{{ text(item.title) }}</h3>@if (text(item.subTitle)) {<p class="v-role">{{ text(item.subTitle) }}</p>}@if (plain(item.shortDesc || item.fullDesc)) {<p>{{ plain(item.shortDesc || item.fullDesc) }}</p>}@if (image(item)) {<img class="v-icon-photo" [src]="image(item)" [alt]="''" loading="lazy">}@if (facts(item.textGroups).length) {<dl class="facts">@for (row of facts(item.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (buttons(item.linkGroups, st).length) {<div class="buttons small center">@for (link of buttons(item.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div>}</div>@if (facts(s.textGroups).length) {<dl class="facts">@for (row of facts(s.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (buttons(s.linkGroups, st).length) {<div class="buttons center">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div>
`,
})
export class FeaturesIcons extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
