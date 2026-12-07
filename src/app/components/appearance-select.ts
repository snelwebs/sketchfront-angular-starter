import { Component, afterNextRender, signal } from '@angular/core';

const KEY = 'sketchfront-appearance';
type Appearance = 'site' | 'light' | 'dark';

/**
 * The header's appearance control (a template package's appearanceControl): Site default, Light or Dark. The choice is
 * remembered in the browser and applied before paint by the script site-page.ts writes; "Site default" clears it. The
 * first render is the same on the server and in the browser ("site"); the stored choice is read after hydration.
 */
@Component({
  selector: 'sf-appearance-select',
  host: { style: 'display: contents' },
  template: `
<select class="appearance-select" aria-label="Appearance" [value]="choice()" (change)="choose($any($event.target).value)">
  <option value="site">Site default</option>
  <option value="light">Light</option>
  <option value="dark">Dark</option>
</select>
`,
})
export class AppearanceSelect {
  protected readonly choice = signal<Appearance>('site');

  constructor() {
    afterNextRender(() => {
      try {
        const stored = localStorage.getItem(KEY);
        if (stored === 'light' || stored === 'dark') this.choice.set(stored);
      } catch { /* Storage can be disabled. */ }
    });
  }

  protected choose(next: Appearance): void {
    this.choice.set(next);
    const root = document.documentElement;
    const site = root.getAttribute('data-site-background') ?? 'light';
    root.setAttribute('data-background', next === 'site' ? site : next);
    try {
      if (next === 'site') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, next);
    } catch { /* Apply the choice for this page even without storage. */ }
  }
}
