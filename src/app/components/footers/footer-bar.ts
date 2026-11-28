import { Component, input } from '@angular/core';
import type { FooterData } from '../../../shared/footer-data';
import { ContentHelpers } from '../../helpers';

/** A bar without the footer text (FooterStyle3, FooterStyle6): name or logo and the menu's pages; copyright, legal pages, social links. */
@Component({
  selector: 'sf-footer-bar',
  host: { style: 'display: contents' },
  template: `
@let f = footer();
<footer class="site-footer v-footer-bar"><div class="container">@if (f.pages.length) {<div class="v-footer-row"><a class="brand" [href]="f.home">@if (f.logo) {<img [src]="f.logo" [alt]="f.name" height="36">} @else { {{ f.title }} }</a>@if (f.pages.length) {<ul class="v-footer-inline">@for (link of f.pages; track link.address) {<li><a [href]="link.address">{{ link.title }}</a></li>}</ul>}</div>}<div class="v-footer-row footer-bottom"><p>{{ f.copyright }}</p>@if (f.legal.length) {<ul class="v-footer-inline">@for (link of f.legal; track link.address) {<li><a [href]="link.address">{{ link.title }}</a></li>}</ul>}@if (f.social.length) {<ul class="social">@for (s of f.social; track s.url) {<li><a [href]="s.url" rel="noopener">{{ s.name }}</a></li>}</ul>}</div></div></footer>
`,
})
export class FooterBar extends ContentHelpers {
  readonly footer = input.required<FooterData>();
}
