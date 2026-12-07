import { Component, input } from '@angular/core';
import { ContentHelpers, entryAddress, type Json, type SiteView } from '@sketchfront/angular';

/**
 * The editorial collection index (blog): every entry in the collection's order, linking to its page. The first card is
 * wide; each shows its photo, category, subtitle, title and a line.
 */
@Component({
  selector: 'sf-studio-editorial',
  host: { style: 'display: contents' },
  imports: [],
  template: `
<div class="studio-editorial">@for (entry of entries(); track entry['id']) {<a [class]="image(entry) ? 'studio-editorial-card studio-editorial-photo' : 'studio-editorial-card'" [href]="address(entry)">@if (image(entry)) {<img [src]="image(entry)" alt="" loading="lazy">}<div class="studio-editorial-copy">@if (text(entry['catTitle'])) {<p class="eyebrow">{{ text(entry['catTitle']) }}</p>}@if (text(entry['subTitle'])) {<p class="studio-editorial-subtitle">{{ text(entry['subTitle']) }}</p>}<h2>{{ text(entry['title']) }}</h2>@if (plain(entry['shortDesc'])) {<p>{{ plain(entry['shortDesc'], 180) }}</p>}<span class="studio-arrow" aria-hidden="true">↗</span></div></a>}</div>
`,
})
export class StudioEditorial extends ContentHelpers {
  readonly entries = input.required<Json[]>();
  readonly site = input.required<SiteView>();
  readonly kind = input.required<'entry' | 'page-entry'>();
  protected readonly address = (entry: Json) => entryAddress(this.site(), this.kind(), entry);
}
