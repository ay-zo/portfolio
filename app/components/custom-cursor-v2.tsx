"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useState } from "react";

export default function AuroraCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const cursorX = useSpring(mouseX, { stiffness: 700, damping: 45 });
  const cursorY = useSpring(mouseY, { stiffness: 700, damping: 45 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'button, a, [role="button"], input, textarea, select, summary, label, [data-cursor-ring="true"]',
      );

      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleLeave = () => {
      setIsVisible(false);
      setIsHoveringInteractive(false);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: isVisible ? 1 : 0,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] transition-opacity duration-300 mix-blend-color-dodge"
      >
        <motion.div
          className="h-20 w-20"
          style={{
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle, oklch(from var(--color-brand-primary) l c h / 0.34) 0%, oklch(from var(--color-brand-secondary) l c h / 0.18) 38%, oklch(from var(--color-brand-primary) l c h / 0.06) 62%, transparent 78%)",
            filter: "blur(18px)",
          }}
          animate={{
            scale: [0.94, 1.06, 0.94],
            opacity: [0.42, 0.72, 0.42],
          }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: isVisible ? 1 : 0,
          scale: isHoveringInteractive ? 1.05 : 1,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-200"
      >
        <div className="relative">
          <motion.svg
            className="absolute left-0 top-0 overflow-visible"
            width="44"
            height="44"
            viewBox="0 0 44 44"
            initial={false}
            animate={{
              opacity: isHoveringInteractive ? 1 : 0,
              scale: isHoveringInteractive ? 1 : 0.92,
            }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            style={{
              x: -22,
              y: -22,
            }}
          >
            <motion.circle
              cx="22"
              cy="22"
              r="16"
              fill="oklch(from var(--color-brand-primary) l c h / 0.08)"
              stroke="oklch(from var(--color-brand-primary) l c h / 0.95)"
              strokeWidth="1.75"
              initial={false}
              animate={{
                pathLength: isHoveringInteractive ? 1 : 0,
              }}
              transition={{
                duration: 0.35,
                ease: "easeInOut",
              }}
              style={{
                filter:
                  "drop-shadow(0 0 4px oklch(from var(--color-brand-primary) l c h / 0.6)) drop-shadow(0 0 10px oklch(from var(--color-brand-secondary) l c h / 0.3))",
                rotate: -90,
                transformOrigin: "50% 50%",
              }}
            />
          </motion.svg>

          <motion.svg
            width="24"
            height="24"
            viewBox="0 0 98.03 102.84"
            className="block overflow-visible"
            style={{
              x: -12,
              y: -12,
              filter: isHoveringInteractive
                ? "drop-shadow(0 0 6px oklch(from var(--color-brand-primary) l c h / 0.38)) drop-shadow(0 0 14px oklch(from var(--color-brand-secondary) l c h / 0.22))"
                : "drop-shadow(0 0 4px oklch(from var(--color-brand-primary) l c h / 0.22))",
            }}
          >
            <defs>
              <linearGradient id="cursor-fill" x1="0" y1="0" x2="1" y2="1">
                <stop
                  offset="0%"
                  stopColor="oklch(from var(--color-brand-primary) l c h / 0.28)"
                />
                <stop
                  offset="100%"
                  stopColor="oklch(from var(--color-brand-secondary) l c h / 0.14)"
                />
              </linearGradient>

              <linearGradient id="cursor-stroke" x1="0" y1="0" x2="1" y2="1">
                <stop
                  offset="0%"
                  stopColor="oklch(from var(--color-brand-primary) l c h / 0.95)"
                />
                <stop
                  offset="100%"
                  stopColor="oklch(from var(--color-brand-secondary) l c h / 0.72)"
                />
              </linearGradient>

              <radialGradient id="cursor-highlight" cx="28%" cy="22%" r="75%">
                <stop
                  offset="0%"
                  stopColor="oklch(from var(--color-brand-primary) l c h / 0.24)"
                />
                <stop offset="72%" stopColor="transparent" />
              </radialGradient>
            </defs>

            <path
              d="M98.03,45.47l-.23.2-52.08,6.02-12.33,50.96-.23.2L0,0l98.03,45.47Z"
              fill="url(#cursor-fill)"
            />

            <path
              d="M98.03,45.47l-.23.2-52.08,6.02-12.33,50.96-.23.2L0,0l98.03,45.47Z"
              fill="url(#cursor-highlight)"
              style={{ mixBlendMode: "screen" }}
            />

            <motion.path
              d="M98.03,45.47l-.23.2-52.08,6.02-12.33,50.96-.23.2L0,0l98.03,45.47Z"
              fill="none"
              stroke="url(#cursor-stroke)"
              strokeWidth="5"
              strokeLinejoin="round"
              animate={{
                opacity: isHoveringInteractive ? 1 : 0.92,
              }}
              transition={{ duration: 0.2 }}
            />

            <motion.path
              d="M79.5 43.5L15.5 13.8L37.2 81L47.2 47.3L79.5 43.5Z"
              fill="none"
              stroke="oklch(from var(--color-brand-primary) l c h / 0.42)"
              strokeWidth="3"
              strokeLinejoin="round"
              animate={{
                opacity: isHoveringInteractive ? 0.85 : 0.48,
              }}
              transition={{ duration: 0.2 }}
            />
          </motion.svg>
        </div>
      </motion.div>
    </>
  );
}
