/**
 * CaseButton
 *
 * Purpose:
 * Single CTA used by both the large home-page case rows and the compact
 * "older work" mini-cards. Renders a different glyph and behavior for each
 * publishable status.
 *
 * Shows:
 * - Public: forward-arrow CTA that pushes the case-study route
 * - Confidential: lock CTA that opens an email contact
 * - Password-protected: lock CTA that opens the inline password modal,
 *   which then orchestrates the seamless transition into the case study
 *
 * Domain notes:
 * - The cookie + middleware that gate the case-study route are issued by
 *   the password modal, not this button. This component only owns the
 *   surface that triggers it.
 */

"use client";

import { cn } from "@/app/lib/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, ArrowRight } from "lucide-react";
import type { CaseStatus } from "@/app/hooks/types";
import PasswordModal from "./password-modal";

interface CaseButtonProps {
  label: string;
  href: string;
  status: CaseStatus;
  /** Slug used to namespace the unlock cookie when status is password-protected. */
  slug?: string;
  /** Title surfaced in the modal header for password-protected cases. */
  caseTitle?: string;
}

/**
 * Renders the case CTA for a given publishable status.
 *
 * Behavior:
 * - Public: route push via next/navigation router
 * - Confidential: opens the user's mail client to start a contact request
 * - Password-protected: opens the password modal; the modal owns the
 *   server validation and post-success navigation
 *
 * Notes:
 * - The visible label respects the prop, but password-protected callsites
 *   should pass "Enter password" so the affordance reads correctly.
 */
export default function CaseButton({
  label,
  href,
  status,
  slug,
  caseTitle,
}: CaseButtonProps) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = () => {
    if (status === "confidential") {
      window.location.href = "mailto:andyzhuo101@gmail.com";
      return;
    }

    if (status === "password-protected") {
      setIsModalOpen(true);
      return;
    }

    router.push(href);
  };

  const buttonClass = cn(
    "relative group text-headline lg:text-label-lg uppercase tracking-wide text-secondary flex items-center gap-3 lg:gap-2 hover:text-primary transition-all duration-300 cursor-pointer",
    "after:absolute after:left-0 after:-bottom-[8px] after:h-[2px] after:w-full",
    "after:origin-left after:scale-x-0",
    "after:bg-brand-primary",
    "after:transition-transform after:duration-300 after:ease-out",
    "hover:after:scale-x-100",
  );

  /**
   * Lock-leading CTAs share their structure across confidential and
   * password-protected statuses — the only difference is what handleClick
   * does. Keeping the markup unified prevents accidental visual drift
   * between the two locked affordances.
   */
  const showsLock =
    status === "confidential" || status === "password-protected";

  return (
    <>
      {showsLock ? (
        <button className={buttonClass} onClick={handleClick}>
          <Lock className="lg:w-3.5 lg:h-3.5 w-5 h-5" />
          <span>{label}</span>
          {status === "password-protected" && (
            <ArrowRight className="lg:w-3.5 lg:h-3.5 w-5 h-5" />
          )}
        </button>
      ) : (
        <button className={buttonClass} onClick={handleClick}>
          <span>{label}</span>
          <ArrowRight className="lg:w-3.5 lg:h-3.5 w-5 h-5" />
        </button>
      )}

      {status === "password-protected" && slug && (
        <PasswordModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          slug={slug}
          destination={href}
          caseTitle={caseTitle}
        />
      )}
    </>
  );
}
