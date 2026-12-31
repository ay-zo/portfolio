/**
 * Mockup
 *
 * Purpose:
 * Displays a case-study mockup image over a gradient background sampled
 * from the image's dominant colors.
 *
 * UX notes:
 * - Desktop / landscape mobile: image is offset toward the inner edge of the
 *   row (direction set by `align`) for a perspective feel.
 * - Portrait mobile: image is centered both horizontally and vertically at
 *   85% of the container height so it fits the narrower 1/3-height slot.
 * - The lock-icon confidentiality disclaimer is rendered only when
 *   `confidentialVisuals` is true. Cases whose visuals are publishable as-is
 *   (e.g. insights) opt out so the tile stays clean.
 */

"use client";

import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/app/lib/utils";

interface MockupProps {
  className?: string;
  id: string;
  align: "left" | "right";
  /**
   * Whether to render the "visuals adapted for confidentiality" disclaimer
   * pinned to the bottom of the mockup. Defaults to true so any new tile
   * fails closed toward the safe (sanitized) framing.
   */
  confidentialVisuals?: boolean;
  /** "cover" fills the tile edge to edge, for non-device visuals. */
  fit?: "device" | "cover";
}

export default function Mockup({
  className,
  id,
  align,
  confidentialVisuals = true,
  fit = "device",
}: MockupProps) {
  const [gradient, setGradient] = useState<{
    from: string;
    to: string;
  } | null>(null);

  useEffect(() => {
    /**
     * Loads gradient colors sampled from the mockup image.
     *
     * Why:
     * If the image or API response is temporarily unavailable, the card should
     * still render with its fallback background instead of throwing in the
     * browser console.
     */
    const loadGradient = async () => {
      try {
        const response = await fetch(
          `/api/mockup-gradient?image=/image/case-mockup/${id}.png`,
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
  }, [id]);

  return (
    <div
      className={cn(
        "relative h-full overflow-hidden rounded-3xl corner-smoothing-[0.6]",
        className || "",
      )}
      style={{
        backgroundImage: gradient
          ? `linear-gradient(to bottom, ${gradient.from}, ${gradient.to})`
          : undefined,
      }}
    >
      <img
        src={`/image/case-mockup/${id}.png`}
        alt={id}
        className={cn(
          "absolute",
          fit === "cover"
            ? "inset-0 h-full w-full object-cover"
            : cn(
                "portrait:max-lg:left-1/2 portrait:max-lg:top-1/2 portrait:max-lg:-translate-x-1/2 portrait:max-lg:-translate-y-1/2 portrait:max-lg:h-[85%] portrait:max-lg:w-auto",
                "landscape:top-1/2 landscape:-translate-y-1/2 landscape:h-150",
                "lg:top-1/2 lg:-translate-y-1/2 lg:h-150",
                align === "left"
                  ? "landscape:-right-1/8 lg:-right-1/8"
                  : "landscape:-left-1/8 lg:-left-1/8",
              ),
        )}
      />
      {confidentialVisuals && (
        <div
          className={cn(
            "flex flex-row items-center gap-2 absolute text-muted text-label-sm tracking-wide whitespace-nowrap",

            // Mobile → centered
            "portrait:max-lg:bottom-1 portrait:max-lg:left-1/2 portrait:max-lg:-translate-x-1/2 portrait:max-lg:text-center",

            // Desktop → edge aligned
            "bottom-3",
            align === "left" ? "lg:left-6" : "lg:right-6",
          )}
        >
          <Lock className="w-3 h-3 text-muted" />
          <p>Product visuals adapted to protect client confidentiality.</p>
        </div>
      )}
    </div>
  );
}
