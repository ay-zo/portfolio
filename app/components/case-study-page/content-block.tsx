/**
 * ContentBlock
 *
 * Purpose:
 * Flexible text content container for case study narrative blocks.
 * Supports an optional sub-heading for titled content within sections.
 *
 * UX notes:
 * - Body text uses the secondary color to maintain reading comfort on dark
 *   backgrounds while keeping contrast with headings and labels.
 * - Max-width is intentionally constrained for optimal reading line-length.
 */

"use client";

interface ContentBlockProps {
  heading?: string;
  children: React.ReactNode;
}

/**
 * Renders a text content block with optional sub-heading.
 *
 * Behavior:
 * - When heading is provided, renders it in a title-weight style
 * - Children are rendered as body-level prose
 */
export default function ContentBlock({ heading, children }: ContentBlockProps) {
  return (
    <div className="flex flex-col gap-3">
      {heading && (
        <h3 className="text-title font-semibold uppercase tracking-wide text-primary">
          {heading}
        </h3>
      )}
      <div className="text-body leading-body text-secondary max-w-3xl">
        {children}
      </div>
    </div>
  );
}
