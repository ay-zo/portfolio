import Image from "next/image";
import { beats } from "./content";

export default function Hero() {
  const { thesis, standfirst, splashSrc } = beats.hero;

  return (
    <section className="relative isolate mx-auto flex min-h-svh w-full max-w-480 items-center overflow-hidden px-6 pt-16 lg:px-12 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* 40% is the ceiling: above it a white pixel drops the thesis under 4.5:1. */}
        <Image
          src={splashSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 max-lg:bg-background/45 lg:bg-linear-to-r lg:from-background/85 lg:from-0% lg:via-background/45 lg:via-45% lg:to-transparent" />
        <div className="absolute inset-y-0 right-0 w-1/6 bg-linear-to-l from-background to-transparent max-lg:hidden" />
        {/* The solid top band must cover the grab's own header strip (its top 6%). */}
        <div className="absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-background from-35% to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent" />
      </div>
      <div className="flex max-w-4xl flex-col gap-6">
        <h1 className="text-hero leading-tight font-medium text-balance text-primary">
          {thesis}
        </h1>
        <p className="text-headline leading-headline text-secondary">
          {standfirst}
        </p>
      </div>
    </section>
  );
}
