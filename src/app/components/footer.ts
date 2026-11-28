import { Component, computed, input } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import type { Json, SiteView } from '../../shared/types';
import { footerData } from '../../shared/footer-data';
import { chooseFooter } from './footers';

/**
 * The footer. Its design follows the website's footer layout (settings.footer.layoutName): your own component for that
 * layout (BY_FOOTER_LAYOUT in footers/index.ts), else its design variant in sections/variants.json (footers/<variant>),
 * else the columns. Every design reads footerData(). Same choice as the other starters.
 */
@Component({
  selector: 'sf-footer',
  host: { style: 'display: contents' },
  imports: [NgComponentOutlet],
  template: `<ng-container *ngComponentOutlet="design(); inputs: { footer: footer() }" />`,
})
export class Footer {
  readonly site = input.required<SiteView>();
  protected readonly design = computed(() => chooseFooter(String(((this.site().settings['footer'] ?? {}) as Json)['layoutName'] ?? '')));
  protected readonly footer = computed(() => footerData(this.site()));
}
