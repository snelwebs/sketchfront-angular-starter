#!/usr/bin/env node
/**
 * The selected template package (docs/TEMPLATE_PACKAGES.md). Same selection file and rules as the Next.js and Astro
 * starters: SKETCHFRONT_TEMPLATE, else "template" in sketchfront.template.json, else "default" (the starter's own
 * components); an optional "theme" object overrides single CMS palette values.
 *
 * Angular has no build-time aliases, so the selection is written into two small generated files that the build compiles:
 *   src/app/templates/selected.ts   the package's template.ts (or the starter default) and the palette overrides
 *   src/template.css                the package's styles.css (angular.json "styles", after src/styles.css)
 * `npm run dev`, `npm run build` and `npm run typecheck` write them first; run `node scripts/template-selection.mjs`
 * before calling `ng` yourself.
 *
 * Angular compiles TypeScript inside the project only (not in node_modules), so an installed package's source is copied
 * to templates/.installed/<name>/ (git-ignored) and compiled from there, like a local template.
 */
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);

// SKETCHFRONT_TEMPLATE_CONFIG: another selection file (used by npm run check:template).
export const templateConfigPath = path.resolve(root, process.env.SKETCHFRONT_TEMPLATE_CONFIG || 'sketchfront.template.json');
const selectedTs = path.join(root, 'src/app/templates/selected.ts');
const selectedCss = path.join(root, 'src/template.css');

/** A template package: a project directory or an installed package with Sketchfront Angular template API 1. */
export function readTemplate(selection) {
  const manifestPath = selection.startsWith('.') || path.isAbsolute(selection)
    ? path.resolve(root, selection, 'package.json')
    : require.resolve(selection + '/package.json', { paths: [root] });
  if (!existsSync(manifestPath)) throw new Error(`Template "${selection}": no package.json in ${path.dirname(manifestPath)}.`);
  const folder = path.dirname(manifestPath);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (manifest.sketchfront?.framework !== 'angular' || manifest.sketchfront.templateApi !== 1) {
    throw new Error(`Template "${selection}" must declare Sketchfront Angular template API 1 in package.json ("sketchfront": { "framework": "angular", "templateApi": 1 }).`);
  }
  for (const file of ['template.ts', 'styles.css', 'section-contracts.json']) {
    if (!existsSync(path.join(folder, file))) throw new Error(`Template "${selection}" is missing ${file}.`);
  }
  return { folder, manifest };
}

function readConfig() {
  try {
    return JSON.parse(readFileSync(templateConfigPath, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return {};
    throw new Error(`sketchfront.template.json: ${error.message}`);
  }
}

const colorKeys = new Set(['primary', 'secondary', 'accent', 'neutralGray', 'success', 'warning', 'error']);
const hexColor = /^#(?:[\da-f]{3}|[\da-f]{6})$/i;

/** Palette values supplied locally. Missing keys retain the website's CMS values. */
export function templateTheme() {
  const { theme = {} } = readConfig();
  if (!theme || typeof theme !== 'object' || Array.isArray(theme)) {
    throw new Error('sketchfront.template.json: "theme" must be an object.');
  }
  for (const [key, value] of Object.entries(theme)) {
    if (key === 'baseBackground') {
      if (value !== 'light' && value !== 'dark') {
        throw new Error('sketchfront.template.json: theme.baseBackground must be "light" or "dark".');
      }
    } else if (!colorKeys.has(key) || typeof value !== 'string' || !hexColor.test(value)) {
      throw new Error(`sketchfront.template.json: theme.${key} must name a supported color and use a hex value such as "#315C4C".`);
    }
  }
  return theme;
}

export function selectedTemplate() {
  const config = readConfig();
  const selection = process.env.SKETCHFRONT_TEMPLATE || config.template || 'default';
  if (typeof selection !== 'string' || !selection.trim()) {
    throw new Error('Select "default", a local template directory, or an installed template package.');
  }
  return selection === 'default' ? null : readTemplate(selection);
}

/** Write the generated selection files (only when they change, so a running `ng serve` rebuilds once). */
export function writeSelection() {
  const template = selectedTemplate();
  const theme = templateTheme();
  if (template && template.folder.split(path.sep).includes('node_modules')) {
    const copy = path.join(root, 'templates', '.installed', template.manifest.name.replace(/^@/, '').replace(/[^\w.-]+/g, '-'));
    rmSync(copy, { recursive: true, force: true });
    cpSync(template.folder, copy, { recursive: true, filter: (file) => !file.split(path.sep).slice(-1)[0].startsWith('node_modules') });
    template.folder = copy;
  }
  const importPath = (from, file) => {
    const relative = path.relative(path.dirname(from), file).split(path.sep).join('/');
    return relative.startsWith('.') ? relative : `./${relative}`;
  };
  const entry = template ? importPath(selectedTs, path.join(template.folder, 'template')) : './default';
  const ts = `// Generated by scripts/template-selection.mjs from sketchfront.template.json (or SKETCHFRONT_TEMPLATE). Do not edit.
export { default } from '${entry}';
export const palette: Record<string, string> = ${JSON.stringify(theme)};
`;
  const css = template
    ? `/* Generated by scripts/template-selection.mjs: the selected template's stylesheet. Do not edit. */\n@import '${importPath(selectedCss, path.join(template.folder, 'styles.css'))}';\n`
    : '/* Generated by scripts/template-selection.mjs: no template package selected (the starter default). Do not edit. */\n';
  const write = (file, content) => {
    if (!existsSync(file) || readFileSync(file, 'utf8') !== content) writeFileSync(file, content);
  };
  write(selectedTs, ts);
  write(selectedCss, css);
  return template ? `${template.manifest.name}@${template.manifest.version}` : 'default';
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    console.log(`Template: ${writeSelection()}`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
