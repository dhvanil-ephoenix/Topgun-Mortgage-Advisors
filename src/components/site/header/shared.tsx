"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { usePathname } from "@/i18n/navigation";

export type NavKey = "crew" | "mission" | "process" | "solutions" | "va" | "contact";

export const navItems: { key: NavKey; href: string }[] = [
  { key: "crew", href: "/#our-crew" },
  { key: "mission", href: "/#our-mission" },
  { key: "process", href: "/#our-process" },
  { key: "solutions", href: "/solutions" },
  { key: "va", href: "/va-home-loans" },
  { key: "contact", href: "/#contact-us" },
];

/** On the home page, hash links stay in-page so Lenis can smooth-scroll them. */
export function useHref() {
  const pathname = usePathname();
  return useCallback(
    (href: string) => (pathname === "/" && href.startsWith("/#") ? href.slice(1) : href),
    [pathname],
  );
}

export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

/**
 * Menu open/close state: Escape closes and returns focus to the trigger;
 * optionally pauses page scroll while open.
 */
export function useMenu({ lockScroll = true }: { lockScroll?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (lockScroll) {
      if (open) lenis?.stop();
      else lenis?.start();
    }
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis, lockScroll]);

  return {
    open,
    toggle: () => setOpen((v) => !v),
    close: () => setOpen(false),
    triggerRef,
  };
}

/** The plus/cross used on Menu buttons. */
export function CrossIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      fill="currentColor"
      className={`size-3.5 transition-transform duration-[var(--duration-base)] ease-[var(--ease-flight)] ${open ? "rotate-[135deg]" : ""}`}
    >
      <path d="M7.33 16V0h1.34v16z" />
      <path d="M16 8.67H0V7.33h16z" />
    </svg>
  );
}
