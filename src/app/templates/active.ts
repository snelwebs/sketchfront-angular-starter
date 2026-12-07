/**
 * The selected template package (selected.ts, written by scripts/template-selection.mjs from sketchfront.template.json)
 * and the local palette overrides. Every package section must have a contract: the build stops without one.
 */
import type { Template } from './types';
import selected, { palette as overrides } from './selected';

export const template: Template = selected;

for (const key of Object.keys(template.sections ?? {})) {
  if (!Object.hasOwn(template.sectionContracts ?? {}, key)) {
    throw new Error(`No contract for section "${key}" in template "${template.id}": add it to its section-contracts.json (docs/TEMPLATE_GUIDE.md).`);
  }
}

/** Palette values from sketchfront.template.json "theme": they replace the matching CMS colorScheme values. */
export const palette: Record<string, string> = overrides;
