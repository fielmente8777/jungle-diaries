"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { cx, SliderNavButton } from "./ui";

export type AmaltasRoom = {
  eyebrow: string;
  name: string;
  description: string;
  tags: string[];
  images: string[];
};

function RoomCard({ room }: { room: AmaltasRoom }) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  return (
    <article className="group flex w-full min-w-0 flex-col overflow-hidden rounded-card border border-line/70 bg-[#FAF6EE] text-ink shadow-sm md:w-[calc(50%-12px)] lg:w-[calc(33.333333%-16px)]">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-forest">
        <Swiper
          modules={[Keyboard]}
          loop={room.images.length > 1}
          speed={450}
          grabCursor
          keyboard={{ enabled: true }}
          slidesPerView={1}
          onSwiper={(instance) => {
            setSwiper(instance);
            setActive(instance.realIndex);
          }}
          onSlideChange={(instance) => setActive(instance.realIndex)}
          className="h-full w-full select-none [&_img]:pointer-events-none [&_img]:select-none"
        >
          {room.images.map((src, idx) => (
            <SwiperSlide key={`${room.name}-${idx}`} className="relative h-full w-full overflow-hidden">
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={src}
                  alt={`${room.name} photo ${idx + 1}`}
                  fill
                  draggable={false}
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 48vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {room.images.length > 1 && (
          <>
            <SliderNavButton
              direction="prev"
              onClick={() => swiper?.slidePrev()}
              label={`Previous photo of ${room.name}`}
              className="absolute top-1/2 left-3.5 z-20 -translate-y-1/2"
            />
            <SliderNavButton
              direction="next"
              onClick={() => swiper?.slideNext()}
              label={`Next photo of ${room.name}`}
              className="absolute top-1/2 right-3.5 z-20 -translate-y-1/2"
            />

            <div
              className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5"
              aria-label={`${room.name} photo pagination`}
            >
              {room.images.map((_, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => (swiper?.params.loop ? swiper.slideToLoop(idx) : swiper?.slideTo(idx))}
                    aria-label={`View photo ${idx + 1} of ${room.name}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cx(
                      "h-1.5 cursor-pointer rounded-full transition-all duration-200",
                      isActive ? "w-4 bg-white" : "w-1.5 bg-white/55 hover:bg-white/85",
                    )}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-[0.875rem] font-semibold tracking-[0.14em] text-[#8F6226] uppercase">
          {room.eyebrow}
        </span>
        <h3 className="mt-2 font-display text-h3 text-ink">{room.name}</h3>
        <p className="mt-2.5 text-base leading-[1.6] text-ink-soft">{room.description}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {room.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-card border border-line px-2.5 py-1 text-label leading-none text-ink-soft"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function VillaVideoCard() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.intersectionRatio >= 0.05),
      { threshold: [0, 0.05, 0.5] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVisible) {
      if (!video.src) {
        video.src = "/amaltas/location-video.mp4";
        video.load();
      }
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVisible]);

  return (
    <article
      ref={containerRef}
      className="relative flex min-h-[380px] w-full min-w-0 overflow-hidden rounded-card bg-forest-deep shadow-sm max-md:aspect-[4/5] md:w-[calc(50%-12px)] lg:w-[calc(33.333333%-16px)]"
    >
      <video
        ref={videoRef}
        poster="/amaltas/image2.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        controlsList="nodownload"
        aria-label="Amaltas Villa property walkthrough video"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </article>
  );
}

export function AmaltasRooms({ rooms }: { rooms: AmaltasRoom[] }) {
  const before = rooms.slice(0, 4);
  const after = rooms.slice(4);

  return (
    <div className="flex flex-wrap justify-center gap-6">
      {before.map((room) => (
        <RoomCard key={room.name} room={room} />
      ))}
      <VillaVideoCard />
      {after.map((room) => (
        <RoomCard key={room.name} room={room} />
      ))}
    </div>
  );
}
