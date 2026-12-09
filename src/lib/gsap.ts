"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// Register once, client-side only. Import gsap from here so every component
// shares the same registered instance.
if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase, ScrollTrigger, SplitText);
  // The menu's signature curve (from the header concept).
  if (!gsap.parseEase("menu")) CustomEase.create("menu", "0.65, 0.01, 0.05, 0.99");
}

export { gsap, CustomEase, ScrollTrigger, SplitText };
