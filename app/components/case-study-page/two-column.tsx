/**
 * TwoColumn
 *
 * Purpose:
 * Side-by-side layout for case study content blocks. Used for presenting
 * contrasting information like problem/objective pairs, interview roles/takeaways,
 * or before/after comparisons.
 *
 * UX notes:
 * - Stacks vertically on mobile to maintain reading flow.
 * - Equal-width columns by default; content determines visual weight.
 */

"use client";

interface TwoColumnProps {
  children: React.ReactNode;
}

/**
 * Renders children in a responsive two-column grid.
 *
 * Behavior:
 * - Single column on mobile, two equal columns on desktop
 * - Gap is generous enough to separate concerns visually
 */
export default function TwoColumn({ children }: TwoColumnProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {children}
    </div>
  );
}
