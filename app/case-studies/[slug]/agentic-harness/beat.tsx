"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { BeatVisual, Passage as PassageContent } from "./content";

const ENTER_SECONDS = 0.4;
const DECELERATE = [0, 0, 0.2, 1] as const;

export const GRID =
  "grid w-full grid-cols-1 gap-y-6 px-6 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0 lg:px-12";

export const READING_COLUMN = "lg:col-span-6 lg:col-start-4";

export const LEAD_TYPE =
  "text-headline leading-headline font-medium text-balance text-primary";

export const BODY_TYPE = "text-title leading-title text-pretty text-secondary";

interface RevealProps {
  className?: string;
  children: ReactNode;
}

// The hidden state is identical on server and client so hydration cannot
// strand a beat at opacity 0; reduced motion only removes the duration.
export function Reveal({ className, children }: RevealProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion ? 0 : ENTER_SECONDS,
        ease: DECELERATE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PassageProps {
  passage: PassageContent;
  className?: string;
}

export function Passage({ passage, className = READING_COLUMN }: PassageProps) {
  return (
    <div className={`flex min-w-0 flex-col gap-3 ${className}`}>
      <p className={LEAD_TYPE}>{passage.lead}</p>
      {passage.body && (
        <div className="flex flex-col gap-4">
          {[passage.body].flat().map((paragraph) => (
            <p key={paragraph} className={BODY_TYPE}>
              {paragraph}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

// Each sentence takes its own line, set against opposite edges of the grid.
export function SpreadLine({ children }: { children: string }) {
  const [setup, payoff] = children.match(/[^.]+\./g) ?? [children];

  return (
    <p className="flex flex-col gap-1 text-4xl leading-tight font-medium tracking-tight text-balance lg:col-span-12 lg:gap-3 lg:text-8xl lg:leading-none">
      <span className="text-secondary">{setup.trim()}</span>
      {payoff && (
        <span className="self-end text-right text-primary">
          {payoff.trim()}
        </span>
      )}
    </p>
  );
}

const PLATE_SHAPE = {
  strip: "aspect-square w-full lg:aspect-[7/2]",
} as const;

const PLATE_SIZES = {
  strip: "(max-width: 1023px) 360vw, 100vw",
} as const;

interface PlateProps {
  shape: keyof typeof PLATE_SHAPE;
  visual?: BeatVisual;
}

export function Plate({ shape, visual }: PlateProps) {
  return (
    <div
      aria-hidden={visual ? undefined : true}
      className={`relative overflow-hidden ${PLATE_SHAPE[shape]}`}
    >
      {visual && (
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          sizes={PLATE_SIZES[shape]}
          className="object-cover"
        />
      )}
    </div>
  );
}
