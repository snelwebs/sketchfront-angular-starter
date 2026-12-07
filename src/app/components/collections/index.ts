/**
 * A collection's entries (or a page's own entries) in the collection's design family: its templateLayoutName without
 * the "StyleN" ("blogStyle3" → "blog"). The family's contract (routes/contracts.json "collections") names its list
 * design (BY_TEMPLATE). To give a family a design of your own, add it to BY_FAMILY. entries.ts draws them.
 */
import type { Type } from '@angular/core';
import contracts from '../routes/contracts.json';
import { Cards } from './cards';
import { List } from './list';
import { Gallery } from './gallery';
import { Faq } from './faq';
import { People } from './people';
import { Testimonials } from './testimonials';
import { template } from '../../templates/active';

/** The list designs, by the template name the family contracts use. A design has the inputs entries, site, kind. */
export const BY_TEMPLATE: Record<string, Type<unknown>> = { cards: Cards, list: List, gallery: Gallery, faq: Faq, people: People, testimonials: Testimonials };

/** Your own design for a family, e.g. { blog: MyBlog }: used instead of its contract's template. */
export const BY_FAMILY: Record<string, Type<unknown>> = {};

/** The design family of a collection's templateLayoutName: "blogStyle3" → "blog". */
export function familyOf(design: unknown): string {
  return String(design ?? '').replace(/Style\d+$/i, '').toLowerCase();
}

/** A family's contract (routes/contracts.json "collections"): its template and how entries open. */
export function familyContract(family: string): { template: string; opens: 'page' | 'inline' } {
  const families = (contracts.collections ?? {}) as unknown as Record<string, { template: string; opens: 'page' | 'inline' }>;
  return families[family] ?? families['default']!;
}

/**
 * First found: your own design (BY_FAMILY), the selected template package's design for the family (only for families
 * whose entries open on their own page: inline families keep the starter's FAQ and testimonials), the contract's template.
 */
export function chooseEntries(family = ''): Type<unknown> {
  const packaged = familyContract(family).opens === 'page' ? template.collections?.[family] : undefined;
  return BY_FAMILY[family] ?? packaged ?? BY_TEMPLATE[familyContract(family).template] ?? Cards;
}
