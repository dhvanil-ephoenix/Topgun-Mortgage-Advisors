"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Reads the clock only in the browser, so prerendering never does (Cache Components rule). */
export function CurrentYear() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => null,
  );
  return <span>{year}</span>;
}
