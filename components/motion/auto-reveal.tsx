"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide, minimal scroll motion: the content of each page section rises in gently
 * the first time it scrolls into view. Only content below the fold is touched, styles are
 * applied after hydration, and nothing happens for people who prefer reduced motion.
 * Opt a section out with data-no-reveal.
 */
export function AutoReveal() {
  const pathname = usePathname();
  useEffect(() => {
    // the home page has its own chapter reveals
    if (
      pathname === "/" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let io: IntersectionObserver | null = null;
    // wait until React has finished hydrating the page (some pages stream in later)
    const timer = window.setTimeout(() => {
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>(
          "main section:not([data-no-reveal]) > .container, main section:not([data-no-reveal]) > div:not([aria-hidden]):not(.sticky)",
        ),
      )
        .filter((el) => !el.closest("[data-no-reveal]") && !el.dataset.revealed)
        .filter(
          (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
        );
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "none";
            io?.unobserve(el);
          }
        },
        { rootMargin: "0px 0px -10% 0px" },
      );
      for (const el of targets) {
        el.dataset.revealed = "1";
        el.style.opacity = "0";
        el.style.transform = "translateY(28px)";
        el.style.transition =
          "opacity 800ms cubic-bezier(.2,.8,.2,1), transform 800ms cubic-bezier(.2,.8,.2,1)";
        io.observe(el);
      }
    }, 1200);
    return () => {
      window.clearTimeout(timer);
      io?.disconnect();
    };
  }, [pathname]);
  return null;
}
