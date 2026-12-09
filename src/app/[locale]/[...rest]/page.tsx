import { notFound } from "next/navigation";

// This route only exists to throw, so it can never produce a static shell.
export const instant = false;

// Sends unknown routes to the localized `[locale]/not-found.tsx`.
export default function CatchAllPage() {
  notFound();
}
