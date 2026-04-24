/**
 * NextCaseNav
 *
 * Purpose:
 * Subtle navigation element at the bottom of a case study page that guides
 * users to the next case study, maintaining continuous reading flow.
 *
 * UX notes:
 * - Uses a large, clickable area with hover state to encourage progression.
 * - "Back to work" link provides an escape hatch to the case overview.
 * - The arrow icon provides directional affordance for the "next" action.
 */

"use client";

import { ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface NextCaseNavProps {
  nextSlug?: string;
  nextTitle?: string;
}

/**
 * Renders bottom navigation to the next case study or back to work.
 *
 * Behavior:
 * - When a next case exists: shows "Next Case Study" with the title and arrow
 * - Always shows a "Back to all work" link
 */
export default function NextCaseNav({
  nextSlug,
  nextTitle,
}: NextCaseNavProps) {
  return (
    <nav className="flex flex-col gap-6 pt-8 border-t border-stroke">
      {nextSlug && nextTitle && (
        <Link
          href={`/case-studies/${nextSlug}`}
          className="group flex items-center justify-between p-6 lg:p-8 rounded-2xl border border-stroke bg-surface-1/30 hover:bg-surface-1/60 transition-colors duration-300"
        >
          <div className="flex flex-col gap-1">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-muted">
              Next Case Study
            </span>
            <span className="text-headline font-semibold leading-headline text-primary group-hover:text-brand-primary-muted transition-colors duration-300">
              {nextTitle}
            </span>
          </div>
          <ArrowRight className="w-5 h-5 text-muted group-hover:text-brand-primary-muted transition-colors duration-300" />
        </Link>
      )}
      <Link
        href="/#work"
        className="group flex items-center gap-2 text-label-lg font-label text-muted hover:text-secondary transition-colors duration-300 w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to all work</span>
      </Link>
    </nav>
  );
}
