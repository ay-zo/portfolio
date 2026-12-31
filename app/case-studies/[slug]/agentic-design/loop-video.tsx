"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface LoopVideoProps {
  poster: string;
  mp4: string;
  alt: string;
  className?: string;
}

export default function LoopVideo({
  poster,
  mp4,
  alt,
  className = "",
}: LoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(videoRef, { amount: 0.25 });
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!inView || reduceMotion) {
      video.pause();
      return;
    }
    // play() rejects when a pause lands before the first frame; nothing to recover.
    video.play().catch(() => {});
  }, [inView, reduceMotion]);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={alt}
      className={`block object-cover ${className}`}
    >
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
