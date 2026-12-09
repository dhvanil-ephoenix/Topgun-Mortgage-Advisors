"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Drives Lenis from GSAP's ticker so Lenis and ScrollTrigger share one clock. */
function GsapBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const update = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  return null;
}

/**
 * Page-wide smooth scrolling (off for prefers-reduced-motion).
 * Access the instance anywhere with `useLenis()` from "lenis/react".
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      {!reducedMotion && (
        <ReactLenis
          root
          options={{
            autoRaf: false,
            lerp: 0.1,
            smoothWheel: true,
            // Smooth-scroll in-page `#hash` links, clearing the fixed header.
            anchors: { offset: -80 },
          }}
        >
          <GsapBridge />
        </ReactLenis>
      )}
      {children}
    </>
  );
}
