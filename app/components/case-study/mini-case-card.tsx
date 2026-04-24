/**
 * MiniCaseCard
 *
 * Purpose:
 * Compact case-study card for the "Older work" section. Shows a mockup
 * background image with a gradient overlay and reveals additional context
 * (title, tag, year) on hover.
 *
 * Shows:
 * - Mockup image as background (gradient-sampled from the API)
 * - Dark gradient overlay for text contrast
 * - Case ID headline (always visible)
 * - Title, first tag, and year (revealed on hover)
 * - CTA button (always visible)
 *
 * Data dependencies:
 * - `/api/mockup-gradient` — provides dominant-color gradient for the background
 *
 * UX notes:
 * - Hover enlarges the card slightly and deepens its shadow to provide
 *   affordance and focus.
 * - Title slides up from below the ID on hover for progressive disclosure;
 *   keeps resting state clean and scannable.
 * - Tag and year are pinned top-right, visible only on hover to avoid clutter
 *   at the compact size.
 */

"use client";

import { cn } from "@/app/lib/utils";
import { useEffect, useState } from "react";
import CaseButton from "./case-button";
import type { CaseStatus } from "@/app/hooks/types";

interface MiniCaseCardProps {
  id: string;
  title: string;
  tags: string[];
  year: string;
  caseSummary: string;
  status: CaseStatus;
  className?: string;
  fillBackground?: boolean;
}

/**
 * CTA copy per status. Mirrors DescriptionCard so the affordance reads
 * the same in both the large rows and the mini cards.
 */
const CTA_LABEL_BY_STATUS: Record<CaseStatus, string> = {
  public: "View Case Study",
  confidential: "Contact me",
  "password-protected": "Enter password",
};

export default function MiniCaseCard({
  id,
  title,
  tags,
  year,
  status,
  className,
  fillBackground = false,
}: MiniCaseCardProps) {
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
        "group w-full h-full relative rounded-2xl corner-smoothing-[0.6] overflow-hidden",
        "transition-all duration-300 ease-out",
        "hover:scale-[1.02] hover:shadow-lg",
        className || "",
      )}
    >
      {/* Background image — fills the card, sits behind gradient overlays */}
      {!fillBackground ? (
        <img
          src={`/image/case-mockup/${id}.png`}
          alt={id}
          className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4/5 h-full object-contain z-10"
        />
      ) : (
        <img
          src={`/image/case-mockup/${id}.png`}
          alt={id}
          className="absolute w-full h-full object-cover z-10"
        />
      )}

      {/* Gradient overlay — darkens bottom for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: gradient
            ? `linear-gradient(to bottom, ${gradient.from}, ${gradient.to})`
            : undefined,
        }}
      />

      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 to-transparent from-0% to-60%" />

      {/* Tag + Year badge — top-right, visible on hover */}
      <div
        className={cn(
          "absolute top-3 right-3 z-20",
          "flex flex-row items-center gap-2",
          "px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm",
          "text-label-sm font-label font-medium text-secondary uppercase tracking-wide",
        )}
      >
        <span>{tags[0]}</span>
        <span className="w-1 h-1 rounded-full bg-current" />
        <span>{year}</span>
      </div>

      {/* Bottom content — ID headline, title (hover), and CTA */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-4 z-20 w-full px-6 py-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-1">
          <p className="text-primary text-headline leading-headline font-semibold uppercase">
            {id}
          </p>
          {/* Title — slides in and fades on hover */}
          <p
            className={cn(
              "text-label-lg leading-label-lg font-label text-secondary",
              "max-h-0 opacity-0 group-hover:max-h-16 group-hover:opacity-100",
              "transition-all duration-400 ease-out overflow-hidden",
            )}
          >
            {title}
          </p>
        </div>
        <div className="flex justify-center">
          <CaseButton
            label={CTA_LABEL_BY_STATUS[status]}
            href={`/case-studies/${id}`}
            status={status}
            slug={id}
            caseTitle={title}
          />
        </div>
      </div>
    </div>
  );
}
