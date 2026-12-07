#!/usr/bin/env node
/**
 * `npm run dev`: writes the template selection (scripts/template-selection.mjs), then runs `ng serve`. While it runs,
 * creating, editing or deleting sketchfront.template.json rewrites the selection, and ng serve rebuilds with it (the
 * selected package's own files are watched by ng serve too). An invalid selection is reported and the last one kept.
 */
import { spawn } from 'node:child_process';
import { unwatchFile, watchFile } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { templateConfigPath, writeSelection } from './template-selection.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);

try {
  console.log(`Template: ${writeSelection()}`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

let debounce;
watchFile(templateConfigPath, { interval: 250 }, (current, previous) => {
  if (!current.nlink && !previous.nlink) return; // a missing file's first callback
  clearTimeout(debounce);
  debounce = setTimeout(() => {
    try {
      console.log(`sketchfront.template.json changed. Template: ${writeSelection()}`);
    } catch (error) {
      console.error(`${error.message} (keeping the previous selection)`);
    }
  }, 150);
});

const server = spawn(process.execPath, [require.resolve('@angular/cli/bin/ng.js'), 'serve', ...process.argv.slice(2)], { cwd: root, stdio: 'inherit' });
const stop = (signal) => { unwatchFile(templateConfigPath); server.kill(signal); };
process.on('SIGINT', () => stop('SIGINT'));
process.on('SIGTERM', () => stop('SIGTERM'));
server.on('close', (code) => { unwatchFile(templateConfigPath); process.exit(code ?? 0); });
