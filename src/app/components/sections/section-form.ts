import { Component, computed, inject, input } from '@angular/core';
import type { Json } from '../../../shared/types';
import { CmsForm } from '../cms-form';
import { PageForms } from './forms-context';

/** The section's published form (formGroup; the page's View carries it), or nothing. */
@Component({
  selector: 'sf-section-form',
  host: { style: 'display: contents' },
  imports: [CmsForm],
  template: `@if (form(); as form) { @if (forms.target(); as target) { <sf-cms-form [form]="form" [target]="target" /> } }`,
})
export class SectionForm {
  readonly section = input.required<Json>();
  protected readonly forms = inject(PageForms);
  protected readonly form = computed(() => this.forms.forms()[String(this.section()['formGroup'] ?? '').replace(/[^A-Za-z0-9._-]+/g, '-')]);
}
