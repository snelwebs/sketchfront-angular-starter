import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers, RichPipe } from '../../../helpers';

/** cta/card: a centred card, the photo below when there is one. */
@Component({
  selector: 'sf-cta-card',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
<div class="container"><div class="v-cta-card">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}@if (buttons(s.linkGroups, st).length) {<div class="buttons center">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}@if (image(s)) {<img class="v-cta-photo" [src]="image(s)" [alt]="''" loading="lazy">}</div></div>
`,
})
export class CtaCard extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
