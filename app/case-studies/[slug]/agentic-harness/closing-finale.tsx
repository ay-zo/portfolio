"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { LoopVisual } from "./content";
import LoopVideo from "./loop-video";

// The clip's backdrop is not the page background, so all four edges dissolve.
const EDGE_FADE =
  "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent),linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] [mask-composite:intersect]";

// Capped by viewport height so the pinned frame never outgrows the screen.
const VIDEO_FRAME = `aspect-video w-full max-lg:w-screen lg:w-5/6 lg:max-w-[140svh] ${EDGE_FADE}`;

const CLOSING_TYPE =
  "px-6 text-3xl leading-tight font-medium tracking-tight text-balance text-primary lg:max-w-5xl lg:px-12 lg:text-center lg:text-5xl";

interface ClosingFinaleProps {
  visual: LoopVisual;
  closing: string;
}

export default function ClosingFinale({ visual, closing }: ClosingFinaleProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  // Not useScroll({ target }): its accelerated timeline runs backwards for a stage taller than the viewport.
  const { scrollY } = useScroll();
  const pinned = useTransform(scrollY, () => {
    const stage = stageRef.current;
    if (!stage) return 0;
    const { top, height } = stage.getBoundingClientRect();
    const travel = height - window.innerHeight;
    return travel > 0 ? Math.min(1, Math.max(0, -top / travel)) : 0;
  });
  const videoOpacity = useTransform(pinned, [0.1, 0.45], [1, 0.2]);
  const lineOpacity = useTransform(pinned, [0.25, 0.6], [0, 1]);
  const lineY = useTransform(pinned, [0.25, 0.6], [24, 0]);

  return (
    // Reduced motion is handled in CSS, not a JS branch, so server and client render one tree.
    <div ref={stageRef} className="relative h-[220svh] motion-reduce:h-auto">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center gap-8 overflow-hidden motion-reduce:static motion-reduce:h-auto">
        <motion.div
          style={{ opacity: videoOpacity }}
          className="flex w-full justify-center motion-reduce:opacity-20!"
        >
          <LoopVideo {...visual} className={VIDEO_FRAME} />
        </motion.div>
        <div className="flex justify-center lg:absolute lg:inset-0 lg:items-center">
          <motion.p
            style={{ opacity: lineOpacity, y: lineY }}
            className={`${CLOSING_TYPE} motion-reduce:transform-none! motion-reduce:opacity-100!`}
          >
            {closing}
          </motion.p>
        </div>
      </div>
    </div>
  );
}
