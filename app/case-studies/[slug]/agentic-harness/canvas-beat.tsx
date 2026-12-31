"use client";

import Image from "next/image";
import { BODY_TYPE, GRID, Passage, Reveal } from "./beat";
import type { CanvasContent } from "./content";

const MOBILE_BLEED = "max-lg:-mx-6 max-lg:w-screen max-lg:max-w-none";

// Each negative margin cancels GRID's lg:px-12 on one side, so the image
// runs to the page edge while its inner edge stays on the column line.
const BLEED_RIGHT = "lg:col-span-6 lg:col-start-7 lg:-mr-12";
const BLEED_LEFT = "lg:col-span-8 lg:col-start-1 lg:-ml-12";

export default function CanvasBeat({ passage, before, after }: CanvasContent) {
  const [opening, closing] = passage.body;

  return (
    <section>
      <Reveal className={`${GRID} lg:items-center`}>
        <Passage
          passage={{ lead: passage.lead, body: opening }}
          className="lg:col-span-5 lg:col-start-2 lg:pr-6"
        />
        <div
          className={`relative aspect-[4/3] min-w-0 overflow-hidden ${MOBILE_BLEED} ${BLEED_RIGHT}`}
        >
          <Image
            src={before.src}
            alt={before.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top-left brightness-75"
          />
        </div>
      </Reveal>

      <Reveal className={`${GRID} mt-6 lg:mt-32 lg:items-center`}>
        <div className={`min-w-0 ${MOBILE_BLEED} ${BLEED_LEFT}`}>
          <Image
            src={after.src}
            alt={after.alt}
            width={2660}
            height={1660}
            sizes="(min-width: 1024px) 67vw, 100vw"
            className="h-auto w-full"
          />
        </div>
        <p className={`${BODY_TYPE} lg:col-span-4 lg:col-start-9 lg:pl-6`}>
          {closing}
        </p>
      </Reveal>
    </section>
  );
}
