import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';
import { entryAddress } from './entry-address';

/** People: portrait, name, role. */
@Component({
  selector: 'sf-people',
  host: { style: 'display: contents' },
  imports: [],
  template: `
<div class="grid people">@for (entry of entries(); track entry["id"]) {<a class="person" [href]="address(entry)">@if (image(entry)) {<img [src]="image(entry)" alt="" loading="lazy">}<h3>{{ text(entry["title"]) }}</h3>@if (text(entry["subTitle"])) {<p class="muted">{{ text(entry["subTitle"]) }}</p>}</a>}</div>
`,
})
export class People extends ContentHelpers {
  readonly entries = input.required<Json[]>();
  readonly site = input.required<SiteView>();
  readonly kind = input.required<'entry' | 'page-entry'>();
  protected readonly address = (entry: Json) => entryAddress(this.site(), this.kind(), entry);
}
