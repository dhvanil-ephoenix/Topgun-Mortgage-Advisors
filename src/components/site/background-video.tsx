"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { afterSplash } from "@/lib/splash";
import { cn } from "@/lib/utils";

interface BackgroundVideoProps {
  sources: { src: string; type: string }[];
  poster: string;
  className?: string;
}

/**
 * Decorative, muted loop. Plays only while on screen, never with reduced
 * motion (the poster stays). It buffers in idle time after the splash.
 */
export function BackgroundVideo({ sources, poster, className }: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reducedMotion) return;
    const preload = () => {
      if (video.preload === "auto") return;
      video.preload = "auto";
      video.load();
    };
    // Start buffering in idle time after the splash, so decoding never lands
    // in the middle of a scroll.
    let cancelIdle = () => {};
    const stopSplash = afterSplash(() => {
      if ("requestIdleCallback" in window) {
        const id = window.requestIdleCallback(preload, { timeout: 3000 });
        cancelIdle = () => window.cancelIdleCallback(id);
      } else {
        const id = setTimeout(preload, 1500);
        cancelIdle = () => clearTimeout(id);
      }
    });
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          preload();
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(video);
    return () => {
      io.disconnect();
      stopSplash();
      cancelIdle();
    };
  }, [reducedMotion]);

  return (
    <video
      ref={ref}
      aria-hidden
      tabIndex={-1}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      className={cn("pointer-events-none object-cover", className)}
    >
      {sources.map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}
