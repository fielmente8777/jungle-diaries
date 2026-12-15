"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const REVEAL_SELECTOR = [
  'main > section:not([aria-labelledby="page-title"]):not(#stargazing-banner):not(#naturalist-banner) > div > *',
  ".signature-experience .signature-experience-copy",
  "footer > div",
].join(", ");

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onTouchStart = () => {};
    document.addEventListener("touchstart", onTouchStart, { passive: true });

    let observer: IntersectionObserver | null = null;
    const frameId = window.requestAnimationFrame(() => {
      const rawTargets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
      const targets: HTMLElement[] = [];
      for (const el of rawTargets) {
        if (window.getComputedStyle(el).display === "contents") {
          for (const child of Array.from(el.children)) {
            if (child instanceof HTMLElement) targets.push(child);
          }
        } else {
          targets.push(el);
        }
      }
      if (targets.length === 0) return;

      const vh = window.innerHeight;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0, rootMargin: "0px 0px -12px 0px" },
      );

      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        el.classList.add("scroll-reveal");
        if (rect.top < vh * 0.94) {
          el.classList.add("is-visible");
        } else {
          el.classList.remove("is-visible");
          observer.observe(el);
        }
      }
    });

    return () => {
      document.removeEventListener("touchstart", onTouchStart);
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
