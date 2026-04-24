/**
 * Case Study Page Components
 *
 * Purpose:
 * Barrel export for the composition-based case study template system.
 * Each component maps to a section from the "Atmospheric Narrative" template.
 *
 * Used by:
 * - Individual case study pages (e.g. app/case-studies/[slug]/page.tsx)
 */

export { default as CaseStudyPage } from "./case-study-page";
export { default as HeroSection } from "./hero-section";
export { default as OverviewSection } from "./overview-section";
export { default as SectionBlock } from "./section-block";
export { default as ContentBlock } from "./content-block";
export { default as TwoColumn } from "./two-column";
export { default as ImageBlock } from "./image-block";
export { default as ArtifactPlaceholder } from "./artifact-placeholder";
export { default as DesignMove } from "./design-move";
export { default as ReflectionSection } from "./reflection-section";
export { default as NextCaseNav } from "./next-case-nav";
export { default as CaseStudyToc, type TocItem } from "./case-study-toc";
