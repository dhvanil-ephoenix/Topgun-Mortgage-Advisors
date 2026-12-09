"use client";

// Adapted from the 21st.dev "SmoothScrollHero" (clip-path reveal + parallax
// images). TGMA changes: progress is measured against this section instead of
// absolute window scroll (so it works anywhere on the page), next/image instead
// of a CSS background, token colors, an overlay slot, and a static layout for
// prefers-reduced-motion. On the white theme the photo stays at full strength
// (no fade toward the background) and opens as a card on phones.

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export interface RevealImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ParallaxImage extends RevealImage {
  /** Pixels the image travels: from `start` to `end` as it crosses the viewport. */
  start: number;
  end: number;
  className?: string;
}

interface CinematicRevealProps {
  center: RevealImage;
  parallax: ParallaxImage[];
  /** Sits over the center image once it opens (e.g. the section headline). */
  overlay?: React.ReactNode;
  /** Extra scroll distance for the reveal, in px. */
  distance?: number;
  className?: string;
}

export function CinematicReveal({
  center,
  parallax,
  overlay,
  distance = 1400,
  className,
}: CinematicRevealProps) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // 0 when the section's top meets the viewport top, 1 when its bottom meets the viewport bottom.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  if (reducedMotion) {
    return (
      <div ref={ref} className={cn("relative", className)}>
        <div className="relative h-[80svh] w-full overflow-hidden">
          <Image src={center.src} alt={center.alt} fill sizes="100vw" quality={90} className="object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-night/20 to-night" />
          {overlay && <div className="absolute inset-0 grid place-items-center px-4">{overlay}</div>}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("relative w-full", className)} style={{ height: `calc(${distance}px + 100svh)` }}>
      <CenterImage image={center} progress={scrollYProgress} />
      <ParallaxLayer images={parallax} />
      {/* The headline rides above the parallax photos. */}
      {overlay && <Overlay progress={scrollYProgress}>{overlay}</Overlay>}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-b from-night/0 to-night" />
    </div>
  );
}

function CenterImage({ image, progress: scrollYProgress }: { image: RevealImage; progress: MotionValue<number> }) {
  // Phones start nearly full width, so the photo reads as a card, not a slab.
  const narrow = useMediaQuery("(max-width: 767px)");
  const startInset = useMotionValue(25);
  useEffect(() => startInset.set(narrow ? 8 : 25), [narrow, startInset]);
  const inset = useTransform([scrollYProgress, startInset], ([p, start]: number[]) => start * (1 - Math.min(p / 0.7, 1)));
  const outer = useTransform(inset, (v) => 100 - v);
  const clipPath = useMotionTemplate`polygon(${inset}% ${inset}%, ${outer}% ${inset}%, ${outer}% ${outer}%, ${inset}% ${outer}%)`;
  const scale = useTransform(scrollYProgress, [0, 0.85], [1.45, 1]);

  return (
    <div className="absolute inset-0">
      <motion.div
        className="sticky top-0 h-svh w-full overflow-hidden"
        style={{ clipPath }}
      >
        <motion.div className="absolute inset-0" style={{ scale }}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-aspect-ratio: 1/1) 200vh, (min-width: 1800px) 2560px, 145vw"
            quality={90}
            className="object-cover"
          />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgb(10_11_13/0.45))]" />
      </motion.div>
    </div>
  );
}

function Overlay({ progress, children }: { progress: MotionValue<number>; children: React.ReactNode }) {
  const opacity = useTransform(progress, [0.3, 0.6, 0.92, 1], [0, 1, 1, 0]);
  const y = useTransform(progress, [0.3, 0.6], [40, 0]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <motion.div
        className="sticky top-0 grid h-svh place-items-center px-4 text-center"
        style={{ opacity, y }}
      >
        {/* A soft dark pool behind the headline keeps white type readable on any part of the photo. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_45%_at_center,rgb(10_11_13/0.5),transparent_75%)]"
        />
        {children}
      </motion.div>
    </div>
  );
}

function ParallaxLayer({ images }: { images: ParallaxImage[] }) {
  return (
    <div className="pointer-events-none relative mx-auto max-w-5xl px-4 pt-[40svh]">
      {images.map((image) => (
        <ParallaxImg key={image.src} {...image} />
      ))}
    </div>
  );
}

function ParallaxImg({ src, alt, width, height, start, end, className }: ParallaxImage) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${start}px end`, `end ${end * -1}px`],
  });

  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0.75, 1], [1, 0.85]);
  const y = useTransform(scrollYProgress, [0, 1], [start, end]);

  return (
    <motion.div ref={ref} className={cn("relative mb-[18svh]", className)} style={{ y, scale, opacity }}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 680px, 80vw"
        quality={90}
        className="h-auto w-full rounded-sm shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)]"
      />
    </motion.div>
  );
}
