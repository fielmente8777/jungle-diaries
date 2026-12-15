"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import {
  LuBed,
  LuBedDouble,
  LuCalendar,
  LuDoorOpen,
  LuHouse,
  LuKeyRound,
  LuSofa,
} from "react-icons/lu";
import { Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { cx } from "./ui";

type ZoneItem = {
  name: string;
  season: string;
  note: string;
  room: string | null;
  icon: IconType;
};

const ZONES: ZoneItem[] = [
  {
    name: "Dhela",
    season: "Open all year",
    note: "Year-round entry near Dhela Road",
    room: null,
    icon: LuHouse,
  },
  {
    name: "Jhirna",
    season: "Open all year",
    note: "Year-round southern forest zone",
    room: "Jhirna Room",
    icon: LuKeyRound,
  },
  {
    name: "Bijrani",
    season: "Opens 15 October",
    note: "Sal forests & open grasslands",
    room: "Bijrani Room",
    icon: LuBed,
  },
  {
    name: "Durga Devi",
    season: "Opens 15 October",
    note: "Hilly riverine terrain & birding",
    room: "Durgadevi Room",
    icon: LuDoorOpen,
  },
  {
    name: "Dhikala",
    season: "Opens 15 November",
    note: "Corbett's iconic vast grassland",
    room: "Dhikala Family Suite",
    icon: LuSofa,
  },
];

export function ZonesTable() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <Swiper
        modules={[Autoplay, Keyboard]}
        loop
        speed={600}
        grabCursor
        autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        keyboard={{ enabled: true }}
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 16 },
          1024: { slidesPerView: 3, spaceBetween: 18 },
        }}
        onSwiper={(instance) => {
          setSwiper(instance);
          setActiveIndex(instance.realIndex);
        }}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
        className="!pt-1.5 !pb-2 select-none [&_.swiper-wrapper]:items-stretch"
      >
        {ZONES.map((z) => {
          const ZoneIcon = z.icon;
          const FooterIcon = z.room ? LuBedDouble : LuCalendar;
          return (
            <SwiperSlide key={z.name} className="!h-auto flex">
              <article className="tone-paper group flex w-full min-w-0 flex-col rounded-card border border-gold/30 bg-paper p-5 text-ink shadow-[0_8px_22px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_28px_rgba(0,0,0,0.28)]">
                <div className="flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-10 flex-none items-center justify-center rounded-full border border-gold/45 bg-[#FAF6EE] text-(--eyebrow) transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
                  >
                    <ZoneIcon className="size-4.5" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-[#FAF6EE] px-3 py-1 text-small font-semibold text-ink">
                    <LuCalendar className="size-3.5 flex-none text-(--eyebrow)" aria-hidden="true" />
                    {z.season}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[1.45rem] leading-[1.15] text-ink">
                  {z.name}
                </h3>
                <p className="mt-2 text-base leading-[1.55] text-ink-soft">
                  {z.note}
                </p>

                <div className="mt-auto pt-4">
                  <span className="inline-flex items-center gap-2 text-small font-medium text-ink-soft">
                    <FooterIcon className="size-4 flex-none text-(--eyebrow)" aria-hidden="true" />
                    {z.room ? `Amaltas stay · ${z.room}` : "Open through the year"}
                  </span>
                </div>
              </article>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="mt-5 flex items-center justify-center gap-2" aria-label="Safari zone slide pagination">
        {ZONES.map((z, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={z.name}
              type="button"
              onClick={() => swiper?.slideToLoop(idx)}
              aria-label={`View ${z.name} zone`}
              aria-current={active ? "true" : undefined}
              className={cx(
                "h-2 cursor-pointer rounded-full transition-all duration-300",
                active ? "w-6 bg-gold" : "w-2 bg-sand/40 hover:bg-sand/75",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
