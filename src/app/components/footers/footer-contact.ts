import { Component, input } from '@angular/core';
import type { FooterData } from '../../../shared/footer-data';
import { ContentHelpers, RichPipe } from '../../helpers';

/** Contact band (FooterStyle4): on the dark brand colour, the subtitle as the headline (else the footer's title), the text and contact details; then pages, legal pages, social links. */
@Component({
  selector: 'sf-footer-contact',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let f = footer();
<footer class="site-footer v-footer-contact"><div class="container"><div class="v-footer-contact-top"><div><h2 class="v-footer-headline">{{ f.subtitle || f.title }}</h2>@if (f.text) {<div class="v-footer-text">@if (safeHtml(f.text)) {<div class="prose" [innerHTML]="f.text | rich"></div>}</div>}</div>@if (f.email || f.phone || f.address) {<ul class="v-footer-contact-list">@if (f.email) {<li><a [href]="'mailto:' + f.email">{{ f.email }}</a></li>}@if (f.phone) {<li><a [href]="'tel:' + tel(f.phone)">{{ f.phone }}</a></li>}@if (f.address) {<li>{{ f.address }}</li>}</ul>}</div><div class="footer-grid"><div>@if (f.pages.length) {<ul>@for (link of f.pages; track link.address) {<li><a [href]="link.address">{{ link.title }}</a></li>}</ul>}</div><div>@if (f.legal.length) {<ul class="legal">@for (link of f.legal; track link.address) {<li><a [href]="link.address">{{ link.title }}</a></li>}</ul>}</div><div>@if (f.social.length) {<ul>@for (s of f.social; track s.url) {<li><a [href]="s.url" rel="noopener">{{ s.name }}</a></li>}</ul>}</div></div><div class="footer-bottom"><p>{{ f.copyright }}</p></div></div></footer>
`,
})
export class FooterContact extends ContentHelpers {
  readonly footer = input.required<FooterData>();
}
