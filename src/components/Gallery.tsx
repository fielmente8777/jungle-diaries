"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { GalleryProps } from "@/app/amaltas-villa/pagedata";
import { Container, Eyebrow, H2, Lead, Section, SliderNavButton } from "./ui";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/effect-coverflow";

export function Gallery({
  data,
  tone = "paper",
}: {
  data: GalleryProps;
  tone?: "paper" | "paper-2" | "forest" | "deep";
}) {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  if (!data?.images?.length) return null;

  return (
    <Section
      id="gallery"
      tone={tone}
      aria-labelledby="property-gallery-title"
      className="overflow-hidden border-b border-(--rule) py-10 sm:py-14"
    >
      <Container>
        <div className="mb-7 text-center sm:mb-9">
          <Eyebrow>{data.tag}</Eyebrow>
          <H2 id="property-gallery-title" className="mt-1">
            {data.heading}
          </H2>
          {data.subtext && (
            <Lead className="mx-auto mt-3">
              {data.subtext}
            </Lead>
          )}
        </div>

        <div className="gallery-carousel">
          <Swiper
            modules={[EffectCoverflow, Navigation, Autoplay, Keyboard]}
            onSwiper={setSwiperInstance}
            effect="coverflow"
            grabCursor
            centeredSlides
            loop={data.images.length >= 4}
            speed={800}
            preventInteractionOnTransition
            keyboard={{ enabled: true }}
            coverflowEffect={{
              rotate: 0,
              stretch: "24%",
              depth: 260,
              modifier: 2.2,
              slideShadows: false,
            }}
            slidesPerView={1}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 0 },
              640: { slidesPerView: 1.15, spaceBetween: 10 },
              768: { slidesPerView: 1.35, spaceBetween: 20 },
              1024: { slidesPerView: 1.38, spaceBetween: 24 },
            }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            className="w-full !overflow-visible select-none [&_img]:pointer-events-none [&_img]:select-none"
          >
            {data.images.map((src, index) => (
              <SwiperSlide key={src} className="flex items-center justify-center">
                <div className="group/slide relative aspect-[16/10] w-full overflow-hidden rounded-card shadow-lg [transform:translateZ(0)]">
                  <Image
                    src={src}
                    alt={`${data.heading} ${index + 1}`}
                    fill
                    loading="eager"
                    sizes="(max-width: 767px) 100vw, 720px"
                    className="rounded-card object-cover transition-transform duration-700 ease-out group-hover/slide:scale-105"
                    draggable={false}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {data.images.length > 1 && (
            <>
              <SliderNavButton
                direction="prev"
                onClick={() => swiperInstance?.slidePrev()}
                label="Previous gallery photo"
                className="gallery-control--prev absolute top-1/2 z-50 -translate-y-1/2"
              />
              <SliderNavButton
                direction="next"
                onClick={() => swiperInstance?.slideNext()}
                label="Next gallery photo"
                className="gallery-control--next absolute top-1/2 z-50 -translate-y-1/2"
              />
            </>
          )}
        </div>
      </Container>
    </Section>
  );
}

export default Gallery;
