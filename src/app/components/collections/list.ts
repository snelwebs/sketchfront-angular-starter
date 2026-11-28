import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';
import { entryAddress } from './entry-address';

/** A list with the key line of each (events, jobs, locations, docs). */
@Component({
  selector: 'sf-list',
  host: { style: 'display: contents' },
  imports: [],
  template: `
<ul class="entry-list">@for (entry of entries(); track entry["id"]) {<li><a [href]="address(entry)"><h3>{{ text(entry["title"]) }}</h3>@if (text(entry["subTitle"])) {<p class="eyebrow">{{ text(entry["subTitle"]) }}</p>}@if (plain(entry["shortDesc"])) {<p>{{ plain(entry["shortDesc"], 220) }}</p>}</a></li>}</ul>
`,
})
export class List extends ContentHelpers {
  readonly entries = input.required<Json[]>();
  readonly site = input.required<SiteView>();
  readonly kind = input.required<'entry' | 'page-entry'>();
  protected readonly address = (entry: Json) => entryAddress(this.site(), this.kind(), entry);
}
