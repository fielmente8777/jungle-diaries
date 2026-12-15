"use client";

import Image from "next/image";
import { useState } from "react";
import { LuFlame, LuUtensils } from "react-icons/lu";
import { Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Container, cx, Eyebrow, H2, Lead, Section, SliderNavButton } from "./ui";

const DINING_SLIDES = [
  {
    src: "/destinn/dining-sir-jim.webp",
    alt: "Sir Jim's Dining room and warm hospitality at Destinn Dhela Retreat",
  },
  {
    src: "/destinn/restaurant.webp",
    alt: "Sir Jim's Dining multi-cuisine restaurant at Destinn Dhela Retreat",
  },
  {
    src: "/destinn/ref-gallery-k.webp",
    alt: "Evening dining lounge and ambient seating at Destinn Dhela Retreat",
  },
  {
    src: "/destinn/new-food-a.webp",
    alt: "Freshly plated Kumaoni and multi-cuisine courses at Destinn Dhela Retreat",
  },
  {
    src: "/destinn/food.webp",
    alt: "Kumaoni dishes and multi-cuisine meals served at Destinn Dhela Retreat",
  },
  {
    src: "/destinn/new-food-b.webp",
    alt: "Signature culinary spread prepared at Sir Jim's Dining",
  },
  {
    src: "/destinn/new-food-c.webp",
    alt: "Comfort dining selections served at Destinn Dhela Retreat",
  },
  {
    src: "/destinn/rooftop.webp",
    alt: "Jim's Sky Grill rooftop dining overlooking forests and mountains",
  },
  {
    src: "/destinn/sports.webp",
    alt: "Indoor games and family gathering lounge at Destinn Dhela Retreat",
  },
  {
    src: "/destinn/garden.webp",
    alt: "Garden gathering spaces illuminated in the evening at Destinn Dhela Retreat",
  },
];

const OUTLETS = [
  {
    name: "Sir Jim's Dining",
    subtitle: "Multi-cuisine · 30 covers",
    icon: LuUtensils,
    description:
      "Kumaoni local dishes alongside Indian, Mughlai, Chinese and South Indian favourites, built to work for families and mixed groups alike.",
  },
  {
    name: "Jim's Sky Grill",
    subtitle: "Rooftop grill · about 35 covers",
    icon: LuFlame,
    description:
      "Grilled delicacies served on the roof with panoramic mountain and greenery views, creating Destinn Dhela's signature evening setting.",
  },
];

export function DestinnDining() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section tone="forest" tight id="dining" aria-labelledby="eat-title">
      <Container className="!max-w-[1280px]">
        <div className="grid grid-cols-1 items-center gap-[clamp(28px,3.8vw,48px)] lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.22fr)]">
          <div className="flex min-w-0 flex-col max-lg:contents lg:order-1">
            <div className="max-lg:order-1">
              <Eyebrow>Food &amp; Togetherness</Eyebrow>
              <H2 id="eat-title">
                <span className="block">Good days deserve</span>
                <span className="block">memorable meals.</span>
              </H2>
            </div>
            <div className="max-lg:order-3">
              <Lead className="max-w-[54ch] lg:mt-5">
                Sir Jim&apos;s Dining serves multi-cuisine comfort and Kumaoni flavours, while Jim&apos;s Sky Grill
                turns dinner into a rooftop evening. Indoor games, gardens and gathering spaces make room for families
                and small celebrations.
              </Lead>

              {/* Ornamental single yellow divider above both outlets (positioned over the visual gap between columns on sm+) */}
              <div aria-hidden="true" className="my-7 flex items-center gap-3">
                <span className="h-[1.5px] flex-1 bg-gradient-to-r from-marigold via-marigold/80 to-marigold/40 sm:flex-[0.75]" />
                <span className="size-1.5 rounded-full bg-marigold" />
                <span className="size-2.5 rotate-45 border-[1.5px] border-marigold bg-forest" />
                <span className="size-1.5 rounded-full bg-marigold" />
                <span className="h-[1.5px] flex-1 bg-gradient-to-l from-marigold via-marigold/80 to-marigold/40" />
              </div>

              <div className="grid gap-7 sm:grid-cols-2">
                {OUTLETS.map((outlet) => {
                  const Icon = outlet.icon;
                  return (
                    <div
                      key={outlet.name}
                      className="flex min-w-0 flex-col"
                    >
                      <span
                        aria-hidden="true"
                        className="flex size-10 items-center justify-center rounded-full border border-marigold/40 bg-forest-deep text-marigold"
                      >
                        <Icon className="size-4.5" />
                      </span>
                      <h3 className="mt-5 text-h3 text-sand">{outlet.name}</h3>
                      <span className="mt-1.5 block text-[0.875rem] font-medium italic tracking-[0.04em] text-marigold">
                        {outlet.subtitle}
                      </span>
                      <p className="mt-3 text-base leading-[1.6] text-sand-soft">
                        {outlet.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="group relative h-[360px] w-full min-w-0 overflow-hidden rounded-card bg-forest-deep shadow-[0_18px_42px_rgba(0,0,0,0.28)] max-lg:order-2 sm:h-[460px] lg:order-2 lg:h-[600px]">
            <Swiper
              modules={[Autoplay, Keyboard]}
              loop
              speed={700}
              slidesPerView={1}
              spaceBetween={0}
              grabCursor
              keyboard={{ enabled: true }}
              autoplay={{ delay: 3800, disableOnInteraction: false, pauseOnMouseEnter: true }}
              onSwiper={(instance) => {
                setSwiper(instance);
                setActiveIndex(instance.realIndex);
              }}
              onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
              className="h-full w-full select-none [&_img]:pointer-events-none [&_img]:select-none"
            >
              {DINING_SLIDES.map((slide, idx) => (
                <SwiperSlide key={slide.src} className="relative h-full w-full overflow-hidden">
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      preload={idx === 0}
                      draggable={false}
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <SliderNavButton
              direction="prev"
              onClick={() => swiper?.slidePrev()}
              label="Previous dining photo"
              className="absolute top-1/2 left-3.5 z-20 -translate-y-1/2"
            />
            <SliderNavButton
              direction="next"
              onClick={() => swiper?.slideNext()}
              label="Next dining photo"
              className="absolute top-1/2 right-3.5 z-20 -translate-y-1/2"
            />

            <div
              className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-2"
              aria-label="Dining photo pagination"
            >
              {DINING_SLIDES.map((_, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => swiper?.slideToLoop(idx)}
                    aria-label={`View dining photo ${idx + 1}`}
                    aria-current={active ? "true" : undefined}
                    className={cx(
                      "h-2 cursor-pointer rounded-full transition-all duration-300",
                      active ? "w-6 bg-white shadow-sm" : "w-2 bg-white/55 hover:bg-white/85",
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
