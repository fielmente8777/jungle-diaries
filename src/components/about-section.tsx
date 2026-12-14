"use client";

import Image from "next/image";
import { useState } from "react";
import { Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Container, cx, Eyebrow, H2, Lead, Section, SliderNavButton, TextLink } from "./ui";

type AboutSlide = {
  src: string;
  alt: string;
};

const ABOUT_SLIDES: AboutSlide[] = [
  {
    src: "/new-amaltas/image2.jpg",
    alt: "Amaltas Villa stone cottage and swimming pool in Jim Corbett",
  },
  {
    src: "/new-destinn/banner1.webp",
    alt: "Destinn Dhela Retreat scenic forest and property view in Jim Corbett",
  },
  {
    src: "/new-amaltas/image5.webp",
    alt: "Amaltas Villa forest-facing terrace and lush courtyard",
  },
  {
    src: "/new-amaltas/image6.webp",
    alt: "Amaltas Villa serene boutique stay amidst Corbett woods",
  },
  {
    src: "/new-destinn/banner5.webp",
    alt: "Destinn Dhela Retreat illuminated in the forest evening",
  },
  {
    src: "/new-destinn/banner-new-dx.webp",
    alt: "Destinn Dhela Retreat nature view near Dhela safari zone",
  },
  {
    src: "/new-destinn/banner-new-dy.webp",
    alt: "Destinn Dhela Retreat evening ambiance under the Corbett sky",
  },
];

type AboutTone = "paper" | "paper-2" | "forest" | "deep";

export function AboutSection({ tone = "forest" }: { tone?: AboutTone }) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <Section tone={tone} aria-labelledby="about-home-title">
      <Container>
        <div className="grid grid-cols-1 items-center gap-[clamp(28px,5vw,64px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          {/* Left on desktop / Middle (below heading) on mobile: Auto-sliding image showcase */}
          <div className="group relative aspect-[4/3] w-full min-w-0 overflow-hidden rounded-card border border-(--rule) bg-forest shadow-[0_18px_40px_rgba(0,0,0,0.22)] max-lg:order-2">
            <Swiper
              modules={[Autoplay, Keyboard]}
              loop
              speed={650}
              grabCursor
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              keyboard={{ enabled: true }}
              slidesPerView={1}
              onSwiper={(instance) => {
                setSwiper(instance);
                setActiveSlide(instance.realIndex);
              }}
              onSlideChange={(instance) => setActiveSlide(instance.realIndex)}
              className="h-full w-full select-none [&_img]:pointer-events-none [&_img]:select-none"
            >
              {ABOUT_SLIDES.map((slide, idx) => (
                <SwiperSlide key={idx} className="relative h-full w-full overflow-hidden">
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      draggable={false}
                      sizes="(min-width: 1024px) 580px, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <SliderNavButton
              direction="prev"
              onClick={() => swiper?.slidePrev()}
              label="Previous About Us photo"
              className="absolute top-1/2 left-3.5 z-20 -translate-y-1/2"
            />
            <SliderNavButton
              direction="next"
              onClick={() => swiper?.slideNext()}
              label="Next About Us photo"
              className="absolute top-1/2 right-3.5 z-20 -translate-y-1/2"
            />

            <div
              className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-2.5"
              aria-label="About Us gallery pagination"
            >
              {ABOUT_SLIDES.map((_, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => swiper?.slideToLoop(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    aria-current={active ? "true" : undefined}
                    className={cx(
                      "h-2 cursor-pointer rounded-full transition-all duration-300",
                      active ? "w-7 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.4)]" : "w-2 bg-white/55 hover:bg-white/85",
                    )}
                  />
                );
              })}
            </div>
          </div>

          {/* Right on desktop / Heading first + Body below image on mobile */}
          <div className="min-w-0 max-lg:contents">
            <div className="max-lg:order-1">
              <Eyebrow>About Us</Eyebrow>
              <H2 id="about-home-title" className="max-w-[18ch]">
                Built on a long love of the forest
              </H2>
            </div>
            <div className="max-lg:order-3">
              <Lead className="max-w-[54ch] lg:mt-5">
                Travel is not simply about visiting a destination. It is about a meaningful connection with nature,
                people and experiences.
              </Lead>
              <div className="mt-7">
                <TextLink href="/about">Explore About Us</TextLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
