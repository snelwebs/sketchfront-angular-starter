import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers, RichPipe } from '../../../helpers';
import { SectionForm } from '../section-form';

/** form/photo: heading, text, contact details and photo beside the form. */
@Component({
  selector: 'sf-form-photo',
  host: { style: 'display: contents' },
  imports: [RichPipe, SectionForm],
  template: `
@let s = section();
<div class="container v-split v-top"><div>@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}@if (facts(s.textGroups).length) {<dl class="facts">@for (row of facts(s.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (image(s)) {<div class="v-photo-frame"><img [src]="image(s)" alt="" loading="lazy"></div>}</div><div><sf-section-form [section]="s" /></div></div>
`,
})
export class FormPhoto extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
