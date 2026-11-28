import type { Json, SiteView } from '../../../shared/types';
import { pageHref } from '../../../shared/content';

/** An entry's web address (with the trailing slash). */
export const entryAddress = (site: SiteView, kind: string, entry: Json) => pageHref(site.byId[`${kind}-${entry['id']}`] ?? '');
