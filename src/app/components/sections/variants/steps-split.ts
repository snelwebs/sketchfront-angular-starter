import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers, RichPipe } from '../../../helpers';

/** how_does_works/split: heading and photo on one side, the steps on the other. */
@Component({
  selector: 'sf-steps-split',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
<div [class]="image(s) ? 'container v-split v-top' : 'container v-split v-split-solo v-top'"><div>@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}@if (image(s)) {<div class="v-photo-frame"><img [src]="image(s)" alt="" loading="lazy"></div>}@if (buttons(s.linkGroups, st).length) {<div class="buttons">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div><ol class="v-steps">@for (item of shown(s.subMenu); track $index) {<li><span class="v-badge" aria-hidden="true">{{ $index + 1 }}</span><div>@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}<h3>{{ text(item.title) }}</h3>@if (plain(item.shortDesc || item.fullDesc)) {<p>{{ plain(item.shortDesc || item.fullDesc) }}</p>}@if (image(item)) {<img class="v-step-photo" [src]="image(item)" [alt]="''" loading="lazy">}@if (buttons(item.linkGroups, st).length) {<div class="buttons small">@for (link of buttons(item.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div></li>}</ol></div>
`,
})
export class StepsSplit extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
