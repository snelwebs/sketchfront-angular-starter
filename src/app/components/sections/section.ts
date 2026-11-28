import { Component, computed, input } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import type { Json, SiteView } from '../../../shared/types';
import { chooseSection } from './registry';
import { Extras } from './extras';

/**
 * One section of a page: <section sfSection> with class "section section-<type> layout-<LayoutName>", drawn by the
 * component chooseSection() picks (registry.ts), followed by Extras. Left out (hidden, empty, with the reason) when its
 * contract requires content it does not have.
 */
@Component({
  selector: 'section[sfSection]',
  imports: [NgComponentOutlet, Extras],
  host: {
    '[attr.id]': "chosen().show ? 'section-' + section()['id'] : null",
    '[attr.class]': "chosen().show ? 'section section-' + chosen().type + ' layout-' + chosen().layout : null",
    '[attr.data-template]': 'chosen().key',
    '[attr.hidden]': "chosen().show ? null : ''",
    '[attr.data-hidden-section]': "chosen().show ? null : String(section()['id'])",
    '[attr.data-reason]': "chosen().show ? null : 'needs ' + chosen().contract.requiresAny.join(' or ')",
  },
  template: `
@if (chosen().show) {
  <ng-container *ngComponentOutlet="chosen().component; inputs: { section: section(), site: site() }" />
  <sf-extras [section]="section()" [site]="site()" [shows]="chosen().contract.section" />
}
`,
})
export class Section {
  readonly section = input.required<Json>();
  readonly site = input.required<SiteView>();
  protected readonly chosen = computed(() => chooseSection(this.section()));
  protected readonly String = String;
}
