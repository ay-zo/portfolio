/**
 * CaseStudyPage
 *
 * Purpose:
 * Top-level layout wrapper for case study deep-dive pages. Provides consistent
 * page structure, scroll-to-top on mount, and the editorial spacing and
 * atmospheric feel established across the portfolio.
 *
 * Responsibilities:
 * - Reset scroll position when a case study mounts
 * - Provide a max-width content container with generous vertical rhythm
 * - Compose hero, narrative sections, and footer navigation in a consistent shell
 *
 * UX notes:
 * - The page fades in on mount to match the portfolio's motion language.
 * - Vertical spacing follows an editorial cadence — large gaps between sections
 *   let each narrative beat breathe before the next begins.
 */

"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import Footer from "../footer";
import CaseStudyToc, { type TocItem } from "./case-study-toc";

interface CaseStudyPageProps {
  children: React.ReactNode;
  /**
   * Optional list of section anchors rendered as a floating, scroll-aware
   * table of contents on the left side of the page (lg+ screens only).
   * Each item must reference a real `id` set on a SectionBlock,
   * HeroSection, or ReflectionSection in the page composition.
   */
  toc?: TocItem[];
  /**
   * Optional id of an element the user must scroll past before the TOC
   * fades in. Use with the cinematic backdrop hero so the TOC does not
   * compete with the hero on first paint.
   */
  revealTocAfterId?: string;
}

/**
 * Renders the case study page shell.
 *
 * Behavior:
 * - Scrolls to top on mount
 * - Fades in content with a subtle vertical lift
 * - Wraps children in a max-width container with consistent padding
 */
export default function CaseStudyPage({
  children,
  toc,
  revealTocAfterId,
}: CaseStudyPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <motion.div
      className="flex flex-col items-center w-full min-h-screen pt-20 lg:pt-24"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {toc && toc.length > 0 && (
        <CaseStudyToc items={toc} revealAfterId={revealTocAfterId} />
      )}
      {/* Content box width: 80% of viewport on mobile/tablet (no left TOC
          competing for space), narrowing to the editorial 60% column on
          lg+ screens where the floating TOC reveals in the left gutter. */}
      <div className="flex flex-col w-full max-w-4/5 lg:max-w-3/5 px-0 lg:px-12 gap-24 lg:gap-36 pb-16 lg:pb-24">
        {children}
      </div>
      <Footer />
    </motion.div>
  );
}
