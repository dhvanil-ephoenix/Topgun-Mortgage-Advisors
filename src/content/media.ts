// Every photograph used on the site, in one place.
//
// Stock photos are free "Unsplash License" photos (never Unsplash+), stored
// locally in /public/images/photos/ and credited in README.md / docs/image-credits.md.
// Swap a photo by changing `src` here; alt text lives in messages.

export interface Photo {
  src: string;
  width: number;
  height: number;
}

const photo = (name: string, width: number, height: number): Photo => ({
  src: `/images/photos/${name}.webp`,
  width,
  height,
});

export const media = {
  /** Mission reveal: house key, model home and calculator. */
  missionCenter: photo("mission-center", 3840, 2160),
  /** Mission parallax: signing documents. */
  missionA: photo("mission-a", 1600, 2000),
  /** Mission parallax: paperwork and calculator. */
  missionB: photo("mission-b", 2200, 1500),
  /** Mission parallax: house key over a calculator. */
  missionC: photo("mission-c", 1600, 2000),
  /** Mission parallax: writing the plan. */
  missionD: photo("mission-d", 2200, 1500),
  /** Process timeline: keys on a table. */
  processKeys: photo("process-keys", 2400, 1800),
  /** VA hero: home with a US flag. */
  vaHero: photo("va-hero", 3200, 2000),
  /** Solutions hub header: Florida home exterior. */
  solutionsHero: photo("solutions-hero", 3840, 2400),

  /** Static frame of the hero's 3D machine (phones, reduced motion, no WebGL). */
  machinePoster: { src: "/images/brand/machine-poster.webp", width: 1600, height: 930 },

  /** Client-supplied (live site). */
  flightPoster: { src: "/media/flight-poster.jpg", width: 1600, height: 818 },
  crewStrip: { src: "/images/brand/crew-strip.webp", width: 1999, height: 352 },
  // Raster original; the site renders the traced vector (components/site/logo).
  logo: { src: "/images/brand/logo.png", width: 1200, height: 262 },
} satisfies Record<string, Photo>;

export type MediaKey = keyof typeof media;
