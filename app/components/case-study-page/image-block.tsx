/**
 * ImageBlock
 *
 * Purpose:
 * Displays case study visuals — mockups, diagrams, UI screenshots, or research
 * artifacts — with consistent styling and optional captions.
 *
 * Shows:
 * - Single image, or N images laid out side-by-side (2, 3, or more)
 * - Optional caption below the image(s)
 *
 * UX notes:
 * - By default images fill the prose column width. Use the `width` prop to
 *   let a visual break wider than the surrounding content (e.g. `"115%"`)
 *   for emphasis — the block is centered so the overflow is symmetrical.
 * - Side-by-side mode is responsive: stacks on mobile, splits on desktop.
 * - Scroll-triggered reveal keeps images from appearing before the user
 *   reaches them, maintaining the progressive narrative feel.
 */

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/app/lib/utils";

interface ImageBlockProps {
  src: string | string[];
  alt: string | string[];
  caption?: string;
  /**
   * Width of the image container relative to the parent prose column.
   * Accepts any CSS width value — `"100%"` (default, flush with prose),
   * `"50%"` (narrower than the column), `"115%"` (intentional bleed),
   * `"80vw"`, or an absolute like `"900px"`.
   *
   * Centering is automatic for any width value:
   * - Narrower than 100% → the row sits centered inside the prose column.
   * - Wider than 100%   → the row overflows symmetrically (equal bleed
   *   on both sides) because the wrapper centers it by midpoint.
   */
  width?: string;
  className?: string;
  elevateUI?: boolean;
}

/**
 * Renders one or more images with an optional caption.
 *
 * Behavior:
 * - Single string src: renders one full-width image
 * - Array src: renders images side by side on desktop, stacked on mobile.
 *   Each image takes an equal share of the row, so 2, 3, or more images
 *   remain centered together inside the configured `width`.
 * - Fades in on viewport entry
 * - When `width` exceeds 100%, the block centers itself via the outer
 *   flex wrapper so the overhang is even on both sides.
 */
export default function ImageBlock({
  src,
  alt,
  caption,
  width,
  className,
  elevateUI = false,
}: ImageBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const sources = Array.isArray(src) ? src : [src];
  const alts = Array.isArray(alt) ? alt : [alt];
  const isSideBySide = sources.length > 1;

  const hasCustomWidth = !!width && width !== "100%";

  // Centering strategy: the outer wrapper is always full-width with
  // `items-center`, and the explicit `width` lives on the inner row.
  // The flex parent's cross-axis alignment then handles both regimes:
  //   - width <= 100%: inner row is narrower than the wrapper and is
  //     centered horizontally inside it.
  //   - width >  100%: inner row is wider than the wrapper and overflows
  //     symmetrically (because `items-center` aligns by midpoint, equal
  //     overflow on both sides is automatic — no negative margins needed).
  //
  // This avoids relying on `margin: auto` inside an outer flex column,
  // which is spec-correct in theory but interacts badly with replaced
  // children (images), `align-items: stretch`, and motion wrappers in
  // practice — auto margins were silently resolving to 0 and pushing
  // the block off-center.

  return (
    <motion.div
      ref={ref}
      className={cn("flex flex-col items-center gap-3 w-full", className || "")}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div
        style={
          hasCustomWidth
            ? { width, maxWidth: "100vw" }
            : undefined
        }
        className={cn(
          "flex items-center gap-6",
          isSideBySide ? "flex-col lg:flex-row" : "flex-col",
          hasCustomWidth ? "" : "w-full",
        )}
      >
        {sources.map((s, i) => (
          <img
            key={i}
            src={s}
            alt={alts[i] || "Case study visual"}
            className={cn(
              "rounded-xl lg:rounded-2xl w-full h-auto object-contain",
              // Side-by-side mode: each image takes an equal share of the row
              // regardless of count (2, 3, 4+). Using `flex-1 + min-w-0`
              // instead of a hardcoded `w-1/2` is what makes 3+ images stay
              // centered — `w-1/2` would give a 150% intrinsic basis for 3
              // images and force them to overflow the row to the right.
              isSideBySide ? "lg:flex-1 lg:min-w-0" : "",
              elevateUI ? "shadow-lg border border-stroke rounded-lg" : "",
            )}
          />
        ))}
      </div>
      {caption && (
        <p className="text-label-sm font-label font-medium text-muted text-center w-full">
          {caption}
        </p>
      )}
    </motion.div>
  );
}
