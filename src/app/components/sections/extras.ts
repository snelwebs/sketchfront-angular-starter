import { Component, computed, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers, RichPipe } from '../../helpers';

/**
 * The section's content its component does not show (its contract in contracts.json), below the component, in the
 * theme's style: subtitle, description, details, facts, links, items. So nothing the owner wrote goes missing,
 * whatever component a design uses. Photos are not repeated here.
 */
@Component({
  selector: 'sf-extras',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let s = section();
@let st = site();
@let f = fields();
@if (f.length) {<div class="container section-extras">
@if (f.includes('subtitle')) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}
@if (f.includes('description')) {<p class="lead">{{ plain(s.shortDesc) }}</p>}
@if (f.includes('details')) {@if (safeHtml(s.fullDesc)) {<div class="prose" [innerHTML]="s.fullDesc | rich"></div>}}
@if (f.includes('facts')) {@if (facts(s.textGroups).length) {<dl class="facts">@for (row of facts(s.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}}
@if (f.includes('items')) {<div class="grid cards">@for (item of shown(s.subMenu); track $index) {<div class="card">@if (image(item)) {<img [src]="image(item)" [alt]="''" loading="lazy">}<div class="card-body">@if (text(item.subTitle)) {<p class="eyebrow">{{ text(item.subTitle) }}</p>}@if (text(item.title)) {<h3>{{ text(item.title) }}</h3>}@if (plain(item.shortDesc)) {<p>{{ plain(item.shortDesc) }}</p>}@if (facts(item.textGroups).length) {<dl class="facts">@for (row of facts(item.textGroups); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}@if (buttons(item.linkGroups, st).length) {<div class="buttons small">@for (link of buttons(item.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div></div>}</div>}
@if (f.includes('links')) {@if (buttons(s.linkGroups, st).length) {<div class="buttons">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}}
</div>}
`,
})
export class Extras extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
  readonly shows = input.required<string[]>();
  protected readonly fields = computed(() => ['subtitle', 'description', 'details', 'facts', 'items', 'links']
    .filter((field) => !this.shows().includes(field) && this.has(this.section(), field)));
}
