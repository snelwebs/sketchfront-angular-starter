import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';
import { entryAddress } from './entry-address';

/** Quotes. */
@Component({
  selector: 'sf-testimonials',
  host: { style: 'display: contents' },
  imports: [],
  template: `
<div class="grid quotes">@for (entry of entries(); track entry["id"]) {<figure class="quote"><blockquote>{{ plain(entry["shortDesc"] || entry["fullDesc"]) }}</blockquote><figcaption><strong>{{ text(entry["title"]) }}</strong>@if (text(entry["subTitle"])) {<span>{{ text(entry["subTitle"]) }}</span>}</figcaption></figure>}</div>
`,
})
export class Testimonials extends ContentHelpers {
  readonly entries = input.required<Json[]>();
  readonly site = input.required<SiteView>();
  readonly kind = input.required<'entry' | 'page-entry'>();
  protected readonly address = (entry: Json) => entryAddress(this.site(), this.kind(), entry);
}
