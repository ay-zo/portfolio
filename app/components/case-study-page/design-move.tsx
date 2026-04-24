/**
 * DesignMove
 *
 * Purpose:
 * Presents a single key design decision as a narrative block. This is the
 * primary vehicle for demonstrating design skill and decision-making in the
 * case study — each move connects a problem to a decision to its impact.
 *
 * Shows:
 * - Outcome-oriented title
 * - What was broken (problem context)
 * - What was changed (the design decision)
 * - Why it mattered (insight or principle)
 *
 * UX notes:
 * - Styled as a distinct card to visually separate design moves from
 *   surrounding narrative prose. The surface treatment signals "this is a
 *   key takeaway" to scanners.
 * - Stacks neatly when multiple moves appear in sequence.
 */

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface DesignMoveProps {
  title: string;
  problem: string;
  decision: string;
  impact: string;
}

/**
 * Renders a single design move card.
 *
 * Behavior:
 * - Scroll-triggered reveal with a subtle lift
 * - Three labeled sub-sections within a bordered card
 */
export default function DesignMove({
  title,
  problem,
  decision,
  impact,
}: DesignMoveProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className="flex flex-col gap-5 p-6 lg:p-8 border border-stroke rounded-2xl bg-surface-1/50"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className="text-headline font-semibold leading-headline text-primary">
        {title}
      </h3>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-label-sm font-label font-medium uppercase tracking-label text-muted">
            Problem
          </span>
          <p className="text-body leading-body text-secondary">{problem}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-label-sm font-label font-medium uppercase tracking-label text-muted">
            Decision
          </span>
          <p className="text-body leading-body text-secondary">{decision}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
            Why It Mattered
          </span>
          <p className="text-body leading-body text-secondary">{impact}</p>
        </div>
      </div>
    </motion.div>
  );
}
