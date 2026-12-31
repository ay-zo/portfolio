"use client";

import { useEffect, useState } from "react";

const SAMPLE_HEIGHT = 96;
const OPAQUE_ALPHA = 40;
const MIN_COVERAGE = 0.02;

export interface ArtExtent {
  /** How far down its frame the artwork reaches, 0 to 1. */
  bottom: number;
  /** Horizontal middle of the artwork within its frame, 0 to 1. */
  centerX: number;
}

function measureArt(image: HTMLImageElement): ArtExtent | null {
  if (!image.naturalWidth || !image.naturalHeight) return null;
  const height = SAMPLE_HEIGHT;
  const width = Math.round((height * image.naturalWidth) / image.naturalHeight);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.drawImage(image, 0, 0, width, height);
  let data: Uint8ClampedArray;
  try {
    data = context.getImageData(0, 0, width, height).data;
  } catch {
    // A cross-origin image without CORS taints the canvas and throws here.
    return null;
  }
  const rows = new Array<number>(height).fill(0);
  const columns = new Array<number>(width).fill(0);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > OPAQUE_ALPHA) {
        rows[y]++;
        columns[x]++;
      }
    }
  }
  const lastRow = rows.findLastIndex((count) => count > width * MIN_COVERAGE);
  const firstColumn = columns.findIndex(
    (count) => count > height * MIN_COVERAGE,
  );
  const lastColumn = columns.findLastIndex(
    (count) => count > height * MIN_COVERAGE,
  );
  if (lastRow < 0 || firstColumn < 0) return null;
  return {
    bottom: (lastRow + 1) / height,
    centerX: (firstColumn + lastColumn + 1) / 2 / width,
  };
}

/**
 * Maps each image src to where its artwork sits inside its frame.
 * A src is absent until its image has loaded and been measured, so callers
 * must hold a safe default for the unmeasured case.
 */
export function useArtExtent(sources: string[]): Record<string, ArtExtent> {
  const [extent, setExtent] = useState<Record<string, ArtExtent>>({});
  const key = sources.join("|");

  useEffect(() => {
    let cancelled = false;
    const images = key.split("|").map((src) => {
      const image = new Image();
      image.onload = () => {
        if (cancelled) return;
        const measured = measureArt(image);
        if (measured !== null) {
          setExtent((previous) => ({ ...previous, [src]: measured }));
        }
      };
      image.src = src;
      return image;
    });
    return () => {
      cancelled = true;
      images.forEach((image) => {
        image.onload = null;
      });
    };
  }, [key]);

  return extent;
}
