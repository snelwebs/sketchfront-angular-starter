import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';
import { entryAddress } from './entry-address';

/** Cards: photo, eyebrow, title, a line (blog, services, products, and the default). */
@Component({
  selector: 'sf-cards',
  host: { style: 'display: contents' },
  imports: [],
  template: `
<div class="grid cards">@for (entry of entries(); track entry["id"]) {<a class="card link-card" [href]="address(entry)">@if (image(entry)) {<img [src]="image(entry)" alt="" loading="lazy">}<div class="card-body">@if (text(entry["subTitle"])) {<p class="eyebrow">{{ text(entry["subTitle"]) }}</p>}<h3>{{ text(entry["title"]) }}</h3>@if (plain(entry["shortDesc"])) {<p>{{ plain(entry["shortDesc"], 180) }}</p>}</div></a>}</div>
`,
})
export class Cards extends ContentHelpers {
  readonly entries = input.required<Json[]>();
  readonly site = input.required<SiteView>();
  readonly kind = input.required<'entry' | 'page-entry'>();
  protected readonly address = (entry: Json) => entryAddress(this.site(), this.kind(), entry);
}
