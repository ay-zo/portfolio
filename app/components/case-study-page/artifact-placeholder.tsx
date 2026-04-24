/**
 * ArtifactPlaceholder
 *
 * Purpose:
 * Stand-in rectangle used in case studies where a real visual artifact
 * (UI screenshot, diagram, mockup) is planned but not yet attached. Lets
 * the page composition be reviewed at full fidelity while keeping a clear,
 * obvious target for later asset swap-in.
 *
 * Shows:
 * - Dashed bordered rectangle sized to a target aspect ratio
 * - Optional label inside the rectangle (artifact name or section)
 * - Optional caption beneath the rectangle (matches ImageBlock cadence)
 *
 * UX notes:
 * - The dashed border + muted surface visually signals "not real content"
 *   so reviewers don't mistake placeholders for finished artwork.
 * - Sizing mirrors ImageBlock so swapping in a real image later does not
 *   shift the surrounding layout.
 *
 * Domain notes:
 * - Intended only for in-progress case studies. Once the real artifact is
 *   ready, replace the ArtifactPlaceholder usage with an ImageBlock.
 */

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/app/lib/utils";

interface ArtifactPlaceholderProps {
  label?: string;
  caption?: string;
  /**
   * Tailwind aspect-ratio utility. Defaults to a wide editorial ratio
   * (`aspect-[16/9]`) appropriate for UI screenshots and Gantt-style views.
   * Use `aspect-[4/3]` for diagrams or `aspect-square` for compact panels.
   */
  aspect?: string;
  className?: string;
}

/**
 * Renders a dashed placeholder rectangle with optional label and caption.
 *
 * Behavior:
 * - Fades in on viewport entry to match ImageBlock motion
 * - Honors the requested aspect ratio so layout stays stable when the
 *   real artifact replaces it later
 */
export default function ArtifactPlaceholder({
  label,
  caption,
  aspect = "aspect-[16/9]",
  className,
}: ArtifactPlaceholderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className={cn("flex flex-col gap-3", className || "")}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div
        className={cn(
          "w-full flex items-center justify-center",
          "rounded-xl lg:rounded-2xl",
          "border border-dashed border-stroke",
          "bg-surface-1/30",
          aspect,
        )}
      >
        {label && (
          <span className="text-label-sm font-label uppercase tracking-label text-muted px-6 text-center">
            {label}
          </span>
        )}
      </div>
      {caption && (
        <p className="text-label-sm font-label text-muted text-center">
          {caption}
        </p>
      )}
    </motion.div>
  );
}
