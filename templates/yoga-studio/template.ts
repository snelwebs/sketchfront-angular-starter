import type { SectionContract, Template } from '@sketchfront/angular';
import sectionContracts from './section-contracts.json';
import { StudioHero } from './sections/studio-hero';
import { StudioServices } from './sections/studio-services';
import { StudioPractice } from './sections/studio-practice';
import { StudioTestimonials } from './sections/studio-testimonials';
import { StudioStats } from './sections/studio-stats';
import { StudioTeam } from './sections/studio-team';
import { StudioEditorial } from './collections/editorial';

/**
 * Yoga Studio: keyed by section type, so every layout of these types uses the package (the project's own BY_LAYOUT
 * still wins). Other types, the menu, footer, page and entry routes stay with the starter and get the package styles.
 */
export default {
  id: 'yoga-studio',
  appearanceControl: true,
  adaptiveNav: true,
  sections: {
    headers: StudioHero,
    features_or_services: StudioServices,
    how_does_works: StudioPractice,
    testimonials_or_reviews: StudioTestimonials,
    logo_clouds_stats: StudioStats,
    teams: StudioTeam,
  },
  sectionContracts: sectionContracts as unknown as Record<string, SectionContract>,
  collections: { blog: StudioEditorial, services: StudioEditorial, '': StudioEditorial },
} satisfies Template;
