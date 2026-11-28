import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers, RichPipe } from '../../helpers';
import { entryAddress } from './entry-address';

/** Questions that open to their answer. */
@Component({
  selector: 'sf-faq',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
<div class="accordion">@for (entry of entries(); track entry["id"]) {<details><summary>{{ text(entry["title"]) }}</summary>@let body = text(entry["fullDesc"]) ? entry["fullDesc"] : entry["shortDesc"];@if (safeHtml(body)) {<div class="prose" [innerHTML]="body | rich"></div>}</details>}</div>
`,
})
export class Faq extends ContentHelpers {
  readonly entries = input.required<Json[]>();
  readonly site = input.required<SiteView>();
  readonly kind = input.required<'entry' | 'page-entry'>();
  protected readonly address = (entry: Json) => entryAddress(this.site(), this.kind(), entry);
}
