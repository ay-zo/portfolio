/**
 * PasswordModal
 *
 * Purpose:
 * Frosted-glass modal that gates entry to a password-protected case study.
 * Owns the entire interaction arc — from emergence over the home page,
 * through validation, through the seamless fade-through into the gated
 * case study page.
 *
 * Shows:
 * - Frosted backdrop that dims and blurs the home page underneath
 * - Centered card with title, descriptive copy, password input, submit
 *   button, and an inline error slot above the input
 * - Cinematic "wash" overlay that takes over after a successful unlock
 *   so the navigation into the case study reads as one continuous motion
 *
 * Data dependencies:
 * - POST /api/case-password — validates the submitted password and issues
 *   the per-slug HMAC unlock cookie used by middleware
 *
 * UX notes:
 * - Backdrop fades in (~250ms) + panel lifts up (y: 12 → 0) so the modal
 *   feels like it emerges from the card rather than popping in.
 * - Input gains a brand-tinted focus glow to give micro-feedback while
 *   typing, but stays understated so the password entry never becomes
 *   the visual center of gravity.
 * - On success we run a three-beat reveal: validation freeze → backdrop
 *   intensifies into a full-screen background-coloured wash → navigate.
 *   The destination case-study page then plays its own fade-in, which
 *   reads as the wash dissolving rather than a hard route change.
 * - Escape and backdrop click both dismiss the modal — except while
 *   unlocking, when input is locked to prevent mid-flight cancellation.
 */

"use client";

import { cn } from "@/app/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Lock, Check, X, EyeOff, Eye } from "lucide-react";

interface PasswordModalProps {
  open: boolean;
  onClose: () => void;
  slug: string;
  destination: string;
  caseTitle?: string;
}

/**
 * Internal phases that drive the modal's choreography.
 *
 * Why:
 * The success path has multiple beats that need to be timed against each
 * other (validation → wash expansion → navigation). A typed phase keeps
 * those transitions explicit instead of leaning on chained timeouts.
 */
type Phase = "idle" | "validating" | "unlocking" | "navigating";

const BACKDROP_FADE_MS = 250;
const PANEL_LIFT_MS = 280;
const WASH_FADE_MS = 420;

export default function PasswordModal({
  open,
  onClose,
  slug,
  destination,
  caseTitle,
}: PasswordModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [showWash, setShowWash] = useState(false);
  const isSubmitting =
    phase === "validating" || phase === "unlocking" || phase === "navigating";
  const isCloseLocked = phase === "unlocking" || phase === "navigating";

  const [showPassword, setShowPassword] = useState(false);

  /**
   * Reset state whenever the modal is opened so a previous wrong-password
   * attempt does not bleed into the next session.
   *
   * Also prefetches the destination so that — by the time the user
   * unlocks — the case-study page is already in the cache and the wash
   * → page-reveal handoff feels instant rather than blocking on a route
   * compile.
   */
  useEffect(() => {
    if (open) return;
    setPassword("");
    setError(null);
    setPhase("idle");
    setShowWash(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    router.prefetch(destination);
  }, [open, destination, router]);

  /**
   * Autofocus the input one frame after the panel mounts so the entry
   * animation is not interrupted by the focus ring jumping in mid-motion.
   */
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.clearTimeout(t);
  }, [open]);

  /**
   * Lock body scroll while the modal is open so the page underneath does
   * not drift if the user tries to scroll on an autofill prompt.
   */
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  /**
   * Escape closes the modal — but only when we are not mid-unlock, so
   * users cannot accidentally cancel a successful navigation in flight.
   */
  useEffect(() => {
    if (!open) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (isCloseLocked) return;
      onClose();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [open, onClose, isCloseLocked]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (phase !== "idle") return;
      if (!password.trim()) {
        setError("Enter the password to continue.");
        return;
      }

      setError(null);
      setPhase("validating");

      try {
        const response = await fetch("/api/case-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password, slug }),
        });

        if (!response.ok) {
          const data = (await response.json().catch(() => ({
            error: "Incorrect password. Please try again.",
          }))) as {
            error?: string;
          };
          setError(data.error || "Incorrect password. Please try again.");
          setPhase("idle");
          return;
        }

        /**
         * Three-beat reveal:
         * 1) Hold validation state briefly (anticipation)
         * 2) Switch to unlocking → backdrop swells into the wash
         * 3) Push the route once the wash has covered the screen
         */
        setPhase("unlocking");
        setShowWash(true);
        await wait(WASH_FADE_MS);
        setPhase("navigating");
        // Use location.assign instead of router.push so the browser commits
        // the Set-Cookie header from the unlock API before the proxy middleware
        // checks for the cookie on the case-study route.
        window.location.assign(destination);
      } catch {
        setError("Something went wrong. Try again in a moment.");
        setPhase("idle");
      }
    },
    [destination, password, phase, router, slug],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="case-password-modal"
          className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: BACKDROP_FADE_MS / 1000, ease: "easeOut" }}
          aria-modal="true"
          role="dialog"
          aria-labelledby="case-password-title"
        >
          {/* Frosted backdrop — dims and blurs the home page beneath.
              Has its own opacity animation independent of the parent wrapper
              so fast open/close/reopen cycles never leave the backdrop missing
              while the panel is visible. */}
          <motion.div
            className="absolute inset-0 bg-background/55 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: BACKDROP_FADE_MS / 1000, ease: "easeOut" }}
            onClick={() => {
              if (!isCloseLocked) onClose();
            }}
          />

          {/* Modal panel — emerges with a small upward lift */}
          <motion.div
            className={cn(
              "relative w-full max-w-lg",
              "rounded-3xl corner-smoothing-[0.6]",
              "bg-surface-1/85 border border-stroke shadow-2xl",
              "px-6 py-7 lg:px-8 lg:pt-6 lg:pb-8",
              "flex flex-col gap-8",
            )}
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{
              opacity: phase === "unlocking" || phase === "navigating" ? 0 : 1,
              y: phase === "unlocking" || phase === "navigating" ? -6 : 0,
              scale: phase === "unlocking" || phase === "navigating" ? 0.99 : 1,
            }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{
              duration: PANEL_LIFT_MS / 1000,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (!isCloseLocked) onClose();
              }}
              disabled={isCloseLocked}
              aria-label="Close"
              className={cn(
                "absolute top-5.5 right-6 text-muted hover:text-primary transition-colors",
                "disabled:opacity-30 disabled:pointer-events-none",
              )}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col gap-6">
              <div className="flex flex-row items-center gap-2 text-brand-primary-muted">
                <Lock className="w-3.5 h-3.5" />
                <span className="text-label-sm font-label uppercase tracking-label">
                  Password protected
                </span>
              </div>
              <h3
                id="case-password-title"
                className="text-headline leading-headline font-semibold text-primary"
              >
                View the case study
              </h3>
              <p className="text-body leading-body text-secondary">
                This case study is shared privately to protect the
                confidentiality of the work.
              </p>
              <p className="text-body leading-body text-secondary">
                If you have the password, enter it below to continue. Otherwise,
                please contact me for access.
              </p>
            </div>

            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
              <AnimatePresence>
                {error && (
                  <motion.p
                    key="case-password-error"
                    role="alert"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="text-label-lg lg:text-label-sm font-label text-error"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="flex items-stretch gap-2">
                <div
                  className={cn(
                    "relative group flex-1 rounded-xl corner-smoothing-[0.6]",
                    "bg-surface-2/60 border transition-colors duration-200",
                    error
                      ? "border-brand-primary-muted/60"
                      : "border-stroke focus-within:border-brand-primary-muted/70",
                  )}
                >
                  <div
                    aria-hidden
                    className={cn(
                      "absolute inset-0 rounded-xl pointer-events-none",
                      "transition-opacity duration-300",
                      "opacity-0 group-focus-within:opacity-100",
                      "shadow-[0_0_0_3px_oklch(from_var(--color-brand-primary)_l_c_h/0.18)]",
                    )}
                  />
                  <input
                    ref={inputRef}
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isSubmitting}
                    autoComplete="current-password"
                    placeholder="Enter password"
                    className={cn(
                      "relative w-full bg-transparent outline-none",
                      "px-3 py-2 text-body leading-body text-primary",
                      "placeholder:text-muted",
                      "disabled:opacity-50",
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label="Unlock case study"
                  className={cn(
                    "shrink-0 rounded-xl corner-smoothing-[0.6]",
                    "bg-brand-primary text-inverted",
                    "px-3 min-w-10 flex items-center justify-center",
                    "transition-all duration-200",
                    "hover:brightness-80 active:brightness-95",
                    "disabled:opacity-70 disabled:cursor-not-allowed",
                  )}
                >
                  {phase === "idle" && <ArrowRight className="w-4 h-4" />}
                  {phase === "validating" && (
                    <span className="text-label-sm font-label uppercase tracking-label">
                      ...
                    </span>
                  )}
                  {(phase === "unlocking" || phase === "navigating") && (
                    <Check className="w-4 h-4" />
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/*
           * Cinematic wash — solid background-coloured layer that fades in
           * after a successful unlock. Because both the home page and the
           * case study page sit on bg-background, the wash carries the
           * viewer through the route change without a perceptible flash.
           */}
          <motion.div
            className="absolute inset-0 bg-background pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: showWash ? 1 : 0 }}
            transition={{ duration: WASH_FADE_MS / 1000, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Promise-based delay used to sequence the success choreography.
 *
 * Why:
 * Keeping the timing inline with the async submit handler is easier to
 * reason about than chained setTimeouts and avoids leaking timers if the
 * component unmounts mid-flow.
 */
function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}
