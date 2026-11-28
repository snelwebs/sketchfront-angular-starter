import { Component, input } from '@angular/core';
import type { FooterData } from '../../../shared/footer-data';
import { ContentHelpers, RichPipe } from '../../helpers';

/** The default: title and text; contact details and social links; legal pages (FooterStyle1, FooterStyle5). */
@Component({
  selector: 'sf-footer-columns',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let f = footer();
<footer class="site-footer"><div class="container footer-grid"><div><p class="footer-title">{{ f.title }}</p>@if (safeHtml(f.text)) {<div class="prose" [innerHTML]="f.text | rich"></div>}</div><div>@if (f.email) {<p><a [href]="'mailto:' + f.email">{{ f.email }}</a></p>}@if (f.phone) {<p><a [href]="'tel:' + tel(f.phone)">{{ f.phone }}</a></p>}@if (f.address) {<p>{{ f.address }}</p>}@if (f.social.length) {<ul class="social">@for (s of f.social; track s.url) {<li><a [href]="s.url" rel="noopener">{{ s.name }}</a></li>}</ul>}</div><div>@if (f.legal.length) {<ul class="legal">@for (link of f.legal; track link.address) {<li><a [href]="link.address">{{ link.title }}</a></li>}</ul>}</div></div><div class="container footer-bottom"><p>{{ f.copyright }}</p></div></footer>
`,
})
export class FooterColumns extends ContentHelpers {
  readonly footer = input.required<FooterData>();
}
