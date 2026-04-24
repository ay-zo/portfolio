/**
 * ImageBlock
 *
 * Purpose:
 * Displays case study visuals — mockups, diagrams, UI screenshots, or research
 * artifacts — with consistent styling and optional captions.
 *
 * Shows:
 * - Single image or side-by-side image pair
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
   * `"110%"`, `"120%"`, `"80vw"`, or an absolute like `"900px"`.
   * Values wider than 100% are auto-centered so the overflow is
   * symmetrical on both sides.
   */
  width?: string;
  className?: string;
}

/**
 * Renders one or two images with optional caption.
 *
 * Behavior:
 * - Single string src: renders one full-width image
 * - Array src: renders images side by side on desktop, stacked on mobile
 * - Fades in on viewport entry
 * - When `width` exceeds 100%, the block centers itself via negative
 *   auto-margins so the overhang is even on both sides.
 */
export default function ImageBlock({
  src,
  alt,
  caption,
  width,
  className,
}: ImageBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const sources = Array.isArray(src) ? src : [src];
  const alts = Array.isArray(alt) ? alt : [alt];
  const isSideBySide = sources.length > 1;

  const hasCustomWidth = !!width && width !== "100%";

  return (
    <motion.div
      ref={ref}
      className={cn("flex flex-col gap-3", className || "")}
      // Symmetric negative margins pull the block equally left and right
      // when the width exceeds the parent column, keeping it centered.
      // calc((100% - width) / 2) is negative when width > 100%.
      style={
        hasCustomWidth
          ? {
              width,
              maxWidth: "100vw",
              marginLeft: `calc((100% - ${width}) / 2)`,
              marginRight: `calc((100% - ${width}) / 2)`,
            }
          : undefined
      }
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div
        className={cn(
          "flex items-center gap-6",
          isSideBySide ? "flex-col lg:flex-row" : "flex-col",
        )}
      >
        {sources.map((s, i) => (
          <img
            key={i}
            src={s}
            alt={alts[i] || "Case study visual"}
            className={cn(
              "rounded-xl lg:rounded-2xl w-full h-auto object-contain",
              isSideBySide ? "lg:w-1/2" : "",
            )}
          />
        ))}
      </div>
      {caption && (
        <p className="text-label-sm font-label font-medium text-muted text-center">
          {caption}
        </p>
      )}
    </motion.div>
  );
}
