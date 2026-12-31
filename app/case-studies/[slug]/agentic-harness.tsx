"use client";

import Image from "next/image";
import { useId } from "react";
import { NextCaseNav } from "@/app/components/case-study-page";
import Footer from "@/app/components/footer";
import {
  GRID,
  LEAD_TYPE,
  Passage,
  Plate,
  READING_COLUMN,
  Reveal,
  SpreadLine,
} from "./agentic-harness/beat";
import CanvasBeat from "./agentic-harness/canvas-beat";
import ClosingFinale from "./agentic-harness/closing-finale";
import { beats } from "./agentic-harness/content";
import Hero from "./agentic-harness/hero";
import SquadLineup from "./agentic-harness/squad-lineup";

export default function AgenticHarnessCaseStudy() {
  const lineupLabelId = useId();
  const { canvas, speed, consistency, lineup, sight, exit } = beats;

  return (
    <main className="flex min-h-screen w-full flex-col">
      <Hero />
      <div className="mx-auto flex w-full max-w-480 flex-1 flex-col gap-22 pb-12 lg:gap-44 lg:pb-20">
        <CanvasBeat {...canvas} />

        <section className="flex flex-col gap-6 lg:gap-14">
          <Reveal className={GRID}>
            <SpreadLine>{speed.passage.pull}</SpreadLine>
          </Reveal>
          <Reveal>
            <Plate shape="strip" visual={speed.visual} />
          </Reveal>
          <Reveal className={GRID}>
            <Passage passage={speed.passage} />
          </Reveal>
        </section>

        <section className="flex flex-col gap-6 lg:gap-14">
          <Reveal className={GRID}>
            <Passage passage={consistency.passage} />
          </Reveal>
          {consistency.visual && (
            <Reveal>
              <Image
                src={consistency.visual.src}
                alt={consistency.visual.alt}
                width={2376}
                height={1845}
                sizes="(min-width: 1060px) 1060px, 100vw"
                className="mx-auto h-auto w-full max-w-265"
              />
            </Reveal>
          )}
        </section>

        <section>
          <Reveal className={GRID}>
            <p id={lineupLabelId} className={`${LEAD_TYPE} ${READING_COLUMN}`}>
              {lineup.statement}
            </p>
          </Reveal>
          {/* Cancels the line-up's own bottom padding so the turn sets its own distance. */}
          <div className="-mb-10 lg:-mb-16">
            <SquadLineup labelledBy={lineupLabelId} />
          </div>
          <Reveal className={`${GRID} mt-10 lg:mt-16`}>
            <p className={`${LEAD_TYPE} ${READING_COLUMN}`}>{lineup.turn}</p>
          </Reveal>
        </section>

        {/* Closer than the standard section gap so the turn reads as this beat's lead-in. */}
        <section className="-mt-8 lg:-mt-16">
          <Reveal className={GRID}>
            <Passage passage={sight.passage} />
          </Reveal>
          <ClosingFinale visual={sight.visual} closing={exit.closing} />
        </section>
      </div>
      {/* Matches the shared case-study shell so the footer is identical across case studies. */}
      <div className="mx-auto w-full max-w-4/5 pb-16 lg:max-w-3/5 lg:px-12 lg:pb-24">
        <NextCaseNav nextSlug={exit.nextSlug} nextTitle={exit.nextTitle} />
      </div>
      <Footer />
    </main>
  );
}
