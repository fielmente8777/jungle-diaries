"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { LuBuilding2, LuSparkles, LuTrees, LuUsers } from "react-icons/lu";
import { Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Container, cx, Eyebrow, H2, Lead, Section, SliderNavButton } from "./ui";

const DESTINN_ROOM_SLIDES = [
  {
    src: "/destinn/room1.webp",
    alt: "Destinn Dhela Retreat spacious timber-ceiling room with balcony",
  },
  {
    src: "/destinn/room2.webp",
    alt: "Destinn Dhela Retreat modern furnished guest bedroom",
  },
  {
    src: "/destinn/interior.webp",
    alt: "Contemporary guest room interior at Destinn Dhela Retreat",
  },
  {
    src: "/destinn/exterior.webp",
    alt: "Destinn Dhela Retreat exterior framed by forest trees near Ramnagar",
  },
  {
    src: "/destinn/room-suite-1.jpg",
    alt: "Destinn Dhela Retreat suite bedroom with seating and warm ambient lighting",
  },
  {
    src: "/destinn/room-suite-3.jpg",
    alt: "Destinn Dhela Retreat bright suite with forest-facing balcony curtains",
  },
  {
    src: "/destinn/room-deluxe-2.jpg",
    alt: "Destinn Dhela Retreat peaceful guest room setup",
  },
  {
    src: "/destinn/room-feature.jpg",
    alt: "Spacious double-bed sanctuary at Destinn Dhela Retreat",
  },
  {
    src: "/destinn/bathroom.webp",
    alt: "Modern contemporary en-suite bathroom at Destinn Dhela Retreat",
  },
] as const;

const ROOM_HIGHLIGHTS = [
  { label: "Private balcony with forest-facing views", icon: LuTrees },
  { label: "Modern, contemporary bathrooms", icon: LuSparkles },
  { label: "Lift access & ample on-site parking", icon: LuBuilding2 },
  { label: "Suited to families, couples and small groups", icon: LuUsers },
] as const;

export function DestinnRooms() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [thumbSwiper, setThumbSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [portraitMap, setPortraitMap] = useState<Record<string, boolean>>({});
  const prevIndexRef = useRef(0);

  const syncThumb = useCallback(
    (nextIdx: number) => {
      const len = DESTINN_ROOM_SLIDES.length;
      const prevIdx = prevIndexRef.current;
      prevIndexRef.current = nextIdx;
      if (!thumbSwiper || len <= 1 || nextIdx === prevIdx) return;

      if ((nextIdx - prevIdx + len) % len === 1) {
        thumbSwiper.slideNext();
      } else if ((prevIdx - nextIdx + len) % len === 1) {
        thumbSwiper.slidePrev();
      } else {
        thumbSwiper.slideToLoop(nextIdx);
      }
    },
    [thumbSwiper],
  );

  const handleImageLoad = useCallback((src: string, img: HTMLImageElement) => {
    if (img.naturalWidth > 0 && img.naturalHeight > img.naturalWidth) {
      setPortraitMap((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
    }
  }, []);

  return (
    <Section tone="paper" tight id="rooms" aria-labelledby="destinn-rooms-title">
      <Container className="!max-w-[1280px]">
        <div className="grid grid-cols-1 items-center gap-[clamp(28px,3.8vw,48px)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
          {/* Interactive Room Photo Showcase */}
          <div className="min-w-0 max-lg:order-2">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-card bg-forest shadow-[0_16px_38px_rgba(19,28,21,0.14)] sm:aspect-[16/11]">
              <Swiper
                modules={[Autoplay, Keyboard]}
                loop
                speed={650}
                grabCursor
                keyboard={{ enabled: true }}
                autoplay={{ delay: 4500, disableOnInteraction: false }}
                slidesPerView={1}
                onSwiper={(instance) => {
                  setSwiper(instance);
                  setActiveIndex(instance.realIndex);
                }}
                onSlideChange={(instance) => {
                  const idx = instance.realIndex;
                  setActiveIndex(idx);
                  syncThumb(idx);
                }}
                className="h-full w-full select-none [&_img]:pointer-events-none [&_img]:select-none"
              >
                {DESTINN_ROOM_SLIDES.map((slide, idx) => {
                  const isPortrait = Boolean(portraitMap[slide.src]);
                  return (
                    <SwiperSlide
                      key={slide.src}
                      className={cx(
                        "relative h-full w-full overflow-hidden",
                        isPortrait ? "bg-forest-deep" : "",
                      )}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="(min-width: 1024px) 760px, 100vw"
                        onLoad={(e) => handleImageLoad(slide.src, e.currentTarget)}
                        className={cx(
                          "transition-transform duration-700 ease-out group-hover:scale-105",
                          isPortrait ? "object-contain" : "object-cover",
                        )}
                        priority={idx === 0}
                      />
                    </SwiperSlide>
                  );
                })}
              </Swiper>

              <SliderNavButton
                direction="prev"
                onClick={() => swiper?.slidePrev()}
                label="Previous room photo"
                className="absolute top-1/2 left-3.5 z-10 -translate-y-1/2"
              />
              <SliderNavButton
                direction="next"
                onClick={() => swiper?.slideNext()}
                label="Next room photo"
                className="absolute top-1/2 right-3.5 z-10 -translate-y-1/2"
              />
            </div>

            {/* Thumbnail Strip & Navigation Bar */}
            <div className="mt-3.5 flex items-center justify-between gap-2 px-1 sm:gap-4">
              <button
                type="button"
                onClick={() => swiper?.slidePrev()}
                aria-label="Previous room photo"
                className="shrink-0 cursor-pointer p-1.5 text-[#8F6226] transition-colors hover:text-ink"
              >
                <svg
                  width="26"
                  height="14"
                  viewBox="0 0 26 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M25 7H1M1 7L6.5 1.5M1 7L6.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="min-w-0 flex-1 overflow-hidden">
                <Swiper
                  onSwiper={setThumbSwiper}
                  slidesPerView={3}
                  spaceBetween={8}
                  centeredSlides
                  loop={DESTINN_ROOM_SLIDES.length > 5}
                  speed={500}
                  breakpoints={{
                    480: { slidesPerView: 4, spaceBetween: 8 },
                    640: { slidesPerView: 5, spaceBetween: 8 },
                  }}
                  allowTouchMove={false}
                  watchSlidesProgress
                  className="w-full"
                >
                  {DESTINN_ROOM_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <SwiperSlide key={slide.src} className="!h-auto">
                        <button
                          type="button"
                          onClick={() => swiper?.slideToLoop(idx)}
                          aria-label={`View room photo ${idx + 1}`}
                          aria-current={isActive ? "true" : undefined}
                          className={cx(
                            "group/thumb relative block h-10 w-full cursor-pointer overflow-hidden rounded-[6px] transition-all sm:h-12",
                            isActive
                              ? "border-2 border-gold opacity-100 shadow-xs"
                              : "border border-line/45 opacity-60 hover:opacity-100",
                          )}
                        >
                          <Image
                            src={slide.src}
                            alt=""
                            fill
                            sizes="100px"
                            className="object-cover object-center transition-transform duration-500 ease-out group-hover/thumb:scale-110"
                          />
                        </button>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </div>

              <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                <span className="font-sans text-xs font-semibold text-ink tabular-nums sm:text-sm">
                  {activeIndex + 1}/{DESTINN_ROOM_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={() => swiper?.slideNext()}
                  aria-label="Next room photo"
                  className="shrink-0 cursor-pointer p-1.5 text-[#8F6226] transition-colors hover:text-ink"
                >
                  <svg
                    width="26"
                    height="14"
                    viewBox="0 0 26 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 7H25M25 7L19.5 1.5M25 7L19.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Room Details & Features */}
          <div className="min-w-0 max-lg:contents">
            <div className="max-lg:order-1">
              <Eyebrow>Accommodation</Eyebrow>
              <H2 id="destinn-rooms-title">Designed for quiet, unhurried stays</H2>
              <Lead className="mt-4">
                Kept deliberately spacious, including 450 sq. ft. categories, so a Corbett stay doesn&apos;t feel like a
                stopover between safaris.
              </Lead>
            </div>

            <ul className="grid gap-3 max-lg:order-3 lg:mt-7">
              {ROOM_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="group/item flex items-center gap-3.5 rounded-card border border-line/65 bg-[#FAF6EE] px-4 py-3.5 text-ink shadow-[0_4px_14px_rgba(19,28,21,0.05)] transition-all duration-200 hover:translate-x-1.5 hover:border-gold hover:shadow-xs"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-9 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-200 group-hover/item:border-gold group-hover/item:bg-gold group-hover/item:text-gold-ink"
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="text-base font-medium leading-[1.45] text-ink">{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
