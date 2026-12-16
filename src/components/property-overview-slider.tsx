"use client";

import Image from "next/image";
import { useState } from "react";
import { Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { cx, Note, SliderNavButton } from "./ui";

export type PropertySlide = {
  src: string;
  alt: string;
};

interface PropertyOverviewSliderProps {
  slides: PropertySlide[];
  note: string;
  labelPrefix?: string;
  noteClassName?: string;
  className?: string;
}

export function PropertyOverviewSlider({
  slides,
  note,
  labelPrefix = "property",
  noteClassName,
  className,
}: PropertyOverviewSliderProps) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <figure className={cx("group relative m-0 w-full min-w-0 max-sm:mb-6", className)}>
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-card bg-forest shadow-[0_14px_34px_rgba(19,28,21,0.12)]">
        <Swiper
          modules={[Autoplay, Keyboard]}
          loop={slides.length > 1}
          speed={650}
          slidesPerView={1}
          spaceBetween={0}
          grabCursor
          autoplay={{ delay: 3800, disableOnInteraction: false, pauseOnMouseEnter: true }}
          keyboard={{ enabled: true }}
          onSwiper={(instance) => {
            setSwiper(instance);
            setActiveSlide(instance.realIndex);
          }}
          onSlideChange={(instance) => setActiveSlide(instance.realIndex)}
          className="h-full w-full select-none [&_img]:pointer-events-none [&_img]:select-none"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={slide.src} className="relative h-full w-full overflow-hidden">
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  preload={idx === 0}
                  draggable={false}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {slides.length > 1 && (
          <>
            <SliderNavButton
              direction="prev"
              onClick={() => swiper?.slidePrev()}
              label={`Previous ${labelPrefix} photo`}
              className="absolute top-1/2 left-3.5 z-20 -translate-y-1/2"
            />
            <SliderNavButton
              direction="next"
              onClick={() => swiper?.slideNext()}
              label={`Next ${labelPrefix} photo`}
              className="absolute top-1/2 right-3.5 z-20 -translate-y-1/2"
            />

            <div
              className="absolute inset-x-0 bottom-8 z-10 flex items-center justify-center gap-2"
              aria-label={`${labelPrefix} photo pagination`}
            >
              {slides.map((_, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => swiper?.slideToLoop(idx)}
                    aria-label={`View ${labelPrefix} photo ${idx + 1}`}
                    aria-current={active ? "true" : undefined}
                    className={cx(
                      "h-2 cursor-pointer rounded-full transition-all duration-300",
                      active ? "w-6 bg-white shadow-sm" : "w-2 bg-white/55 hover:bg-white/85",
                    )}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>

      <figcaption className="absolute right-2.5 bottom-[-22px] z-20 max-w-[calc(100%-20px)] rounded-card bg-paper px-3.5 py-1.5 shadow-[0_6px_20px_rgba(0,0,0,.12)] max-sm:bottom-[-38px] lg:-right-1.5">
        <Note className={noteClassName}>{note}</Note>
      </figcaption>
    </figure>
  );
}
