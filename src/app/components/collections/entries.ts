import { Component, computed, input } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import type { Json, SiteView } from '../../../shared/types';
import { chooseEntries } from './index';

/** The entries in their family's design (index.ts: chooseEntries). */
@Component({
  selector: 'sf-entries',
  host: { style: 'display: contents' },
  imports: [NgComponentOutlet],
  template: `<ng-container *ngComponentOutlet="design(); inputs: { entries: entries(), site: site(), kind: kind() }" />`,
})
export class Entries {
  readonly entries = input.required<Json[]>();
  readonly site = input.required<SiteView>();
  readonly kind = input.required<'entry' | 'page-entry'>();
  readonly family = input('');
  protected readonly design = computed(() => chooseEntries(this.family()));
}
