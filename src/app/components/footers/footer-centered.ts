import { Component, input } from '@angular/core';
import type { FooterData } from '../../../shared/footer-data';
import { ContentHelpers, RichPipe } from '../../helpers';

/** Centred (FooterStyle2): name or logo, the footer text, the menu's pages, social links; legal pages and copyright below. */
@Component({
  selector: 'sf-footer-centered',
  host: { style: 'display: contents' },
  imports: [RichPipe],
  template: `
@let f = footer();
<footer class="site-footer v-footer-centered"><div class="container"><a class="brand" [href]="f.home">@if (f.logo) {<img [src]="f.logo" [alt]="f.name" height="40">} @else { {{ f.title }} }</a>@if (f.text) {<div class="v-footer-text">@if (safeHtml(f.text)) {<div class="prose" [innerHTML]="f.text | rich"></div>}</div>}@if (f.pages.length) {<ul class="v-footer-inline">@for (link of f.pages; track link.address) {<li><a [href]="link.address">{{ link.title }}</a></li>}</ul>}@if (f.social.length) {<ul class="social">@for (s of f.social; track s.url) {<li><a [href]="s.url" rel="noopener">{{ s.name }}</a></li>}</ul>}<div class="footer-bottom">@if (f.legal.length) {<ul class="v-footer-inline">@for (link of f.legal; track link.address) {<li><a [href]="link.address">{{ link.title }}</a></li>}</ul>}<p>{{ f.copyright }}</p></div></div></footer>
`,
})
export class FooterCentered extends ContentHelpers {
  readonly footer = input.required<FooterData>();
}
