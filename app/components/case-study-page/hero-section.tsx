/**
 * HeroSection
 *
 * Purpose:
 * Above-the-fold hero for case study pages. Instantly communicates value
 * through an outcome-oriented title, contextual metadata, and impact metrics.
 *
 * Shows:
 * - Project title and one-line subtitle
 * - Metadata row (role, timeline, team, domain)
 * - Impact strip with 2–3 high-signal metrics
 * - Optional hero visual: inline image, custom slot, or full-viewport backdrop
 *
 * UX notes:
 * - The impact strip is the primary selling point — it should be immediately
 *   scannable by a recruiter in under 5 seconds.
 * - Metadata uses the label type scale for subdued but accessible context.
 * - Backdrop variant: when `heroBackdrop` is set, the hero breaks out of the
 *   page's content max-width to fill the entire viewport. The mockup image
 *   acts as a cinematic backdrop over a sampled gradient, with a dark
 *   bottom-up overlay holding the title block at the bottom of the viewport.
 *
 * Domain notes:
 * - Backdrop gradient is sampled via the same `/api/mockup-gradient` endpoint
 *   the case preview rows use, so a case study's hero color story matches the
 *   tile users clicked from.
 */

"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/app/lib/utils";

interface HeroMetadata {
  label: string;
  value: string;
}

interface ImpactMetric {
  value: string;
  label: string;
}

interface HeroSectionProps {
  title: string;
  subtitle: string;
  /**
   * Secondary credit lines (timeline, team, etc). Optional — for the
   * backdrop hero variant these usually move to <OverviewSection /> so
   * the cinematic frame stays focused on title + subtitle alone.
   */
  metadata?: HeroMetadata[];
  /**
   * Headline impact metrics. Rendered as a strip in the inline variant.
   * Omitted entirely in the backdrop variant — for backdrop heros, surface
   * impact via a dedicated <OverviewSection /> placed below the hero so
   * the cinematic frame stays focused on title + subtitle.
   */
  impact?: ImpactMetric[];
  /**
   * Inline hero image rendered after the title block, constrained to the
   * page's content width. Used for visuals that should sit inside the
   * editorial reading flow (e.g. the Insights preview).
   */
  heroImage?: string;
  heroImageAlt?: string;
  /**
   * Optional custom hero visual. When provided (and `heroBackdrop` is not),
   * replaces the default `heroImage` slot — used for case studies that
   * render an artifact placeholder, embedded video, or other non-image
   * hero treatment.
   */
  heroSlot?: React.ReactNode;
  /**
   * Full-viewport backdrop image path. When set, the hero takes the entire
   * browser height: the image becomes the cinematic backdrop over a
   * sampled gradient, with a dark bottom-up overlay holding the title
   * block at the bottom. Takes precedence over `heroImage` / `heroSlot`.
   */
  heroBackdrop?: string;
  heroBackdropAlt?: string;
  fillBackdrop?: boolean;
  /**
   * DOM id used by the floating table of contents to anchor the
   * "overview" jump target.
   */
  id?: string;
}

/**
 * Renders the case study hero section in either inline or backdrop mode.
 *
 * Behavior:
 * - If `heroBackdrop` is set, renders the full-viewport backdrop variant
 *   (see backdrop-mode notes below).
 * - Otherwise renders the inline variant — title block, impact strip, and
 *   optional `heroImage` / `heroSlot` stacked within the page's content
 *   max-width.
 */
export default function HeroSection({
  title,
  subtitle,
  metadata,
  impact,
  heroImage,
  heroImageAlt,
  heroSlot,
  heroBackdrop,
  heroBackdropAlt,
  fillBackdrop = false,
  id,
}: HeroSectionProps) {
  if (heroBackdrop) {
    return (
      <BackdropHero
        id={id}
        title={title}
        subtitle={subtitle}
        metadata={metadata}
        heroBackdrop={heroBackdrop}
        heroBackdropAlt={heroBackdropAlt}
        fillBackdrop={fillBackdrop}
      />
    );
  }

  return (
    <section
      id={id}
      className="flex flex-col gap-10 lg:gap-14 pt-20 scroll-mt-24 lg:scroll-mt-28"
    >
      <TitleBlock title={title} subtitle={subtitle} metadata={metadata} />
      {impact && impact.length > 0 && <ImpactStrip impact={impact} />}
      {heroSlot ? (
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
        >
          {heroSlot}
        </motion.div>
      ) : heroImage ? (
        <motion.div
          className="w-full overflow-hidden rounded-2xl lg:rounded-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
        >
          <img
            src={heroImage}
            alt={heroImageAlt || "Case study hero"}
            className="w-full h-auto"
          />
        </motion.div>
      ) : null}
    </section>
  );
}

/**
 * Renders the cinematic backdrop hero.
 *
 * Layout:
 * - Breaks out of the parent page's max-width using a w-screen + symmetric
 *   negative-margin technique (mx-[calc(50%-50vw)]) so the layout box
 *   snaps to viewport edges without triggering horizontal scroll.
 * - Sits *below* the global navbar — height is calc(100vh - navbar) on
 *   mobile and lg, so the navbar is never overlapped and the hero ends
 *   exactly at the bottom of the viewport on first paint.
 *
 * Layers (back to front):
 *   1. Sampled gradient background derived from the mockup image.
 *   2. The mockup image itself, large and biased upward.
 *   3. A dark, bottom-anchored gradient overlay that keeps text readable.
 *   4. The title + metadata block, anchored to the bottom of the viewport
 *      and aligned to the page's content max-width.
 *
 * Composition note:
 * - Headline impact metrics intentionally do NOT live in this hero. They
 *   surface in a dedicated <OverviewSection /> below, keeping the
 *   cinematic frame focused on title + subtitle.
 *
 * Behavior:
 * - Fetches the gradient on mount via the `/api/mockup-gradient` endpoint
 *   so the hero color story matches the case preview tile the user clicked
 *   from. If the request fails, the hero falls back to a flat `surface-1`
 *   background so the layout never breaks.
 */
function BackdropHero({
  id,
  title,
  subtitle,
  metadata,
  heroBackdrop,
  heroBackdropAlt,
  fillBackdrop = false,
}: {
  id?: string;
  title: string;
  subtitle: string;
  metadata?: HeroMetadata[];
  heroBackdrop: string;
  heroBackdropAlt?: string;
  fillBackdrop?: boolean;
}) {
  const [gradient, setGradient] = useState<{
    from: string;
    to: string;
  } | null>(null);

  useEffect(() => {
    /**
     * Loads gradient stops sampled from the mockup image.
     *
     * Why:
     * If the API call fails (offline dev, image missing, etc.), the hero
     * should still render with the flat fallback surface instead of
     * throwing in the browser console.
     */
    const loadGradient = async () => {
      try {
        const response = await fetch(
          `/api/mockup-gradient?image=${encodeURIComponent(heroBackdrop)}`,
        );
        if (!response.ok) {
          setGradient(null);
          return;
        }
        const data = (await response.json()) as { from: string; to: string };
        setGradient(data);
      } catch {
        setGradient(null);
      }
    };

    loadGradient();
  }, [heroBackdrop]);

  return (
    <section
      id={id}
      // Full-bleed: w-screen + symmetric negative margins snap the layout
      // box to viewport edges without depending on translate (which would
      // leave the layout box overflowing the parent and trigger horizontal
      // scroll).
      //
      // Vertical alignment: the page wrapper uses pt-20/pt-24 (80/96px)
      // to clear the navbar, but the navbar's actual visible height is
      // h-16/h-18 (64/72px) — leaving a 16/24px visible gap. The hero
      // pulls up by exactly that gap (-mt-4/-mt-6) so it sits flush
      // against the navbar's bottom edge, and uses calc(100vh - actual
      // navbar) for height so its bottom edge aligns with the bottom of
      // the viewport.
      // Portrait mobile: half the viewport so the hero doesn't dominate a
      // tall screen. Landscape mobile + all lg+ screens: full viewport minus
      // navbar for the cinematic first-paint framing.
      className={cn(
        "relative w-screen mx-[calc(50%-50vw)]",
        "-mt-4 lg:-mt-6",
        "h-[calc(50vh-4rem)]",
        "landscape:h-[calc(100vh-4rem)] lg:h-[calc(100vh-4.5rem)]",
        "overflow-hidden",
        "scroll-mt-16 lg:scroll-mt-[4.5rem] bg-surface-1",
      )}
      aria-label={title}
    >
      {/* Layer 1 — sampled gradient backdrop */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: gradient ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          backgroundImage: gradient
            ? `linear-gradient(to bottom, ${gradient.from}, ${gradient.to})`
            : undefined,
        }}
      />

      {/* Layer 2 — mockup image, biased slightly upward so the title block
          at the bottom has clean canvas to sit on. */}
      <motion.img
        src={heroBackdrop}
        alt={heroBackdropAlt || "Case study hero"}
        className={
          !fillBackdrop
            ? cn(
                "absolute top-1/2 left-1/2",
                "-translate-x-1/2 -translate-y-[58%]",
                "h-[78%] lg:h-[82%] w-auto max-w-none",
                "pointer-events-none select-none",
              )
            : cn(
                "absolute top-1/2 left-1/2 w-full h-auto max-w-none",
                "-translate-x-1/2 -translate-y-1/2",
                "pointer-events-none select-none",
              )
        }
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        draggable={false}
      />

      {/* Layer 3 — dark bottom-anchored overlay for text readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, oklch(0 0 0 / 0.92) 0%, oklch(0 0 0 / 0.72) 28%, oklch(0 0 0 / 0.48) 52%, oklch(0 0 0 / 0.18) 75%, oklch(0 0 0 / 0.08) 90%)",
        }}
      />

      {/* Layer 4 — title block anchored to the bottom of the viewport,
          aligned to the page's content max-width. */}
      {/* Title block bottom padding: compact on portrait-mobile (shorter
          hero) to keep text from being clipped, full editorial spacing on
          landscape and lg+ where the hero fills the viewport. */}
      <div className="relative h-full flex flex-col justify-end pb-6 landscape:pb-12 lg:pb-48">
        <div className="w-full max-w-240 mx-auto px-6 lg:px-8">
          <TitleBlock title={title} subtitle={subtitle} metadata={metadata} />
        </div>
      </div>
    </section>
  );
}

/**
 * Renders the title, subtitle, and metadata block shared across both
 * hero variants.
 */
function TitleBlock({
  title,
  subtitle,
  metadata,
}: {
  title: string;
  subtitle: string;
  metadata?: HeroMetadata[];
}) {
  const hasMetadata = metadata && metadata.length > 0;

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <motion.div
        className="flex flex-col gap-3 lg:gap-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      >
        <h1 className="text-3xl lg:text-7xl font-bold text-primary leading-tight">
          {title}
        </h1>
        <p className="text-headline leading-headline text-secondary max-w-3xl">
          {subtitle}
        </p>
      </motion.div>

      {hasMetadata && (
        <motion.div
          className="flex flex-wrap gap-x-8 gap-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25, ease: "easeOut" }}
        >
          {metadata.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="text-label-sm font-label font-medium uppercase tracking-label text-muted">
                {item.label}
              </span>
              <span className="text-title leading-title text-secondary">
                {item.value}
              </span>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

/**
 * Renders the impact strip — the primary selling point for scanners.
 * Shared across both hero variants so the visual treatment of the case's
 * headline metrics is identical regardless of layout.
 */
function ImpactStrip({ impact }: { impact: ImpactMetric[] }) {
  return (
    <motion.div
      className="flex flex-wrap gap-8 lg:gap-14 py-6 lg:py-8 border-y border-stroke"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
    >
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
    </motion.div>
  );
}
