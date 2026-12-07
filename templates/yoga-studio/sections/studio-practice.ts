import { Component, input } from '@angular/core';
import { ContentHelpers, RichPipe, type Json, type SiteView } from '@sketchfront/angular';

/** how_does_works: the introduction and photo on one side, the numbered steps as ruled rows on the other. */
@Component({
  selector: 'sf-studio-practice',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
@let items = shown(s.subMenu);
<div class="container studio-practice">
  <div class="studio-practice-copy">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {<header class="section-head">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}@if (buttons(s.linkGroups, st).length) {<div class="buttons">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}@if (image(s)) {<img [src]="image(s)" alt="" loading="lazy">}</div>
  @if (items.length) {<ol class="v-steps">@for (item of items; track $index) {<li><span class="v-badge" aria-hidden="true">{{ $index + 1 }}</span><div>@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}@if (text(item.title)) {<h3>{{ text(item.title) }}</h3>}@if (plain(item.shortDesc || item.fullDesc)) {<p>{{ plain(item.shortDesc || item.fullDesc) }}</p>}@if (image(item)) {<img class="v-step-photo" [src]="image(item)" alt="" loading="lazy">}@if (buttons(item.linkGroups, st).length) {<div class="buttons small">@for (link of buttons(item.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div></li>}</ol>}
</div>
`,
})
export class StudioPractice extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
