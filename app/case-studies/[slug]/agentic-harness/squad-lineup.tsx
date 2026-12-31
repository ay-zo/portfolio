"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AgentIcon } from "./agent-icons";
import { agentImageSrc, squad, type SquadAgent } from "./content";
import { useArtExtent, type ArtExtent } from "./use-art-extent";

const SELECTED_GROW = 5;
const WIDEN_SECONDS = 0.3;
const CAPTION_SECONDS = 0.18;
const STANDARD_EASE = [0.4, 0, 0.2, 1] as const;
const SCROLL_SETTLE_MS = 110;

// Used until an image is measured: every artwork reaches below this point of
// its frame, so a fade ending here cannot expose a cut-off edge.
const SAFE_FADE_END = 0.7;
const DIMMED_FADE_SPAN = 0.12;
const SELECTED_FADE_SPAN = 0.22;

const LABEL_TYPE =
  "font-label font-medium uppercase tracking-label text-label-sm leading-label-sm max-lg:text-label-lg max-lg:leading-label-lg";

// No type token sits between headline and hero, so this uses the standard scale.
// Kept out of cn so tailwind-merge cannot drop the size against the colour.
const NAME_TYPE =
  "pointer-events-none absolute bottom-4 px-4 font-label text-6xl leading-none max-lg:text-4xl font-medium tracking-tight whitespace-nowrap text-primary uppercase decoration-2 underline-offset-8 transition-opacity duration-300 group-focus-visible:underline motion-reduce:transition-none lg:bottom-5 lg:px-6";

const percent = (fraction: number) => `${Math.round(fraction * 100)}%`;
const pad = (value: number) => String(value).padStart(2, "0");

const isCarousel = (scroller: HTMLDivElement) =>
  scroller.scrollWidth > scroller.clientWidth + 4;

interface SliceProps {
  agent: SquadAgent;
  selected: boolean;
  spillLeft: boolean;
  art: ArtExtent | undefined;
  instant: boolean;
  onSelect: () => void;
  buttonRef: (node: HTMLButtonElement | null) => void;
}

function Slice({
  agent,
  selected,
  spillLeft,
  art,
  instant,
  onSelect,
  buttonRef,
}: SliceProps) {
  const fadeEnd = art?.bottom ?? SAFE_FADE_END;
  // Dimmed slices cut through the head; the open panel centres the whole figure.
  const imageX = selected && art ? -art.centerX : -0.5;
  const fadeStart =
    fadeEnd - (selected ? SELECTED_FADE_SPAN : DIMMED_FADE_SPAN);
  const transition = {
    duration: instant ? 0 : WIDEN_SECONDS,
    ease: STANDARD_EASE,
  };

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={agent.name}
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      initial={false}
      animate={{ flexGrow: selected ? SELECTED_GROW : 1 }}
      transition={transition}
      className={cn(
        "group relative min-w-0 cursor-pointer bg-surface-1 outline-none max-lg:w-74 max-lg:flex-none max-lg:snap-center lg:basis-0",
        selected && "z-10",
      )}
    >
      <span className="absolute inset-0 overflow-hidden">
        <motion.img
          src={agentImageSrc(agent.id)}
          alt=""
          draggable={false}
          initial={false}
          animate={
            {
              x: `${(imageX * 100).toFixed(1)}%`,
              "--fade-start": percent(fadeStart),
              "--fade-end": percent(fadeEnd),
            } as Record<string, string>
          }
          transition={transition}
          className={cn(
            "pointer-events-none absolute top-0 left-1/2 h-full w-auto max-w-none select-none",
            "[mask-image:linear-gradient(to_bottom,black_var(--fade-start),transparent_var(--fade-end))]",
            "transition-[filter] duration-300 motion-reduce:transition-none",
            !selected &&
              "brightness-50 grayscale group-hover:brightness-75 group-hover:grayscale-50",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-background/85 via-background/40 to-transparent",
            "transition-opacity duration-300 motion-reduce:transition-none",
            selected && "opacity-70",
          )}
        />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          LABEL_TYPE,
          "absolute bottom-3 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-secondary [writing-mode:vertical-rl]",
          "transition-opacity duration-200 motion-reduce:transition-none",
          selected && "opacity-0",
        )}
      >
        {agent.name}
      </span>
      <span
        aria-hidden="true"
        className={`${NAME_TYPE} ${cn(
          spillLeft ? "right-0" : "left-0",
          selected ? "delay-150" : "opacity-0",
        )}`}
      >
        {agent.name}
      </span>
    </motion.button>
  );
}

interface SquadLineupProps {
  labelledBy: string;
}

export default function SquadLineup({ labelledBy }: SquadLineupProps) {
  const { agents, previousLabel, nextLabel } = squad;
  const count = agents.length;
  const reduceMotion = useReducedMotion() ?? false;
  const [selected, setSelected] = useState(0);
  const selectedRef = useRef(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sliceRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const settleTimer = useRef<number | undefined>(undefined);

  const sources = useMemo(
    () => agents.map((agent) => agentImageSrc(agent.id)),
    [agents],
  );
  const artExtent = useArtExtent(sources);

  useEffect(() => () => window.clearTimeout(settleTimer.current), []);

  // Crossing the breakpoint turns the band into a carousel that starts at slide one.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const recentre = () => {
      const slice = sliceRefs.current[selectedRef.current];
      const scroller = scrollerRef.current;
      if (!slice || !scroller || !isCarousel(scroller)) return;
      scroller.scrollLeft =
        slice.offsetLeft - (scroller.clientWidth - slice.offsetWidth) / 2;
    };
    query.addEventListener("change", recentre);
    return () => query.removeEventListener("change", recentre);
  }, []);

  const select = useCallback(
    (index: number, options: { focus?: boolean; reveal?: boolean } = {}) => {
      setSelected(index);
      selectedRef.current = index;
      const slice = sliceRefs.current[index];
      const scroller = scrollerRef.current;
      if (!slice || !scroller) return;
      if (options.focus) slice.focus({ preventScroll: true });
      if (options.reveal === false || !isCarousel(scroller)) return;
      scroller.scrollTo({
        left: slice.offsetLeft - (scroller.clientWidth - slice.offsetWidth) / 2,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [reduceMotion],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = (selected + 1) % count;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = (selected - 1 + count) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next, { focus: true });
  };

  const handleScroll = () => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      const scroller = scrollerRef.current;
      if (!scroller || !isCarousel(scroller)) return;
      const middle = scroller.scrollLeft + scroller.clientWidth / 2;
      let nearest = 0;
      let nearestDistance = Infinity;
      sliceRefs.current.forEach((slice, index) => {
        if (!slice) return;
        const distance = Math.abs(
          slice.offsetLeft + slice.offsetWidth / 2 - middle,
        );
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = index;
        }
      });
      select(nearest, { reveal: false });
    }, SCROLL_SETTLE_MS);
  };

  const agent = agents[selected];
  // One initial state on server and client; reduced motion only drops the duration.
  const captionMotion = {
    initial: { opacity: 0, y: 4 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : CAPTION_SECONDS,
      ease: "easeOut" as const,
    },
  };

  return (
    <section
      aria-labelledby={labelledBy}
      className="group/squad w-full py-10 lg:py-16"
    >
      <div
        ref={scrollerRef}
        role="radiogroup"
        aria-labelledby={labelledBy}
        onKeyDown={handleKeyDown}
        onScroll={handleScroll}
        className={cn(
          "relative flex w-full gap-0.5 lg:aspect-[10/3]",
          "max-lg:h-64 max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:overflow-y-hidden max-lg:overscroll-x-contain max-lg:px-[calc(50%-9.25rem)]",
          "max-lg:[scrollbar-width:none] max-lg:[&::-webkit-scrollbar]:hidden",
        )}
      >
        {agents.map((item, index) => (
          <Slice
            key={item.id}
            agent={item}
            selected={index === selected}
            spillLeft={index >= count / 2}
            art={artExtent[agentImageSrc(item.id)]}
            instant={reduceMotion}
            onSelect={() => select(index, { focus: true })}
            buttonRef={(node) => {
              sliceRefs.current[index] = node;
            }}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-col items-start gap-4 px-6 lg:mt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12">
        <div className="flex min-w-0 flex-1 items-center gap-5 lg:gap-6 lg:max-w-3/4">
          <motion.span
            key={`${agent.id}-icon`}
            {...captionMotion}
            className="flex size-12 shrink-0 items-center justify-center rounded-full [corner-shape:round]! bg-brand-primary/15 text-brand-primary lg:size-14"
          >
            <AgentIcon id={agent.id} className="size-6 lg:size-7" />
          </motion.span>
          {/* Every line sits invisibly in one cell, so the box holds the tallest line and nothing shifts. */}
          <div className="grid min-w-0 flex-1">
            {agents.map((item) => (
              <p
                key={item.id}
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 text-headline leading-headline text-balance"
              >
                {item.line}
              </p>
            ))}
            <motion.p
              key={agent.id}
              aria-live="polite"
              {...captionMotion}
              className="col-start-1 row-start-1 self-center text-headline leading-headline text-balance text-secondary"
            >
              {agent.line}
            </motion.p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-secondary">
          <NavButton
            label={previousLabel}
            onClick={() => select((selected - 1 + count) % count)}
          >
            <ChevronLeft
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.5}
            />
          </NavButton>
          <span className={cn(LABEL_TYPE, "min-w-16 text-center")}>
            {pad(selected + 1)} / {pad(count)}
          </span>
          <NavButton
            label={nextLabel}
            onClick={() => select((selected + 1) % count)}
          >
            <ChevronRight
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.5}
            />
          </NavButton>
        </div>
      </div>
    </section>
  );
}

function NavButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 cursor-pointer place-items-center rounded-full bg-surface-1 text-primary transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {children}
    </button>
  );
}
