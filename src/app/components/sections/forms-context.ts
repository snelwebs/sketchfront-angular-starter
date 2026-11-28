import { Injectable, signal } from '@angular/core';
import type { FormTarget, Json } from '../../../shared/types';

/** The page's published forms (by formGroup) and where they send, set by SitePage for SectionForm. */
@Injectable({ providedIn: 'root' })
export class PageForms {
  readonly forms = signal<Record<string, Json>>({});
  readonly target = signal<FormTarget | null>(null);
}
