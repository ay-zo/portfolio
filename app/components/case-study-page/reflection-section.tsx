/**
 * ReflectionSection
 *
 * Purpose:
 * Signals design maturity by surfacing honest tradeoffs, limitations, and
 * learnings from the project. This is a senior signal — it shows growth
 * mindset and critical thinking.
 *
 * Shows:
 * - Titled reflection cards with concise observations
 *
 * UX notes:
 * - Reflections use a subtle brand border accent on the left to visually
 *   distinguish them from analytical content — these are personal takeaways.
 * - Cards are intentionally compact to keep the reader focused on the insight
 *   rather than the volume of text.
 */

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Reflection {
  title: string;
  content: string;
}

interface ReflectionSectionProps {
  reflections: Reflection[];
  /**
   * Optional override for the section heading. Defaults to "What I Learned"
   * to preserve existing case studies. Use for cases where the reflection
   * is framed differently (e.g. a thesis statement or a "what changed" beat).
   */
  title?: string;
  /**
   * Optional lead statement rendered between the section header and the
   * reflection cards. Used to land the case's central takeaway up front,
   * with the cards reading as the supporting evidence.
   */
  intro?: string;
  /**
   * Optional closing pull quote rendered after the reflection cards.
   * Used to land a single takeaway line that sums up the case — set
   * apart visually so it reads as the final beat, not another bullet.
   */
  closing?: string;
  /**
   * DOM id used by the floating table of contents to anchor this beat.
   */
  id?: string;
}

/**
 * Renders the reflections section with staggered card reveals.
 *
 * Behavior:
 * - Each card animates in sequentially with a slight stagger
 * - Left border uses brand color for visual anchoring
 */
export default function ReflectionSection({
  reflections,
  title = "What I Learned",
  intro,
  closing,
  id,
}: ReflectionSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      ref={ref}
      id={id}
      className="flex flex-col gap-8 lg:gap-12 scroll-mt-24 lg:scroll-mt-28"
    >
      <div className="flex flex-col gap-2 lg:gap-3">
        <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
          Reflection
        </span>
        <h2 className="text-2xl lg:text-3xl font-semibold text-primary leading-tight">
          {title}
        </h2>
      </div>
      {intro && (
        <motion.p
          className="text-headline leading-headline text-primary max-w-3xl"
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {intro}
        </motion.p>
      )}
      <div className="flex flex-col gap-5 lg:gap-6">
        {reflections.map((reflection, i) => (
          <motion.div
            key={i}
            className="flex flex-col gap-2 pl-5 lg:pl-6 border-l-2 border-brand-primary/30"
            initial={{ opacity: 0, x: -12 }}
            animate={
              isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }
            }
            transition={{
              duration: 0.5,
              delay: i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h3 className="text-title font-semibold text-primary">
              {reflection.title}
            </h3>
            <p className="text-body leading-body text-secondary max-w-3xl">
              {reflection.content}
            </p>
          </motion.div>
        ))}
      </div>
      {closing && (
        <motion.blockquote
          className="text-headline leading-headline text-primary italic max-w-3xl pt-2"
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{
            duration: 0.5,
            delay: reflections.length * 0.12 + 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {closing}
        </motion.blockquote>
      )}
    </section>
  );
}
