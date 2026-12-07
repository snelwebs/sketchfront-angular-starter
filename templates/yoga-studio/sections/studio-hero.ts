import { Component, input } from '@angular/core';
import { ContentHelpers, RichPipe, type Json, type SiteView } from '@sketchfront/angular';

/** headers: the main heading beside an arched photo, the formatted text and buttons; the facts in a row below. */
@Component({
  selector: 'sf-studio-hero',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
@let photo = image(s);
<div class="studio-hero">
  <div [class]="photo ? 'container studio-hero-grid studio-hero-with-photo' : 'container studio-hero-grid'">
    <div class="studio-hero-copy">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {<header class="section-head">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h1>{{ text(s.title) }}</h1>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}@if (buttons(s.linkGroups, st).length) {<div class="buttons">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div>
    @if (photo) {<div class="studio-hero-photo"><img [src]="photo" alt="" fetchpriority="high"></div>}
  </div>
  @if (facts(s.textGroups).length) {<div class="container studio-hero-facts">@if (facts(s.textGroups).length) {<dl class="facts">@for (row of facts(s.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}</div>}
</div>
`,
})
export class StudioHero extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
