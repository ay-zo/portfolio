/**
 * CaseStudyToc
 *
 * Purpose:
 * Floating, scroll-aware table of contents for case study deep-dive pages.
 * Highlights the section currently in view as the user scrolls and lets
 * them jump directly to any beat in the narrative.
 *
 * Shows:
 * - Vertical list of section labels with a small leading indicator
 * - Active section: longer, brighter indicator + brand-tinted label
 * - Inactive sections: short muted indicator + muted label
 *
 * UX notes:
 * - Fixed to the left edge, vertically centered, only on lg+ screens.
 *   The CaseStudyPage container narrows to `max-w-3/5` at lg, leaving
 *   the left gutter free for the TOC without overlapping prose.
 * - Hidden on mobile/tablet to preserve reading width — the page
 *   container expands to `max-w-4/5` there to reclaim the gutter.
 * - Click on any item smooth-scrolls to that section. Section blocks
 *   carry `scroll-mt-24` so the global navbar does not occlude them.
 *
 * Domain notes:
 * - Active-section detection uses IntersectionObserver with a tuned
 *   `rootMargin` so a section becomes "active" when its top crosses
 *   the upper third of the viewport — matching where the eye lands
 *   during natural reading.
 */

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/app/lib/utils";

export interface TocItem {
  id: string;
  label: string;
}

interface CaseStudyTocProps {
  items: TocItem[];
  className?: string;
  /**
   * Optional id of an element the user must scroll past before the TOC
   * fades in. Used by case studies with a cinematic backdrop hero so
   * the TOC does not visually compete with the hero on first paint —
   * once the bottom of the referenced element clears the top of the
   * viewport, the TOC reveals.
   *
   * If omitted, the TOC is visible immediately on mount.
   */
  revealAfterId?: string;
}

/**
 * Renders the floating left-side table of contents.
 *
 * Behavior:
 * - Observes each section by id and updates the active item as the user
 *   scrolls. Only one item is highlighted at a time.
 * - On click, smooth-scrolls to the section. The browser handles
 *   `scroll-margin-top` defined on the section element so the navbar
 *   does not cover the heading.
 * - The component fades in only after mount to avoid a flicker before
 *   the observer reports the initial active section.
 *
 * Fallback behavior:
 * - If no items match real elements on the page, the TOC simply renders
 *   nothing — safe for pages still under construction.
 */
export default function CaseStudyToc({
  items,
  className,
  revealAfterId,
}: CaseStudyTocProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  // When no reveal target is provided the TOC is visible immediately;
  // otherwise it stays hidden until the user scrolls past the target.
  const [isPastReveal, setIsPastReveal] = useState(!revealAfterId);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!revealAfterId) {
      setIsPastReveal(true);
      return;
    }

    const target = document.getElementById(revealAfterId);
    if (!target) {
      // If the target is missing on this page, fall back to always
      // visible so the TOC is never permanently stuck off-screen.
      setIsPastReveal(true);
      return;
    }

    /**
     * Reveals once the bottom edge of the target element passes the
     * upper half of the viewport — i.e. roughly half of the hero has
     * scrolled away. Reveal at this point (rather than waiting until
     * the hero is entirely off-screen) makes the TOC available before
     * the user has finished reading the first content section, which
     * matches how readers expect persistent navigation to behave.
     *
     * Why a scroll listener and not IntersectionObserver:
     * IntersectionObserver fires on visibility transitions, but
     * reveal-after wants the more precise "rect.bottom <= threshold"
     * condition. A passive scroll listener is the simplest, most
     * reliable expression of that.
     */
    const REVEAL_THRESHOLD_RATIO = 0.5;
    const update = () => {
      const rect = target.getBoundingClientRect();
      const threshold = window.innerHeight * REVEAL_THRESHOLD_RATIO;
      setIsPastReveal(rect.bottom <= threshold);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [revealAfterId]);

  useEffect(() => {
    /**
     * `rootMargin: "-30% 0px -65% 0px"` creates a 5%-tall horizontal band
     * roughly 30% from the top of the viewport. A section is "active" when
     * its top edge crosses into that band. This matches where a reader's
     * eye naturally rests as content scrolls into view.
     */
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const topMost = visible.reduce((prev, current) =>
          prev.boundingClientRect.top < current.boundingClientRect.top
            ? prev
            : current,
        );
        setActiveId(topMost.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px", threshold: 0 },
    );

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));

    /**
     * On first mount, if the user is already past the first section
     * (e.g. browser-restored scroll position), seed the active id by
     * picking the section whose top is closest to but above the active band.
     */
    if (elements.length > 0) {
      const triggerLine = window.innerHeight * 0.3;
      const passed = elements.filter(
        (el) => el.getBoundingClientRect().top <= triggerLine,
      );
      if (passed.length > 0) {
        setActiveId(passed[passed.length - 1].id);
      } else {
        setActiveId(elements[0].id);
      }
    }

    return () => observer.disconnect();
  }, [items]);

  const handleJump = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  if (items.length === 0) return null;

  return (
    <AnimatePresence>
      {mounted && isPastReveal && (
        <motion.nav
          aria-label="Case study sections"
          className={cn(
            "hidden lg:flex flex-col gap-3.5",
            "fixed left-6 xl:left-10 top-1/2 -translate-y-1/2 z-30",
            className || "",
          )}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{
            duration: 0.5,
            delay: revealAfterId ? 0 : 0.6,
            ease: "easeOut",
          }}
        >
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className="group flex items-center gap-3 cursor-pointer"
                aria-current={isActive ? "true" : undefined}
              >
                <motion.span
                  className={cn(
                    "block h-px transition-colors duration-300",
                    isActive
                      ? "bg-brand-primary-muted"
                      : "bg-stroke group-hover:bg-secondary",
                  )}
                  animate={{ width: isActive ? 28 : 12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
                <span
                  className={cn(
                    "text-label-sm font-label uppercase tracking-label transition-colors duration-300",
                    isActive
                      ? "text-primary"
                      : "text-muted group-hover:text-secondary",
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
