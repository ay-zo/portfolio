/**
 * OverviewSection
 *
 * Purpose:
 * Compact "at a glance" section for case study pages. Surfaces the
 * designer's role and the headline impact metrics as the first content
 * beat after the cinematic hero.
 *
 * Shows:
 * - Section label ("Overview")
 * - Role chip (single most-relevant credit line)
 * - Impact strip — the same gradient-emphasis treatment used in the
 *   inline hero variant, so the visual signature of the metrics is
 *   consistent across case studies regardless of hero layout.
 *
 * UX notes:
 * - Lives directly below the backdrop hero. The hero carries title +
 *   subtitle + secondary metadata (timeline, team), this section answers
 *   the recruiter's two follow-up questions: "what was your role?" and
 *   "what was the impact?".
 * - Animates in on scroll like other narrative sections so the page has
 *   a single, consistent reveal rhythm.
 *
 * Domain notes:
 * - Impact metrics here are the source of truth for the case-previews
 *   tile on the homepage. They should match.
 */

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ImpactMetric {
  value: string;
  label: string;
}

interface OverviewSectionProps {
  /**
   * Designer's role on the engagement (e.g. "UX Designer", "Lead PM").
   * Rendered as a single labeled value above the impact strip.
   */
  role: string;
  /**
   * Optional secondary credit lines rendered alongside `role` (e.g.
   * timeline, team) when the hero variant chooses not to surface them.
   * For the backdrop hero variant these usually stay in the hero, so
   * this is intentionally optional.
   */
  meta?: { label: string; value: string }[];
  /**
   * Headline impact metrics — typically 2–3, matching the case preview
   * tile on the homepage.
   */
  impact: ImpactMetric[];
  /**
   * Section label displayed above the role row. Defaults to "Overview"
   * to match the floating TOC label.
   */
  label?: string;
  /**
   * DOM id used by the floating table of contents to anchor the
   * "overview" jump target.
   */
  id?: string;
}

/**
 * Renders the role + impact overview block.
 *
 * Behavior:
 * - Reveals on scroll in sync with the rest of the narrative sections.
 * - Skips the impact strip if no metrics are provided so consumers can
 *   use this section purely for credits when needed.
 */
export default function OverviewSection({
  role,
  meta,
  impact,
  label = "Overview",
  id,
}: OverviewSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const credits: { label: string; value: string }[] = [
    { label: "Role", value: role },
    ...(meta ?? []),
  ];

  return (
    <motion.section
      ref={ref}
      id={id}
      className="flex flex-col gap-8 lg:gap-12 scroll-mt-24 lg:scroll-mt-28"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
        {label}
      </span>

      <div className="flex flex-wrap justify-between gap-y-3">
        {credits.map((item) => (
          <div key={item.label} className="flex flex-col">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-muted">
              {item.label}
            </span>
            <span className="text-title leading-title text-secondary">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {impact.length > 0 && (
        <div className="flex flex-wrap gap-8 lg:gap-16 py-6 lg:py-8 border-y border-stroke">
          {impact.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
                {metric.value}
              </span>
              <span className="text-label-sm lg:text-label-lg font-label text-muted uppercase tracking-label">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.section>
  );
}
