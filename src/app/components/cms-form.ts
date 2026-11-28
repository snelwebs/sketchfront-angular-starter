import { Component, computed, input, signal } from '@angular/core';
import type { FormTarget, Json } from '../../shared/types';

type Field = {
  name: string;
  type?: string;
  label?: string;
  placeholder?: string;
  helpText?: string;
  defaultValue?: string;
  width?: string;
  options?: { value: string; label: string }[];
  validation?: { required?: boolean; maxLength?: number };
};

/**
 * A published form of the website (settings/form/<group>): its fields, sent to the Websites API (forms/submit) from the
 * browser with the website's address, so the message arrives in its Sketchfront admin panel. No key: forms are public,
 * protected against spam by the CMS (a hidden honeypot field here).
 */
@Component({
  selector: 'sf-cms-form',
  host: { style: 'display: contents' },
  template: `
@if (done()) {
  <p class="form-done" role="status">{{ done() }}</p>
} @else {
  <form class="cms-form" novalidate (submit)="submit($event)">
    <div class="hp" aria-hidden="true"><label>Leave this field empty <input type="text" name="__website" tabindex="-1" autocomplete="off"></label></div>
    <div class="form-grid">
      @for (field of fields(); track field.name) {
        @let id = 'f-' + uid() + '-' + field.name;
        @let isRequired = !!field.validation?.required;
        @let invalid = errors()[field.name] ? 'true' : null;
        <div [class]="field.width === 'half' ? 'field half' : 'field'">
          @if (field.type === 'consent') {
            <label class="check"><input [id]="id" type="checkbox" [name]="field.name" [required]="isRequired" [attr.aria-invalid]="invalid"> <span>{{ label(field) }}</span></label>
          } @else {
            <label [for]="id">{{ label(field) }}</label>
            @if (field.type === 'textarea' || field.type === 'richtext') {
              <textarea [id]="id" [name]="field.name" rows="5" [required]="isRequired" [attr.maxlength]="field.validation?.maxLength ?? null" [attr.placeholder]="field.placeholder ?? null" [attr.aria-invalid]="invalid"></textarea>
            } @else if (field.type === 'select') {
              <select [id]="id" [name]="field.name" [required]="isRequired" [attr.aria-invalid]="invalid">
                <option value="" selected>—</option>
                @for (option of field.options ?? []; track option.value) {<option [value]="option.value">{{ option.label }}</option>}
              </select>
            } @else {
              <input [id]="id" [name]="field.name" [type]="field.type === 'email' || field.type === 'number' ? field.type : 'text'" [required]="isRequired"
                [attr.maxlength]="field.validation?.maxLength ?? null" [attr.placeholder]="field.placeholder ?? null" [attr.value]="field.defaultValue ?? null" [attr.aria-invalid]="invalid">
            }
            @if (field.helpText) {<small class="help">{{ field.helpText }}</small>}
          }
          @if (errors()[field.name]) {<small class="field-error" role="alert">{{ errors()[field.name] }}</small>}
        </div>
      }
    </div>
    @if (error()) {<p class="form-error" role="alert">{{ error() }}</p>}
    <button class="btn btn-primary" type="submit" [disabled]="busy()">{{ form().settings?.submitLabel || 'Send' }}</button>
  </form>
}
`,
})
export class CmsForm {
  readonly form = input.required<Json>();
  readonly target = input.required<FormTarget>();
  protected readonly errors = signal<Record<string, string>>({});
  protected readonly error = signal('');
  protected readonly busy = signal(false);
  protected readonly done = signal('');
  protected readonly uid = computed(() => String(this.form()['form']?.uid ?? ''));
  protected readonly fields = computed(() => (this.form()['fields'] ?? []) as Field[]);
  private readonly messages = computed(() => (this.form()['settings']?.messages ?? {}) as Json);

  protected label(field: Field): string {
    return `${field.label ?? field.name}${field.validation?.required ? ' *' : ''}`;
  }

  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    const element = event.target as HTMLFormElement;
    const failed = this.messages()['formError'] || 'Sorry, your message could not be sent. Please try again later.';
    const required = this.messages()['fieldDefaults']?.required || 'This field is required.';
    const values: Record<string, string | boolean> = {};
    const missing: Record<string, string> = {};
    for (const field of this.fields()) {
      const input = element.elements.namedItem(field.name) as HTMLInputElement | null;
      if (!input) continue;
      const value = field.type === 'consent' ? input.checked : input.value.trim();
      values[field.name] = value;
      if (field.validation?.required && (value === '' || value === false)) missing[field.name] = required;
    }
    this.errors.set(missing);
    this.error.set('');
    if (Object.keys(missing).length) return;
    this.busy.set(true);
    const target = this.target();
    try {
      const response = await fetch(`${target.api}/forms/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Auth-API-Website-Id': target.website, 'X-Content-Locale': this.form()['form']?.locale || target.locale },
        body: JSON.stringify({
          uid: this.uid(),
          revision: Number(this.form()['form']?.revision) || 0,
          values,
          honeypot: (element.elements.namedItem('__website') as HTMLInputElement | null)?.value || '',
          sourceUrl: location.href,
        }),
      });
      const body = await response.json().catch(() => null);
      if (response.ok && body?.data) {
        if (body.data.result === 'redirect' && typeof body.data.redirectUrl === 'string') {
          location.assign(body.data.redirectUrl);
          return;
        }
        this.done.set(body.data.message || 'Thank you!');
        return;
      }
      this.errors.set(body?.error?.fieldErrors || {});
      this.error.set(body?.error?.error || failed);
    } catch {
      this.error.set(failed);
    } finally {
      this.busy.set(false);
    }
  }
}
