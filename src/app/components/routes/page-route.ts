import { Component, computed, input } from '@angular/core';
import type { Json, SiteView, View } from '../../../shared/types';
import { ContentHelpers, RichPipe } from '../../helpers';
import { Section } from '../sections/section';
import { chooseSection } from '../sections/registry';
import { Entries } from '../collections/entries';
import contracts from './contracts.json';

type PageContract = { entries: 'cards' | 'list'; subPages: 'cards' | 'none'; sectionNav?: 'left' | 'right' | 'chapters' };
const PAGES = contracts.pages as unknown as Record<string, PageContract>;

/**
 * A page: its sections in order. The page layout's contract (templateLayoutName in ./contracts.json "pages", else
 * "default") says how the page's own entries are shown (cards after the sections, or a list of their titles before
 * them; never left out) and whether its sub-pages are shown as cards; with a section navigation (left, right,
 * chapters), every shown section with a title is listed beside them. A page whose first section is not a header gets a
 * title banner (not the home page). docs/TEMPLATE_GUIDE.md, section 4.
 */
@Component({
  selector: 'sf-page-route',
  host: { style: 'display: contents' },
  imports: [RichPipe, Section, Entries],
  template: `
@let p = page();
@let d = p.data;
@let st = site();
@let c = contract();
<span hidden [attr.data-page-contract]="layout() || 'default'" [attr.data-entries]="c.entries" [attr.data-sub-pages]="c.subPages" [attr.data-section-nav]="c.sectionNav ?? 'none'"></span>
@if (!p.isHome && p.sections[0]?.['subsectionType'] !== 'headers') {
  <section [class]="image(d) ? 'banner has-image' : 'banner'" [attr.style]="image(d) ? bannerStyle(image(d)) : null"><div class="container">
    @if (text(d['subTitle'])) {<p class="eyebrow">{{ text(d['subTitle']) }}</p>}
    <h1>{{ text(d['title']) }}</h1>
    @if (plain(d['shortDesc'])) {<p class="lead">{{ plain(d['shortDesc']) }}</p>}
  </div></section>
}
@if (p.entries.length && c.entries !== 'cards') {
  <section class="section entry-nav-section"><div class="container"><nav class="entry-nav" [attr.aria-label]="text(d['title'])"><ul>
    @for (entry of p.entries; track entry['id']) {<li><a [href]="pageHref(st.byId['page-entry-' + entry['id']] ?? '')">{{ text(entry['title']) }}</a></li>}
  </ul></nav></div></section>
}
@if (text(d['fullDesc'])) {<section class="section"><div class="container narrow"><div class="prose" [innerHTML]="d['fullDesc'] | rich"></div></div></section>}
@if (listed().length < 2) {
  @for (section of p.sections; track section['id']) {<section sfSection [section]="section" [site]="st"></section>}
} @else {
  <div [class]="'v-with-nav v-with-nav-' + c.sectionNav">
    <aside class="v-section-nav"><nav [attr.aria-label]="text(d['title']) || text(st.settings['siteName'])"><ol>
      @for (section of listed(); track section['id']) {
        <li><a [href]="'#section-' + section['id']">@if (c.sectionNav === 'chapters') {<span class="v-chapter" aria-hidden="true">{{ $index + 1 }}</span>}<span>{{ text(section['title']) }}</span></a></li>
      }
    </ol></nav></aside>
    <div class="v-with-nav-main">@for (section of p.sections; track section['id']) {<section sfSection [section]="section" [site]="st"></section>}</div>
  </div>
}
@if (p.entries.length && c.entries === 'cards') {<section class="section"><div class="container"><sf-entries [entries]="p.entries" [site]="st" kind="page-entry" /></div></section>}
@if (c.subPages === 'cards' && p.subPages.length) {
  <section class="section"><div class="container"><div class="grid cards">
    @for (sub of p.subPages; track sub.address) {
      <a class="card link-card" [href]="pageHref(sub.address)">@if (image(sub.data)) {<img [src]="image(sub.data)" alt="" loading="lazy">}<div class="card-body">
        <h3>{{ text(sub.data['title']) }}</h3>@if (plain(sub.data['shortDesc'])) {<p>{{ plain(sub.data['shortDesc'], 160) }}</p>}
      </div></a>
    }
  </div></div></section>
}
`,
})
export class PageRoute extends ContentHelpers {
  readonly page = input.required<NonNullable<View['page']>>();
  readonly site = input.required<SiteView>();
  protected readonly layout = computed(() => String(this.page().data['templateLayoutName'] ?? ''));
  protected readonly contract = computed(() => PAGES[this.layout()] ?? PAGES['default']!);
  protected readonly listed = computed(() => (this.contract().sectionNav
    ? this.page().sections.filter((section: Json) => this.text(section['title']) && chooseSection(section).show) : []));
  protected bannerStyle(url: string): string {
    return `--banner-image: url("${url.replace(/"/g, '%22')}")`;
  }
}
