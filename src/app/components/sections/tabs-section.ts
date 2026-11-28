import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers, RichPipe } from '../../helpers';
import { afterNextRender, signal } from '@angular/core';

/** Tabs: each item a panel. In the built HTML (before the page's script runs, or without it) every panel is shown, under its title; in the browser they become tabs. */
@Component({
  selector: 'sf-tabs-section',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let items = shown(s.subMenu);
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (items.length < 2) {@for (item of items; track $index) {<div>@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}@if (safeHtml(item.fullDesc || item.shortDesc)) {<div class="prose" [innerHTML]="item.fullDesc || item.shortDesc | rich"></div>}@if (image(item)) {<img class="section-image" [src]="image(item)" [alt]="''" loading="lazy">}</div>}} @else {<div class="tabs">@if (ready()) {<div class="tab-list" role="tablist">@for (item of items; track $index) {<button [id]="id + '-tab-' + $index" type="button" role="tab" [attr.aria-controls]="id + '-panel-' + $index" [attr.aria-selected]="active() === $index" (click)="active.set($index)">{{ text(item.title) || $index + 1 }}</button>}</div>}@for (item of items; track $index) {<div [id]="id + '-panel-' + $index" class="tab-panel" [attr.role]="ready() ? 'tabpanel' : null" [attr.aria-labelledby]="ready() ? id + '-tab-' + $index : null" [hidden]="ready() && active() !== $index">@if (!ready() && text(item.title)) {<h3>{{ text(item.title) }}</h3>}<div>@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}@if (safeHtml(item.fullDesc || item.shortDesc)) {<div class="prose" [innerHTML]="item.fullDesc || item.shortDesc | rich"></div>}@if (image(item)) {<img class="section-image" [src]="image(item)" [alt]="''" loading="lazy">}</div></div>}</div>}</div>
`,
})
export class TabsSection extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
  protected get id(): string { return `tabs-${this.section()['id']}`; }
  protected readonly active = signal(0);
  protected readonly ready = signal(false);
  constructor() {
    super();
    afterNextRender(() => this.ready.set(true));
  }
}
