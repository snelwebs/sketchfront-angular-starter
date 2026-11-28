import { Component, computed, input } from '@angular/core';
import type { Json, SiteView, View } from '../../../shared/types';
import { ContentHelpers, RichPipe } from '../../helpers';

/** An entry of a collection or of a page: a way back, photo, title, its facts (custom fields), text, buttons. */
@Component({
  selector: 'sf-entry-route',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let e = entry();
@let d = e.data;
@let st = site();
<article class="section entry"><div class="container narrow">
  @if (e.back && e.backTitle) {<p><a class="back" [href]="pageHref(e.back)">← {{ e.backTitle }}</a></p>}
  @if (text(d['subTitle'])) {<p class="eyebrow">{{ text(d['subTitle']) }}</p>}
  <h1>{{ text(d['title']) }}</h1>
  @if (image(d)) {<img class="entry-image" [src]="image(d)" [alt]="text(d['title'])" loading="lazy">}
  @if (customFacts().length) {
    <dl class="facts">@for (field of customFacts(); track $index) {<div><dt>{{ text(field['label']) }}</dt><dd>{{ fieldValue(field) }}</dd></div>}</dl>
  }
  @let body = text(d['fullDesc']) ? d['fullDesc'] : d['shortDesc'];
  @if (safeHtml(body)) {<div class="prose" [innerHTML]="body | rich"></div>}
  @if (facts(d['textGroups']).length) {<dl class="facts">@for (row of facts(d['textGroups']); track $index) {<div>@if (row.title) {<dt>{{ row.title }}</dt>}<dd>{{ row.value }}</dd></div>}</dl>}
  @if (buttons(d['linkGroups'], st).length) {<div class="buttons">@for (link of buttons(d['linkGroups'], st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}
</div></article>
`,
})
export class EntryRoute extends ContentHelpers {
  readonly entry = input.required<NonNullable<View['entry']>>();
  readonly site = input.required<SiteView>();
  protected readonly customFacts = computed(() => ((Array.isArray(this.entry().data['customFields']) ? this.entry().data['customFields'] : []) as Json[])
    .filter((field) => field && field['value'] !== null && field['value'] !== undefined && String(field['value']) !== ''));
  protected fieldValue(field: Json): string {
    return Array.isArray(field['value']) ? field['value'].join(', ') : this.text(field['value']);
  }
}
