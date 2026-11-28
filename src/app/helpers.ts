/**
 * What every template uses: the content helpers (shared/content.ts) and the small building blocks' logic (buttons,
 * facts). The building blocks' markup is written out in each template (Angular would wrap a component in an element of
 * its own, which the styles do not expect), the same markup as the other starters' parts.
 */
import { Pipe, inject, type PipeTransform } from '@angular/core';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';
import type { Json, SiteView } from '../shared/types';
import { has, href, image, isExternal, pageHref, plain, safeHtml, shown, tel, text } from '../shared/content';

export class ContentHelpers {
  protected readonly text = text;
  protected readonly plain = plain;
  protected readonly image = image;
  protected readonly shown = shown;
  protected readonly has = has;
  protected readonly pageHref = pageHref;
  protected readonly safeHtml = safeHtml;
  protected readonly tel = tel;

  /** Buttons (linkGroups), in their order: the first is the main one. */
  protected buttons(groups: unknown, site: SiteView): { title: string; target: string; external: boolean }[] {
    return Object.values((groups ?? {}) as Record<string, Json>)
      .map((link) => ({ title: text(link?.linkTitle), url: String(link?.linkUrl ?? '').trim() }))
      .filter((link) => link.title && link.url)
      .map((link) => {
        const target = href(link.url, site.prefix);
        return { title: link.title, target, external: isExternal(target) };
      });
  }

  /** Text lists (textGroups): label and value rows (contact details, facts). */
  protected facts(groups: unknown): { title: string; value: string }[] {
    return Object.values((groups ?? {}) as Record<string, Json>)
      .map((row) => ({ title: text(row?.title), value: text(row?.value) }))
      .filter((row) => row.value);
  }
}

/** The owner's formatted text, made safe by safeHtml() (Angular's own sanitizer would change it further). */
@Pipe({ name: 'rich' })
export class RichPipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);
  transform(value: unknown): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(safeHtml(value));
  }
}
