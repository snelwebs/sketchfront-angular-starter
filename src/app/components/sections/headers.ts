import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';

/** Hero: photo behind, the main heading, buttons, facts. */
@Component({
  selector: 'sf-headers',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
@let st = site();
@let photo = image(s);
<div [class]="photo ? 'hero has-image' : 'hero'" [attr.style]="photo ? heroStyle(photo) : null"><div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h1>{{ text(s.title) }}</h1>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (buttons(s.linkGroups, st).length) {<div class="buttons">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div></div>
@if (s.textGroups) {<div class="container hero-facts">@if (facts(s.textGroups).length) {<dl class="facts">@for (row of facts(s.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}</div>}
`,
})
export class Headers extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
  protected heroStyle(url: string): string { return `--hero-image: url("${url.replace(/"/g, '%22')}")`; }
}
