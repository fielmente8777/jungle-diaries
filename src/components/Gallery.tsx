"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import type { GalleryProps } from "@/app/amaltas-villa/pagedata";
import { ZoomIcon } from "@/utils/icons";
import { cx, Container, Eyebrow, H2, Lead, Section, SliderNavButton } from "./ui";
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [popupIndex, setPopupIndex] = useState<number | null>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);

  const totalSlides = data?.images?.length ?? 0;

  const handleClose = useCallback(() => setPopupIndex(null), []);
  const handlePrev = useCallback(() => {
    if (totalSlides < 2) return;
    setPopupIndex((curr) =>
      curr === null ? null : curr === 0 ? totalSlides - 1 : curr - 1,
    );
  }, [totalSlides]);
  const handleNext = useCallback(() => {
    if (totalSlides < 2) return;
    setPopupIndex((curr) =>
      curr === null ? null : curr === totalSlides - 1 ? 0 : curr + 1,
    );
  }, [totalSlides]);

  useEffect(() => {
    if (popupIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [popupIndex, handleClose, handlePrev, handleNext]);

  useEffect(() => {
    const container = thumbnailsRef.current;
    if (!container || popupIndex === null) return;
    const activeThumb = container.children[popupIndex] as HTMLElement | undefined;
    if (!activeThumb) return;
    const targetLeft =
      activeThumb.offsetLeft - container.clientWidth / 2 + activeThumb.clientWidth / 2;
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, [popupIndex]);

  if (!data?.images?.length) return null;

  const dotCount = Math.min(4, totalSlides);
  const activeDot = activeIndex % dotCount;
  const isDarkTone = tone === "forest" || tone === "deep";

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
            onSwiper={(instance) => {
              setSwiperInstance(instance);
              setActiveIndex(instance.realIndex);
            }}
            onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
            onRealIndexChange={(instance) => setActiveIndex(instance.realIndex)}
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
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      setPopupIndex(index);
                    }}
                    aria-label={`View gallery photo ${index + 1} in full screen`}
                    className="gallery-zoom-btn absolute right-3 bottom-3 z-20 cursor-pointer bg-transparent p-0 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-105 hover:!opacity-100 active:scale-95 sm:right-4 sm:bottom-4 [&_svg]:h-9 [&_svg]:w-9 sm:[&_svg]:h-12 sm:[&_svg]:w-12"
                  >
                    <ZoomIcon />
                  </button>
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

        {dotCount > 1 && (
          <div className="mt-5 flex items-center justify-center gap-2" aria-label="Gallery photo pagination">
            {Array.from({ length: dotCount }, (_, dotIdx) => {
              const targetSlide = (Math.floor(activeIndex / dotCount) * dotCount + dotIdx) % totalSlides;
              const active = dotIdx === activeDot;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() =>
                    totalSlides >= 4
                      ? swiperInstance?.slideToLoop(targetSlide)
                      : swiperInstance?.slideTo(targetSlide)
                  }
                  aria-label={`View gallery section ${dotIdx + 1}`}
                  aria-current={active ? "true" : undefined}
                  className={cx(
                    "h-2 cursor-pointer rounded-full transition-all duration-300",
                    active
                      ? "w-6 bg-gold"
                      : isDarkTone
                        ? "w-2 bg-sand/40 hover:bg-sand/75"
                        : "w-2 bg-ink/25 hover:bg-ink/50",
                  )}
                />
              );
            })}
          </div>
        )}
      </Container>

      {popupIndex !== null &&
        data.images[popupIndex] &&
        typeof document !== "undefined" &&
        createPortal(
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Image Gallery"
            onClick={handleClose}
            className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md transition-all duration-300 ease-in-out"
          >
            <div
              onClick={handleClose}
              className="relative flex h-[100dvh] w-full flex-col items-center justify-center gap-3 p-2 sm:gap-4 sm:p-4 md:gap-6"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClose();
                }}
                aria-label="Close gallery"
                className="absolute top-3 right-3 z-50 cursor-pointer rounded-full bg-black/40 p-2 text-white transition-all duration-200 hover:bg-black/70 active:scale-95 sm:top-5 sm:right-5 sm:p-2.5"
              >
                <MdClose className="text-2xl sm:text-3xl" />
              </button>

              {totalSlides > 1 && (
                <span
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-3 left-3 z-50 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white/80 sm:top-5 sm:left-5 sm:text-sm"
                >
                  {popupIndex + 1} / {totalSlides}
                </span>
              )}

              <div className="relative flex min-h-0 w-full flex-1 items-center justify-center px-10 sm:px-16 md:px-20">
                {totalSlides > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    aria-label="Previous image"
                    className="absolute left-1 z-50 cursor-pointer touch-manipulation rounded-full bg-black/40 p-2 text-white transition-all duration-200 hover:bg-black/70 active:scale-95 sm:left-3 sm:p-3 md:left-5"
                  >
                    <FaChevronLeft className="text-base sm:text-xl md:text-2xl" />
                  </button>
                )}

                <Image
                  src={data.images[popupIndex]}
                  alt={`${data.heading} ${popupIndex + 1}`}
                  width={1440}
                  height={1080}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 85vw, 75vw"
                  priority
                  onClick={(e) => e.stopPropagation()}
                  className="h-auto max-h-full w-auto max-w-full rounded-xl object-contain shadow-2xl sm:rounded-2xl"
                />

                {totalSlides > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    aria-label="Next image"
                    className="absolute right-1 z-50 cursor-pointer touch-manipulation rounded-full bg-black/40 p-2 text-white transition-all duration-200 hover:bg-black/70 active:scale-95 sm:right-3 sm:p-3 md:right-5"
                  >
                    <FaChevronRight className="text-base sm:text-xl md:text-2xl" />
                  </button>
                )}
              </div>

              {totalSlides > 1 && (
                <div
                  ref={thumbnailsRef}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-10 flex max-w-[calc(100vw-1rem)] gap-2 overflow-x-auto px-2 py-2 sm:max-w-[85vw] sm:gap-3 sm:py-2.5 md:max-w-3xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                >
                  {data.images.map((image, index) => (
                    <button
                      key={`${image}-thumb-${index}`}
                      type="button"
                      onClick={() => setPopupIndex(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-current={popupIndex === index ? "true" : undefined}
                      className={`relative shrink-0 cursor-pointer touch-manipulation overflow-hidden rounded-lg border-2 transition-all duration-200 sm:rounded-xl ${
                        popupIndex === index
                          ? "scale-105 border-white opacity-100"
                          : "border-transparent opacity-50 hover:opacity-80"
                      }`}
                      style={{
                        width: "clamp(3rem, 8vw, 5rem)",
                        height: "clamp(3rem, 8vw, 5rem)",
                      }}
                    >
                      <Image
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>,
          document.body,
        )}
    </Section>
  );
}

export default Gallery;
