"use client";

import Image from "next/image";
import { useState } from "react";
import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";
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
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      data-tone={tone}
      aria-labelledby="about-home-title"
      className="tone-photo relative isolate flex min-h-[580px] flex-col items-center justify-center overflow-hidden bg-forest-deep px-(--gutter) py-16 text-center sm:min-h-[680px] lg:min-h-[760px] xl:min-h-[820px]"
    >
      {/* Full-bleed background crossfade slideshow (scrolls normally with page, zero sticky lock) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: false }}
          loop
          speed={800}
          grabCursor
          autoplay={{ delay: 3800, disableOnInteraction: false }}
          slidesPerView={1}
          onSwiper={(instance) => {
            setSwiper(instance);
            setActiveIndex(instance.realIndex);
          }}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
          onRealIndexChange={(instance) => setActiveIndex(instance.realIndex)}
          className="h-full w-full select-none [&_img]:pointer-events-none [&_img]:select-none"
        >
          {ABOUT_SLIDES.map((slide, idx) => (
            <SwiperSlide key={slide.src} className="relative h-full w-full overflow-hidden">
              <div className="relative h-full w-full overflow-hidden">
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
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Centered Editorial Copy */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-[760px] select-none">
        <Eyebrow className="!text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">About Jungle Diaries</Eyebrow>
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
        <div className="pointer-events-auto mt-7 flex justify-center">
          <TextLink href="/about" className="text-sand drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]">
            Explore About Us
          </TextLink>
        </div>
      </div>

      {/* Clickable dash slide indicators */}
      <div
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
        aria-label="About Jungle Diaries photo pagination"
      >
        {ABOUT_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.src}
              type="button"
              onClick={() => swiper?.slideToLoop(idx)}
              aria-label={`View photo ${idx + 1}`}
              aria-current={active ? "true" : undefined}
              className="group cursor-pointer py-2"
            >
              <span
                className={cx(
                  "block h-[3px] rounded-full transition-all duration-300",
                  active ? "w-8 bg-marigold" : "w-4 bg-white/45 group-hover:bg-white/80",
                )}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
