import { Component, input } from '@angular/core';
import { ContentHelpers, RichPipe, type Json, type SiteView } from '@sketchfront/angular';

/**
 * features_or_services: an introduction (beside the section photo, or a decorative orbit without one), then one wide
 * row per service, its photo alternating sides.
 */
@Component({
  selector: 'sf-studio-services',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
@let items = shown(s.subMenu);
<div class="container studio-services">
  <div [class]="image(s) ? 'studio-section-intro studio-section-intro-photo' : 'studio-section-intro'">
    <div>@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {<header class="section-head">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>}@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}@if (facts(s.textGroups).length) {<dl class="facts">@for (row of facts(s.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (buttons(s.linkGroups, st).length) {<div class="buttons">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div>
    @if (image(s)) {<img [src]="image(s)" alt="" loading="lazy">} @else {
      <svg class="studio-service-orbit" viewBox="0 0 200 140" fill="none" aria-hidden="true" focusable="false">
        <ellipse cx="100" cy="70" rx="93" ry="33" transform="rotate(-27 100 70)" />
        <ellipse cx="100" cy="70" rx="73" ry="26" transform="rotate(-27 100 70)" />
        <ellipse cx="100" cy="70" rx="52" ry="19" transform="rotate(-27 100 70)" />
      </svg>
    }
  </div>
  @if (items.length) {<div class="studio-service-list">@for (item of items; track $index) {
    <article [class]="image(item) ? 'studio-service studio-service-photo' : 'studio-service'">@if (image(item)) {<img [src]="image(item)" alt="" loading="lazy">}<div class="studio-service-copy">@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}@if (text(item.title)) {<h3>{{ text(item.title) }}</h3>}@if (safeHtml(item.shortDesc)) {<div class="prose" [innerHTML]="item.shortDesc | rich"></div>}@if (safeHtml(item.fullDesc)) {<div class="prose" [innerHTML]="item.fullDesc | rich"></div>}@if (facts(item.textGroups).length) {<dl class="facts">@for (row of facts(item.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (buttons(item.linkGroups, st).length) {<div class="buttons small">@for (link of buttons(item.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div></article>
  }</div>}
</div>
`,
})
export class StudioServices extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
