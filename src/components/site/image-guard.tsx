"use client";

import { useEffect } from "react";

/**
 * Blocks the context menu (and drag-start) on images, video and the 3D canvas.
 * A deterrent only: anyone can still save media through dev tools.
 */
export function ImageGuard() {
  useEffect(() => {
    const isMedia = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest("img, video, picture, canvas, svg image"));
    const block = (event: Event) => {
      if (isMedia(event.target)) event.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);

  return null;
}
