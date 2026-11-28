import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers, RichPipe } from '../../helpers';

/** Any other section type: heading, text, photo, items as cards, facts, buttons. */
@Component({
  selector: 'sf-generic',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}@if (image(s)) {<img class="section-image" [src]="image(s)" [alt]="''" loading="lazy">}@if (shown(s.subMenu).length) {<div class="grid cards">@for (item of shown(s.subMenu); track $index) {<div class="card">@if (image(item)) {<img [src]="image(item)" [alt]="''" loading="lazy">}<div class="card-body">@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}@if (text(item.title)) {<h3>{{ text(item.title) }}</h3>}@if (plain(item.shortDesc)) {<p>{{ plain(item.shortDesc) }}</p>}@if (facts(item.textGroups).length) {<dl class="facts">@for (row of facts(item.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (buttons(item.linkGroups, st).length) {<div class="buttons small">@for (link of buttons(item.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div></div>}</div>}@if (facts(s.textGroups).length) {<dl class="facts">@for (row of facts(s.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (buttons(s.linkGroups, st).length) {<div class="buttons center">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div>
`,
})
export class Generic extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
