import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';

/** Numbered steps. */
@Component({
  selector: 'sf-how-it-works',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
@let st = site();
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}<ol class="steps">@for (item of shown(s.subMenu); track $index) {<li>@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}<h3>{{ text(item.title) }}</h3>@if (plain(item.shortDesc)) {<p>{{ plain(item.shortDesc) }}</p>}</li>}</ol>@if (buttons(s.linkGroups, st).length) {<div class="buttons center">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div>
`,
})
export class HowItWorks extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
