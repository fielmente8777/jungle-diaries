"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LuArrowLeft, LuArrowRight, LuBedDouble, LuCompass, LuX } from "react-icons/lu";
import { GALLERY_ITEMS, type GalleryCategory } from "@/lib/gallery-data";
import { openPlanTripModal } from "./plan-trip-modal";
import { cx } from "./ui";

const TABS: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All Images" },
  { id: "amaltas", label: "Amaltas Villa" },
  { id: "destinn", label: "Destinn Dhela Retreat" },
];

const CTA_BTN_SHARED =
  "inline-flex items-center gap-2 rounded-card border-[1.5px] border-transparent text-[0.875rem] font-semibold tracking-[0.04em] text-gold-ink uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-sand hover:bg-transparent hover:text-sand active:border-sand active:bg-transparent active:text-sand max-sm:w-full max-sm:justify-center max-sm:whitespace-nowrap max-sm:px-4 max-sm:py-3";
const CTA_SECONDARY_CLS = cx(CTA_BTN_SHARED, "bg-white px-6 py-2.5");

export function GalleryView() {
  const [activeTab, setActiveTab] = useState<GalleryCategory>("all");
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeTab === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const activeImage = selectedIdx !== null ? filteredItems[selectedIdx] : null;

  const handlePrev = useCallback(() => {
    setSelectedIdx((curr) => {
      if (curr === null) return null;
      return curr === 0 ? filteredItems.length - 1 : curr - 1;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setSelectedIdx((curr) => {
      if (curr === null) return null;
      return curr === filteredItems.length - 1 ? 0 : curr + 1;
    });
  }, [filteredItems.length]);

  const handleClose = useCallback(() => {
    setSelectedIdx(null);
  }, []);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIdx, handleClose, handlePrev, handleNext]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (selectedIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIdx]);

  const thumbnailsRef = useRef<HTMLDivElement>(null);

  // Scroll thumbnail bar horizontally without scrolling the main viewport
  useEffect(() => {
    const container = thumbnailsRef.current;
    if (!container || selectedIdx === null) return;
    const activeThumb = container.children[selectedIdx] as HTMLElement | undefined;
    if (!activeThumb) return;
    const targetLeft = activeThumb.offsetLeft - container.clientWidth / 2 + activeThumb.clientWidth / 2;
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, [selectedIdx]);

  return (
    <div className="w-full">
      {/* Filter Tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5 max-sm:flex-nowrap max-sm:gap-1.5 sm:gap-3">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedIdx(null);
              }}
              className={cx(
                "inline-flex cursor-pointer items-center rounded-card px-5 py-2.5 text-[0.92rem] font-medium tracking-[0.02em] transition-all duration-200 max-sm:whitespace-nowrap max-sm:px-2.5 max-sm:py-2 max-sm:text-[0.76rem] max-[359px]:px-2 max-[359px]:text-[0.7rem]",
                isActive
                  ? "bg-gold text-gold-ink font-semibold shadow-xs"
                  : "border border-line bg-paper text-ink hover:border-gold/60 hover:text-ink",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            onClick={() => setSelectedIdx(index)}
            className="group relative cursor-pointer overflow-hidden rounded-card border border-line/40 bg-paper shadow-xs"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                loading="lazy"
              />

              {/* Property name badge at top */}
              <div className="pointer-events-none absolute top-2.5 left-2.5 z-10">
                <span className="inline-flex w-fit items-center rounded-[5px] border border-white/25 bg-black/25 px-1.5 py-[3px] text-[0.6875rem] leading-none font-semibold tracking-[0.04em] text-white uppercase shadow-xs backdrop-blur-[12px]">
                  {item.property}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal rendered on document.body so ancestor transforms cannot affect fixed positioning */}
      {activeImage &&
        selectedIdx !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
            className="fixed inset-0 z-[9999] flex h-dvh w-screen flex-col justify-between overflow-hidden bg-black/92 p-3 backdrop-blur-md select-none sm:p-5"
            onClick={handleClose}
          >
          {/* Top Bar: Counter & Close button */}
          <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between pt-1 pb-2">
            <span
              onClick={(e) => e.stopPropagation()}
              className="rounded-card bg-white/10 px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-white/90 backdrop-blur-xs sm:text-sm"
            >
              {selectedIdx + 1} / {filteredItems.length}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              aria-label="Close"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <LuX className="size-5" aria-hidden="true" />
            </button>
          </div>

          {/* Middle: Left/Right arrows & Centered Main Image (clicking outside photo closes modal) */}
          <div className="relative my-2 flex min-h-0 w-full flex-1 items-center justify-center px-12 sm:px-16">
            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-2 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 sm:left-4 sm:size-11"
                >
                  <LuArrowLeft className="size-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next image"
                  className="absolute top-1/2 right-2 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-4 sm:size-11"
                >
                  <LuArrowRight className="size-5" aria-hidden="true" />
                </button>
              </>
            )}

            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              width={1440}
              height={1080}
              priority
              sizes="(min-width: 1200px) 1000px, 88vw"
              onClick={(e) => e.stopPropagation()}
              className="h-auto max-h-[66vh] w-auto max-w-[84vw] rounded-card object-contain shadow-2xl sm:max-h-[72vh] sm:max-w-[78vw]"
            />
          </div>

          {/* Bottom Thumbnail Strip */}
          {filteredItems.length > 1 && (
            <div className="z-20 flex w-full justify-center px-2 pt-1 pb-1">
              <div
                ref={thumbnailsRef}
                onClick={(e) => e.stopPropagation()}
                className="flex max-w-[92vw] items-center gap-2 overflow-x-auto rounded-card bg-black/50 px-2.5 py-2 backdrop-blur-xs [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:max-w-[760px]"
              >
                {filteredItems.map((item, idx) => {
                  const isActive = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={cx(
                        "relative h-12 w-16 flex-none cursor-pointer overflow-hidden rounded-lg transition-all duration-200 sm:h-14 sm:w-20",
                        isActive
                          ? "z-10 scale-105 opacity-100 ring-2 ring-gold"
                          : "opacity-50 ring-1 ring-white/20 hover:opacity-90",
                      )}
                    >
                      <Image
                        src={item.src}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          </div>,
          document.body,
        )}

      {/* Bottom CTA block */}
      <div className="mt-20 rounded-card border border-sand-line bg-forest-deep p-8 sm:p-12 text-center text-sand">
        <span className="inline-block -rotate-2 font-hand text-[1.25rem] text-marigold sm:text-[1.5rem]">
          A stay crafted around nature & silence
        </span>
        <h3 className="mt-2 font-display text-h2 text-sand">
          Plan your Corbett getaway with us
        </h3>
        <p className="mx-auto mt-3 max-w-[840px] font-hand text-[1.125rem] leading-[1.5] text-sand-soft sm:text-[1.25rem]">
          Whether you choose the intimate sanctuary of Amaltas Villa or the rooftop pool vistas of Destinn Dhela Retreat, we are here to craft your journey.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 max-sm:flex-col max-sm:items-stretch sm:gap-4">
          <button
            type="button"
            onClick={openPlanTripModal}
            className={cx(CTA_BTN_SHARED, "cursor-pointer bg-gold px-7 py-3")}
          >
            <LuCompass className="size-[18px] flex-none" aria-hidden="true" />
            Plan a trip
          </button>
          <Link href="/amaltas-villa" className={CTA_SECONDARY_CLS}>
            <LuBedDouble className="size-4 flex-none" aria-hidden="true" />
            Explore Amaltas Villa
          </Link>
          <Link href="/destinn-dhela-retreat" className={CTA_SECONDARY_CLS}>
            <LuBedDouble className="size-4 flex-none" aria-hidden="true" />
            Explore Destinn Dhela
          </Link>
        </div>
      </div>
    </div>
  );
}

