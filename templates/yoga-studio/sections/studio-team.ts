import { Component, input } from '@angular/core';
import { ContentHelpers, type Json, type SiteView } from '@sketchfront/angular';

/** teams: the section photo, then a card per person: portrait, name, role, a few words, facts, buttons. */
@Component({
  selector: 'sf-studio-team',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
@let st = site();
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>}@if (image(s)) {<img class="studio-section-photo" [src]="image(s)" alt="" loading="lazy">}<div class="grid v-people">@for (item of shown(s.subMenu); track $index) {<article class="v-person">@if (image(item)) {<img [src]="image(item)" alt="" loading="lazy">}<div class="v-person-body">@if (text(item.title)) {<h3>{{ text(item.title) }}</h3>}@if (text(item.subTitle)) {<p class="v-role">{{ text(item.subTitle) }}</p>}@if (plain(item.shortDesc || item.fullDesc)) {<p>{{ plain(item.shortDesc || item.fullDesc) }}</p>}@if (facts(item.textGroups).length) {<dl class="facts">@for (row of facts(item.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (buttons(item.linkGroups, st).length) {<div class="buttons small">@for (link of buttons(item.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div></article>}</div>@if (buttons(s.linkGroups, st).length) {<div class="buttons center">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div>
`,
})
export class StudioTeam extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
}
