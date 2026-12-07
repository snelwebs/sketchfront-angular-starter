/**
 * Which component draws a section. First found: BY_LAYOUT[layoutName] (a design of your own for one of the website's
 * layouts, e.g. "FeaturesStyle20"), the selected template package's component (by layout name, mapped variant or
 * section type: templates/active.ts), the layout's design variant (variants.json → BY_VARIANT), BY_TYPE[subsectionType],
 * Generic.
 *
 * Every component has a contract in contracts.json (same key): what it shows. The section is left out when the
 * contract requires content it does not have (requiresAny), as Sketchfront's own website does; section.ts then marks
 * it hidden with the reason (for npm run check:content). Otherwise the component is followed by Extras: the content it
 * does not show. A package's components have their contracts in its section-contracts.json. docs/TEMPLATE_GUIDE.md,
 * docs/TEMPLATE_PACKAGES.md.
 */
import type { Type } from '@angular/core';
import type { Json } from '../../../shared/types';
import { has } from '../../../shared/content';
import { AboutOrContacts } from './about-or-contacts';
import { Content } from './content';
import { Cta } from './cta';
import { Faq } from './faq';
import { FeaturesOrServices } from './features-or-services';
import { FormSection } from './form-section';
import { Generic } from './generic';
import { Headers } from './headers';
import { HowItWorks } from './how-it-works';
import { LogoCloudsStats } from './logo-clouds-stats';
import { PortfolioOrProjects } from './portfolio-or-projects';
import { TabsSection } from './tabs-section';
import { Teams } from './teams';
import { Testimonials } from './testimonials';
import { CtaCard } from './variants/cta-card';
import { CtaSplit } from './variants/cta-split';
import { AboutStory } from './variants/about-story';
import { TeamsCards } from './variants/teams-cards';
import { StepsTimeline } from './variants/steps-timeline';
import { StepsSplit } from './variants/steps-split';
import { FeaturesRows } from './variants/features-rows';
import { FeaturesIcons } from './variants/features-icons';
import { TestimonialsFeatured } from './variants/testimonials-featured';
import { TestimonialsList } from './variants/testimonials-list';
import { HeaderSplit } from './variants/header-split';
import { HeaderCentered } from './variants/header-centered';
import { HeaderCards } from './variants/header-cards';
import { FaqColumns } from './variants/faq-columns';
import { FaqSplit } from './variants/faq-split';
import { StatsBand } from './variants/stats-band';
import { ProjectRows } from './variants/project-rows';
import { ContentAside } from './variants/content-aside';
import { ContentNote } from './variants/content-note';
import { FormCentered } from './variants/form-centered';
import { FormPhoto } from './variants/form-photo';
import variantMap from './variants.json';
import contracts from './contracts.json';
import { template } from '../../templates/active';

/** A section component: inputs section (Json) and site (SiteView). */
export type SectionComponent = Type<unknown>;
export type Contract = { section: string[]; items: string[]; requiresAny: string[] };
const CONTRACTS = contracts as unknown as Record<string, Contract>;

export const BY_TYPE: Record<string, SectionComponent> = {
  headers: Headers,
  about_or_contacts: AboutOrContacts,
  cta: Cta,
  content: Content,
  faq: Faq,
  features_or_services: FeaturesOrServices,
  how_does_works: HowItWorks,
  logo_clouds_stats: LogoCloudsStats,
  portfolio_or_projects: PortfolioOrProjects,
  tabs: TabsSection,
  teams: Teams,
  testimonials_or_reviews: Testimonials,
  form: FormSection,
};

/**
 * Design variants: a few designs per type, each of Sketchfront's layouts mapped to the closest one in variants.json
 * (lower-case layout name → "<type>/<variant>", or "default" for the type's own component). Same map and designs as
 * the other starters.
 */
export const BY_VARIANT: Record<string, SectionComponent> = {
  'cta/card': CtaCard,
  'cta/split': CtaSplit,
  'about_or_contacts/story': AboutStory,
  'teams/cards': TeamsCards,
  'how_does_works/timeline': StepsTimeline,
  'how_does_works/split': StepsSplit,
  'features_or_services/rows': FeaturesRows,
  'features_or_services/icons': FeaturesIcons,
  'testimonials_or_reviews/featured': TestimonialsFeatured,
  'testimonials_or_reviews/list': TestimonialsList,
  'headers/split': HeaderSplit,
  'headers/centered': HeaderCentered,
  'headers/cards': HeaderCards,
  'faq/columns': FaqColumns,
  'faq/split': FaqSplit,
  'logo_clouds_stats/band': StatsBand,
  'portfolio_or_projects/rows': ProjectRows,
  'content/aside': ContentAside,
  'content/note': ContentNote,
  'form/centered': FormCentered,
  'form/photo': FormPhoto,
};
const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

/** Your own designs by the website's layout name, e.g. { FeaturesStyle20: MyFeatures }: used before the variants. */
export const BY_LAYOUT: Record<string, SectionComponent> = {};

/** Which component draws a section, its contract, and whether the section is shown (also used by the page's section navigation). */
export function chooseSection(section: Json) {
  const type = String(section['subsectionType'] || 'generic');
  const layout = String(section['layoutName'] || 'default');
  const variant = VARIANTS[layout.toLowerCase()];
  const packaged = template.sections ?? {};
  const packageKey = BY_LAYOUT[layout] ? undefined : [layout, variant, type].find((candidate) => candidate && packaged[candidate]);
  if (packageKey) {
    const contract = template.sectionContracts![packageKey]!;
    const show = !contract.requiresAny.length || contract.requiresAny.some((field) => has(section, field));
    return { type, layout, key: `${template.id}:${packageKey}`, component: packaged[packageKey]!, contract, show };
  }
  const key = BY_LAYOUT[layout] ? layout : variant && BY_VARIANT[variant] ? variant : BY_TYPE[type] ? type : 'generic';
  const component = BY_LAYOUT[layout] ?? BY_VARIANT[key] ?? BY_TYPE[type] ?? Generic;
  const contract = CONTRACTS[key];
  if (!contract) throw new Error(`No contract for the section component "${key}": add it to src/app/components/sections/contracts.json (docs/TEMPLATE_GUIDE.md).`);
  const show = !contract.requiresAny.length || contract.requiresAny.some((field) => has(section, field));
  return { type, layout, key, component, contract, show };
}
