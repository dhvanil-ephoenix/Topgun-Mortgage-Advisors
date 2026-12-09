import type { CSSProperties } from "react";
import { contours, LOGO_HEIGHT, LOGO_WIDTH, type LogoPart } from "@/components/site/logo/paths";
import { SplashController } from "./controller";

/**
 * When each part of the logo draws (ms from first paint). `spread` staggers the
 * outlines inside a part, in the order the trace script sorted them: wings top
 * to bottom, letters left to right, contrail from its tail up to the jet.
 * Parts overlap so the drawing reads as one continuous motion.
 */
const timing: Record<LogoPart, { start: number; spread: number; dur: number }> = {
  wingL: { start: 150, spread: 380, dur: 1100 },
  wingR: { start: 150, spread: 380, dur: 1100 },
  base: { start: 450, spread: 0, dur: 1250 },
  topGun: { start: 600, spread: 520, dur: 1000 },
  advisors: { start: 800, spread: 700, dur: 1000 },
  hangar: { start: 1350, spread: 200, dur: 950 },
  contrail: { start: 1450, spread: 520, dur: 320 },
  jet: { start: 1650, spread: 0, dur: 850 },
};

/**
 * Loading splash: gold outlines trace every part of the logo, the artwork
 * fills in behind them, a sheen passes once, then the logo glides into the
 * header. If the hero's 3D scene is still loading when the animation ends, a
 * loading line runs under the logo until it is ready. Pure CSS from first
 * paint (see `.splash` in globals.css); the controller only handles waiting,
 * the hand-off and skipping.
 *
 * Fill, sheen and outlines are separate layers so the fade, sheen and glide
 * run on the compositor and only the thin outlines repaint while drawing.
 */
export function Splash() {
  const viewBox = `0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`;
  return (
    <div className="splash" aria-hidden>
      <div className="splash__bg" />
      <div className="splash__stage">
        <div className="splash__logo">
          <svg className="splash__fill" viewBox={viewBox}>
            <use href="#tgma-logo" width={LOGO_WIDTH} height={LOGO_HEIGHT} />
          </svg>
          <div className="splash__sheen" />
          <svg className="splash__lines" viewBox={viewBox}>
            {contours.map(({ d, part, at }, i) => {
              const t = timing[part];
              return (
                <path
                  key={i}
                  d={d}
                  pathLength={1}
                  style={{ "--d": `${Math.round(t.start + at * t.spread)}ms`, "--t": `${t.dur}ms` } as CSSProperties}
                />
              );
            })}
          </svg>
        </div>
        {/* Shown only if the hero is still loading once the animation has played. */}
        <div className="splash__wait" />
      </div>
      <SplashController />
    </div>
  );
}
