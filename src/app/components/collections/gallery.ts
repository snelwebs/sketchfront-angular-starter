import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../shared/types';
import { ContentHelpers } from '../../helpers';
import { entryAddress } from './entry-address';

/** A photo grid with captions. */
@Component({
  selector: 'sf-gallery',
  host: { style: 'display: contents' },
  imports: [],
  template: `
<div class="grid gallery">@for (entry of entries(); track entry["id"]) {<a class="gallery-item" [href]="address(entry)">@if (image(entry)) {<img [src]="image(entry)" alt="" loading="lazy">}<span>{{ text(entry["title"]) }}</span></a>}</div>
`,
})
export class Gallery extends ContentHelpers {
  readonly entries = input.required<Json[]>();
  readonly site = input.required<SiteView>();
  readonly kind = input.required<'entry' | 'page-entry'>();
  protected readonly address = (entry: Json) => entryAddress(this.site(), this.kind(), entry);
}
