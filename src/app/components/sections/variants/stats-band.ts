import { Component, input } from '@angular/core';
import type { Json, SiteView } from '../../../../shared/types';
import { ContentHelpers } from '../../../helpers';

/** logo_clouds_stats/band: the figures (facts, and items with a title) in a coloured band; logos below. */
@Component({
  selector: 'sf-stats-band',
  host: { style: 'display: contents' },
  imports: [],
  template: `
@let s = section();
@let st = site();
@let b = band(s);
<div class="container">@if (text(s.title) || text(s.subTitle) || plain(s.shortDesc)) {
<header class="section-head center">@if (text(s.subTitle)) {<p class="eyebrow">{{ text(s.subTitle) }}</p>}@if (text(s.title)) {<h2>{{ text(s.title) }}</h2>}@if (plain(s.shortDesc)) {<p class="lead">{{ plain(s.shortDesc) }}</p>}</header>
}@if (b.figures.length) {<div class="v-stat-band">@for (f of b.figures; track $index) {<div [class]="f.value.length > 14 ? 'stat v-stat-words' : 'stat'">@if (f.photo) {<img class="logo" [src]="f.photo" alt="" loading="lazy">}<strong>{{ f.value }}</strong>@if (f.label) {<span>{{ f.label }}</span>}</div>}</div>}@if (b.logos.length) {<div class="stats v-logos">@for (src of b.logos; track $index) {<img class="logo" [src]="src" alt="" loading="lazy">}</div>}@if (buttons(s.linkGroups, st).length) {<div class="buttons center">@for (link of buttons(s.linkGroups, st); track $index) {<a [class]="$first ? 'btn btn-primary' : 'btn btn-secondary'" [href]="link.target" [attr.rel]="link.external ? 'noopener' : null">{{ link.title }}</a>}</div>}</div>
`,
})
export class StatsBand extends ContentHelpers {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
  protected band(section: Json) {
    const figures: { value: string; label: string; photo?: string }[] = this.facts(section['textGroups']).map((row) => ({ value: row.value, label: row.title }));
    const logos: string[] = [];
    for (const item of this.shown(section['subMenu'])) {
      const title = this.text(item['title']);
      const photo = this.image(item);
      if (photo && !title) logos.push(photo);
      else figures.push({ value: title, label: this.plain(item['subTitle'] || item['shortDesc']), photo });
    }
    return { figures, logos };
  }
}
