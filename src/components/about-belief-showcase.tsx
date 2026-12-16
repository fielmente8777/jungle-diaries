"use client";

import Image from "next/image";
import { useState } from "react";
import { Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Container, cx, Eyebrow, H2, Note, Section, SliderNavButton } from "./ui";

const BELIEF_ITEMS = [
  {
    title: "Wildlife with responsibility",
    text: "We promote wildlife tourism that respects animals, forests, local communities and the rules of protected areas.",
    image: "/new-jd/wildlife_11zon.webp",
    alt: "Corbett wilderness and responsible wildlife surroundings at Jungle Diaries",
  },
  {
    title: "Local expertise",
    text: "Destination knowledge and hospitality experience help you choose the right stay, safari zone, activities and transport.",
    image: "/new-jd/local_11zon_11zon.webp",
    alt: "Local Corbett destination expertise and natural surroundings at Jungle Diaries",
  },
  {
    title: "Personalised journeys",
    text: "Itineraries are built around your interests, time, group size and needs, never one plan for everyone.",
    image: "/new-jd/personalized_11zon.webp",
    alt: "Personalised Uttarakhand and Corbett travel experiences with Jungle Diaries",
  },
  {
    title: "Complete travel solutions",
    text: "We coordinate accommodation, safaris, transport, sightseeing, meals and special arrangements where you need them.",
    image: "/new-jd/complete_11zon_11zon.webp",
    alt: "Complete stays, safaris and travel arrangements with Jungle Diaries",
  },
] as const;

const BELIEF_NOTE = "That is the whole idea behind the diaries.";

export function AboutBeliefShowcase() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    setActive(index);
    if (swiper) {
      swiper.slideToLoop(index);
    }
  };

  return (
    <Section tone="paper" tight aria-labelledby="belief-title">
      <Container className="!max-w-[1280px]">
        <Eyebrow id="belief-title">What we believe</Eyebrow>
        <div className="grid grid-cols-1 items-center gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-x-[clamp(28px,5vw,56px)]">
          <H2 className="max-w-[16ch]">Rooted in nature, people and forest</H2>
          <div className="self-center md:w-full">
            <p className="m-0 max-w-none text-[18px] leading-[1.6] text-(--soft)">
              Travel is not simply about visiting a destination. It is about a meaningful connection with nature,
              people and experiences.
            </p>
            <div className="mt-3 hidden md:block">
              <Note className="!text-(--eyebrow)">{BELIEF_NOTE}</Note>
            </div>
          </div>
        </div>

        <div className="mt-[clamp(36px,4.5vw,56px)] grid grid-cols-1 items-center gap-[clamp(28px,3.8vw,48px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)]">
          {/* Left: Interactive photo slider in natural 4:3 ratio (no vertical stretching/cropping) */}
          <div className="group relative aspect-[4/3] w-full min-w-0 overflow-hidden rounded-card bg-forest shadow-[0_16px_38px_rgba(19,28,21,0.12)]">
            <Swiper
              modules={[Autoplay, Keyboard]}
              loop
              speed={600}
              slidesPerView={1}
              spaceBetween={0}
              grabCursor
              autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              keyboard={{ enabled: true }}
              onSwiper={(instance) => {
                setSwiper(instance);
                setActive(instance.realIndex);
              }}
              onSlideChange={(instance) => setActive(instance.realIndex)}
              className="h-full w-full select-none [&_img]:pointer-events-none [&_img]:select-none"
            >
              {BELIEF_ITEMS.map((item, idx) => (
                <SwiperSlide key={item.title} className="relative h-full w-full overflow-hidden">
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      draggable={false}
                      preload={idx === 0}
                      sizes="(min-width: 1024px) 740px, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <SliderNavButton
              direction="prev"
              onClick={() => swiper?.slidePrev()}
              label="Previous belief photo"
              className="absolute top-1/2 left-3.5 z-20 -translate-y-1/2"
            />
            <SliderNavButton
              direction="next"
              onClick={() => swiper?.slideNext()}
              label="Next belief photo"
              className="absolute top-1/2 right-3.5 z-20 -translate-y-1/2"
            />

            <div
              className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-2"
              aria-label="Belief photo pagination"
            >
              {BELIEF_ITEMS.map((item, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Show ${item.title}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cx(
                      "h-2 cursor-pointer rounded-full transition-all duration-300",
                      isActive ? "w-7 bg-white shadow-sm" : "w-2 bg-white/55 hover:bg-white/85",
                    )}
                  />
                );
              })}
            </div>
          </div>

          {/* Right: Interactive stacked principle list */}
          <div className="border-t border-line">
            {BELIEF_ITEMS.map((item, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-pressed={isActive}
                  className="group block w-full cursor-pointer border-b border-line py-3.5 text-left outline-none focus-visible:outline-none"
                >
                  <h3
                    className={cx(
                      "font-display text-h3 transition-colors",
                      isActive ? "text-(--eyebrow)" : "text-ink group-hover:text-(--eyebrow)",
                    )}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-base leading-[1.55] text-ink-soft">{item.text}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 md:hidden">
          <Note className="!text-(--eyebrow)">{BELIEF_NOTE}</Note>
        </div>
      </Container>
    </Section>
  );
}
