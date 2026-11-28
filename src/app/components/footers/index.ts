/** The footer designs (sections/variants.json: footerstyleN → footers/<variant>); FooterColumns is the default. */
import type { Type } from '@angular/core';
import variantMap from '../sections/variants.json';
import { FooterColumns } from './footer-columns';
import { FooterCentered } from './footer-centered';
import { FooterBar } from './footer-bar';
import { FooterContact } from './footer-contact';

/** Your own footers by the website's footer layout name, e.g. { FooterStyle4: MyFooter }. A footer has the input footer. */
export const BY_FOOTER_LAYOUT: Record<string, Type<unknown>> = {};

const BY_FOOTER_VARIANT: Record<string, Type<unknown>> = {
  'footers/centered': FooterCentered,
  'footers/bar': FooterBar,
  'footers/contact': FooterContact,
};

const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

export function chooseFooter(layout: string): Type<unknown> {
  return BY_FOOTER_LAYOUT[layout] ?? BY_FOOTER_VARIANT[VARIANTS[layout.toLowerCase()] ?? ''] ?? FooterColumns;
}
