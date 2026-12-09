"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MachineCopy, MissionStep } from "@/components/ui/mission-machine";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { afterSplash, holdSplash, isSplashRunning, whenSplashIdle } from "@/lib/splash";
import { cn } from "@/lib/utils";
import { FlightStrip } from "@/components/home/hero-captions/flight-strip";
import type { CaptionCopy, CaptionProps } from "@/components/home/hero-captions/types";

type MachineComponent = (typeof import("@/components/ui/mission-machine"))["default"];

let machineModule: Promise<MachineComponent> | null = null;

/**
 * Loads the 3D code once (it's a separate ~156 KB chunk). Imported directly
 * rather than through next/dynamic: a Suspense boundary would hold the built
 * scene back by React's ~300ms reveal throttle.
 */
function loadMachine() {
  machineModule ??= import("@/components/ui/mission-machine").then(
    (m) => m.default,
    (error) => {
      machineModule = null; // allow a retry
      throw error;
    },
  );
  return machineModule;
}

export const missionSteps: MissionStep[] = ["apply", "ccmp", "review", "cmp", "close"];

const STEP_MS = 4200; // time on each step
const PAUSE_MS = 10000; // how long a visitor's pick holds before the walk resumes

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

interface MissionHeroSceneProps {
  copy: MachineCopy;
  poster: { src: string; width: number; height: number; alt: string };
  captions: CaptionCopy;
  className?: string;
}

/**
 * The 3D mission machine on capable desktops; a static poster everywhere else
 * (phones, reduced motion, no WebGL) and while the scene loads.
 */
export function MissionHeroScene({ copy, poster, captions, className }: MissionHeroSceneProps) {
  const wide = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = usePrefersReducedMotion();
  const [Machine, setMachine] = useState<MachineComponent | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState<MissionStep>("apply");
  // Until this time (ms), auto-advance holds on the visitor's pick.
  const holdUntil = useRef(0);
  // Releases the splash, which waits for the scene's first frame.
  const releaseSplash = useRef<() => void>(() => {});

  // The splash stays up until the scene's first frame, so the page opens
  // with the machine running. The scene is built as soon as the splash's
  // outlines have drawn: the rest of the splash runs on the compositor, so the
  // build doesn't stutter it. Without a splash, it loads when the browser idles.
  useEffect(() => {
    if (!wide || reducedMotion || !hasWebGL()) return;
    const release = holdSplash();
    releaseSplash.current = release;
    let live = true;
    // Download and evaluate the 3D code in idle time while the splash draws
    // (evaluation is ~40ms), so it's already there when the build starts.
    const prefetch =
      "requestIdleCallback" in window
        ? window.requestIdleCallback(() => void loadMachine().catch(() => {}), { timeout: 1200 })
        : undefined;
    const start = () => {
      loadMachine().then(
        (component) => live && setMachine(() => component),
        () => {
          if (!live) return;
          setFailed(true);
          release();
        },
      );
    };
    let cancel = () => {};
    const stop = whenSplashIdle(() => {
      if (isSplashRunning()) {
        start();
      } else if ("requestIdleCallback" in window) {
        const id = window.requestIdleCallback(start, { timeout: 1500 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = setTimeout(start, 600);
        cancel = () => clearTimeout(id);
      }
    });
    return () => {
      live = false;
      if (prefetch !== undefined) window.cancelIdleCallback(prefetch);
      stop();
      cancel();
      release();
    };
  }, [wide, reducedMotion]);

  // Walk the caption through the steps. A visitor's pick holds for a while,
  // then the walk carries on from there. It starts after the splash, so the
  // first step isn't spent behind it.
  useEffect(() => {
    if (reducedMotion) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const stop = afterSplash(() => {
      id = setInterval(() => {
        if (Date.now() < holdUntil.current) return;
        setActive((step) => missionSteps[(missionSteps.indexOf(step) + 1) % missionSteps.length]);
      }, STEP_MS);
    });
    return () => {
      stop();
      clearInterval(id);
    };
  }, [reducedMotion]);

  const show3d = Machine !== null && !failed;
  const index = missionSteps.indexOf(active);
  const select = (step: MissionStep) => {
    holdUntil.current = Date.now() + PAUSE_MS;
    setActive(step);
  };
  const captionProps: CaptionProps = {
    copy,
    captions,
    steps: missionSteps,
    active,
    index,
    onSelect: select,
  };

  return (
    <div className="relative h-full">
      <div className={className}>
        <Image
          src={poster.src}
          width={poster.width}
          height={poster.height}
          alt={poster.alt}
          priority
          sizes="(min-width: 1024px) 56vw, 100vw"
          className={cn(
            "h-full w-full object-contain p-4 transition-opacity duration-[var(--duration-slow)]",
            show3d && ready && "opacity-0",
          )}
        />
        {show3d && Machine && (
          <div className={cn("absolute inset-0 transition-opacity duration-[var(--duration-slow)]", ready ? "opacity-100" : "opacity-0")}>
            <Machine
              copy={copy}
              height="100%"
              onReady={() => {
                setReady(true);
                releaseSplash.current();
              }}
              onError={() => {
                setFailed(true);
                releaseSplash.current();
              }}
              onStation={select}
            />
          </div>
        )}
      </div>

      <FlightStrip {...captionProps} />

    </div>
  );
}
