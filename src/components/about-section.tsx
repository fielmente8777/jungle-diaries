"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cx, Eyebrow, H2, Lead, TextLink } from "./ui";

type AboutSlide = {
  src: string;
  alt: string;
};

const ABOUT_SLIDES: AboutSlide[] = [
  {
    src: "/new-jd/banner1.webp",
    alt: "Jungle Diaries retreat surroundings and serene Corbett views",
  },
  {
    src: "/new-jd/safari.webp",
    alt: "Jungle safari experience in Jim Corbett National Park",
  },
  {
    src: "/new-jd/image6.webp",
    alt: "Serene stay amidst Jim Corbett woods at Jungle Diaries",
  },
  {
    src: "/new-jd/new-about.webp",
    alt: "Lush forest sanctuary and calm stay atmosphere at Jungle Diaries",
  },
];

type AboutTone = "paper" | "paper-2" | "forest" | "deep";

export function AboutSection({ tone = "forest" }: { tone?: AboutTone }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;
    const total = ABOUT_SLIDES.length;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / maxScroll));
      const nextActive = Math.min(total - 1, Math.floor(progress * total));
      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-tone={tone}
      aria-labelledby="about-home-title"
      className="tone-photo relative h-[280vh] bg-forest-deep"
    >
      <div className="sticky top-0 flex h-dvh flex-col items-center justify-center overflow-hidden bg-forest-deep px-(--gutter) pt-16 text-center">
        {/* Stacked opaque layers: incoming image fades smoothly over solid previous image (zero dimming) */}
        <div className="pointer-events-none absolute inset-0 z-0">
          {ABOUT_SLIDES.map((slide, idx) => {
            const visible = idx === 0 || idx <= activeIndex;
            return (
              <div
                key={slide.src}
                style={{ zIndex: idx }}
                className={cx(
                  "absolute inset-0 transition-opacity duration-500 ease-out",
                  visible ? "opacity-100" : "opacity-0",
                )}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  loading="eager"
                  preload={idx === 0}
                  draggable={false}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            );
          })}
        </div>

        {/* Centered Editorial Copy */}
        <div className="relative z-10 mx-auto max-w-[760px]">
          <Eyebrow className="drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">About Jungle Diaries</Eyebrow>
          <H2
            id="about-home-title"
            className="mx-auto text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)]"
          >
            Built on a long love of the forest
          </H2>
          <Lead className="mx-auto mt-4 max-w-[54ch] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
            Travel is not simply about visiting a destination. It is about a meaningful connection with nature, people
            and experiences.
          </Lead>
          <div className="mt-7 flex justify-center">
            <TextLink href="/about" className="text-sand drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]">
              Explore About Us
            </TextLink>
          </div>
        </div>

        {/* Passive scroll progress indicator bars (no navigation bar/arrows) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5"
        >
          {ABOUT_SLIDES.map((slide, idx) => (
            <span
              key={slide.src}
              className={cx(
                "h-[3px] rounded-full transition-all duration-300",
                idx === activeIndex ? "w-8 bg-marigold" : "w-4 bg-white/35",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
