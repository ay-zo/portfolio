/**
 * SectionBlock
 *
 * Purpose:
 * A reusable narrative section container for case study pages. Provides
 * consistent section labeling, titling, and scroll-triggered reveal
 * animations across all case study content blocks.
 *
 * Shows:
 * - Uppercase label (e.g. "DISCOVER", "APPROACH")
 * - Section title
 * - Arbitrary section content via children
 *
 * UX notes:
 * - Sections animate in as they enter the viewport to maintain the
 *   editorial, progressively-revealed reading experience.
 * - The label uses brand color to create scan anchors across the page.
 */

"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

interface SectionBlockProps {
  label: string;
  title: string;
  children: React.ReactNode;
  /**
   * DOM id used by the floating table of contents to track scroll
   * position and to enable click-to-jump navigation. When provided,
   * the section also reserves scroll-margin so the global navbar does
   * not cover the heading after a jump.
   */
  id?: string;
}

/**
 * Renders a labeled narrative section with scroll-triggered reveal.
 *
 * Behavior:
 * - Fades in and slides up when the section header enters the viewport
 * - Animation fires once and does not reverse on scroll-up
 *
 * Why anchor the in-view check to the header (not the whole section):
 * Some case study sections grow very tall (e.g. multiple full-width image
 * placeholders or stacked portrait-aspect artifacts). With a fractional
 * `amount` threshold on the whole section, the IntersectionObserver ratio
 * can never exceed `viewportHeight / sectionHeight`, so the threshold
 * silently never fires and the section stays at opacity 0. Watching the
 * small, fixed-height header guarantees the threshold is reachable
 * regardless of how tall the section's content becomes.
 */
export default function SectionBlock({
  label,
  title,
  children,
  id,
}: SectionBlockProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, amount: 0.5 });

  return (
    <motion.section
      id={id}
      className="flex flex-col gap-8 lg:gap-12 scroll-mt-24 lg:scroll-mt-28"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div ref={headerRef} className="flex flex-col gap-2 lg:gap-3">
        <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
          {label}
        </span>
        <h2 className="text-2xl lg:text-3xl font-semibold text-primary leading-tight">
          {title}
        </h2>
      </div>
      <div className="flex flex-col gap-8 lg:gap-10">{children}</div>
    </motion.section>
  );
}
