"use client";

import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import { Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import type { Review, StayProperty } from "@/lib/reviews";
import { Container, cx, Eyebrow, Section, SliderNavButton, TextLink } from "./ui";

function StarIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 0 0-1.176 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
    </svg>
  );
}

function Stars() {
  return (
    <span aria-hidden="true" className="flex gap-1 text-marigold">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className="size-4" />
      ))}
    </span>
  );
}

function QuoteMark() {
  return (
    <svg viewBox="0 0 26 20" fill="currentColor" aria-hidden="true" className="h-[18px] w-6 text-[#B89867]">
      <path d="M9.4 2.5C6 4.2 3.8 7.5 3.6 11.4c0 2.8 1.9 4.9 4.4 4.9 2.2 0 3.9-1.7 3.9-3.9 0-2-1.4-3.6-3.4-3.8.4-2 1.7-3.7 3.5-4.8L9.4 2.5Zm10.6 0c-3.4 1.7-5.6 5-5.8 8.9 0 2.8 1.9 4.9 4.4 4.9 2.2 0 3.9-1.7 3.9-3.9 0-2-1.4-3.6-3.4-3.8.4-2 1.7-3.7 3.5-4.8L20 2.5Z" />
    </svg>
  );
}

function GoogleIcon({ className = "size-4 flex-none" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.22 1.16-3.23 0-5.97-2.18-6.95-5.11H1.05v3.14C3.06 21.18 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.05 14.04A7.18 7.18 0 0 1 4.67 12c0-.71.13-1.4.38-2.04V6.82H1.05A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.05 5.18l4-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.85c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.06 2.82 1.05 6.82l4 3.14c.98-2.93 3.72-5.11 6.95-5.11Z"
      />
    </svg>
  );
}

function MakeMyTripLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/makemytrip-logo.svg"
      alt="MakeMyTrip"
      width={1558}
      height={496}
      className={cx("flex-none object-contain", className)}
    />
  );
}

function truncateQuote(quote: string, limit = 70) {
  if (quote.length <= limit) return { text: quote, truncated: false };
  const sliced = quote.slice(0, limit);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced;
  return { text: `${cut.replace(/[.,;:\s]+$/, "")}...`, truncated: true };
}

type RatingInfo = { score: string; source: string; label?: string };

type ReviewsProps = {
  reviews: Review[];
  title: string;
  eyebrow?: string;
  intro?: ReactNode;
  rating?: RatingInfo;
  ratings?: RatingInfo[];
  more?: { href: string; label: string } | Array<{ href: string; label: string }>;
  showFilter?: boolean;
  tone?: "paper" | "paper-2" | "forest" | "deep";
  id?: string;
};

type FilterValue = "all" | StayProperty;

const FILTERS: Array<{ id: FilterValue; label: string }> = [
  { id: "all", label: "All Stays" },
  { id: "Amaltas Villa", label: "Amaltas Villa" },
  { id: "Destinn Dhela", label: "Destinn Dhela" },
];

export function Reviews({
  reviews,
  title,
  eyebrow = "Guests reviews",
  intro,
  rating,
  ratings,
  more,
  showFilter = false,
  tone = "paper",
  id = "reviews",
}: ReviewsProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const titleId = `${id}-title`;

  const visibleReviews = useMemo(() => {
    if (!showFilter || filter === "all") return reviews;
    return reviews.filter((r) => r.property === filter);
  }, [reviews, showFilter, filter]);

  const ratingList = ratings ?? (rating ? [rating] : []);
  const moreList = more ? (Array.isArray(more) ? more : [more]) : [];

  return (
    <Section tone={tone} id={id} aria-labelledby={titleId}>
      <Container>
        <div className="mb-[clamp(24px,3.2vw,36px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border-b border-(--rule) pb-[clamp(20px,3vw,28px)]">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id={titleId} className="text-h2">
              {title}
            </h2>
            {intro && <p className="mt-4 max-w-[52ch] text-lead text-(--soft)">{intro}</p>}
          </div>
          {ratingList.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-card border border-marigold/30 bg-forest p-1.5">
              {ratingList.map((r) => (
                <div
                  key={`${r.label ?? ""}-${r.source}`}
                  title={r.label ? `${r.label} on ${r.source}` : r.source}
                  className="inline-flex items-center gap-1.5 rounded-card bg-white px-2.5 py-1.5 text-[0.75rem] font-semibold text-ink shadow-xs"
                >
                  {r.source === "Google" ? (
                    <>
                      <GoogleIcon className="size-3.5 flex-none" />
                      <span>Google</span>
                    </>
                  ) : r.source === "MakeMyTrip" ? (
                    <MakeMyTripLogo className="h-[16px] w-auto" />
                  ) : (
                    <span>{r.source}</span>
                  )}
                  <span className="font-bold tabular-nums text-[0.75rem]">{r.score}</span>
                  <StarIcon className="size-3.5 flex-none text-marigold" />
                  <span className="sr-only">
                    {r.label ? `${r.label}: ` : ""}Rated {r.score} out of 5 on {r.source}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {showFilter && (
          <div className="mb-7 flex flex-wrap gap-2.5" role="group" aria-label="Filter reviews by stay">
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    setActiveIndex(0);
                  }}
                  className={cx(
                    "inline-flex cursor-pointer items-center rounded-card px-4 py-2 text-[0.9rem] font-semibold transition-colors",
                    active
                      ? "bg-gold text-gold-ink"
                      : "border border-(--rule) bg-transparent text-inherit hover:border-gold",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <Swiper
          key={filter}
          modules={[Autoplay, Keyboard]}
          loop={visibleReviews.length > 3}
          speed={600}
          grabCursor
          autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          keyboard={{ enabled: true }}
          spaceBetween={20}
          slidesPerView={1.12}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          onSwiper={(instance) => {
            setSwiper(instance);
            setActiveIndex(instance.realIndex);
          }}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
          className="!pt-3 !pb-4 select-none [&_.swiper-wrapper]:items-stretch"
        >
          {visibleReviews.map((r) => {
            const key = `${r.property}-${r.name}`;
            const { text: shortQuote, truncated } = truncateQuote(r.quote);
            const isExpanded = Boolean(expanded[key]);
            const initial = r.name.trim().charAt(0).toUpperCase() || "G";
            const baseMeta = r.from ? `${r.party} · ${r.from}` : r.party;
            const meta = showFilter ? `${baseMeta} · ${r.property}` : baseMeta;

            return (
              <SwiperSlide key={key} className="!h-auto flex">
                <figure className="m-0 flex w-full flex-col rounded-card border border-line bg-paper p-[clamp(22px,2.4vw,28px)] text-ink shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <Stars />
                    <span className="rounded-card bg-forest px-3 py-1 text-[0.75rem] leading-none font-bold text-marigold tabular-nums">
                      5 / 5
                    </span>
                  </div>

                  <div className="mt-4 mb-4">
                    <QuoteMark />
                  </div>

                  <blockquote className="m-0 mb-6 text-[1rem] leading-[1.625] text-ink">
                    {truncated && !isExpanded ? shortQuote : r.quote}{" "}
                    {truncated && (
                      <button
                        type="button"
                        onClick={() => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }))}
                        className="cursor-pointer border-b border-ink pb-px text-[0.875rem] font-semibold tracking-[0.06em] text-ink uppercase hover:text-note"
                      >
                        {isExpanded ? "Read less" : "Read more"}
                      </button>
                    )}
                  </blockquote>

                  <figcaption className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex size-10 flex-none items-center justify-center rounded-full bg-forest font-display text-[1.125rem] text-marigold"
                      >
                        {initial}
                      </span>
                      <div className="min-w-0">
                        <span className="block truncate text-[1rem] font-semibold leading-tight text-ink">
                          {r.name}
                        </span>
                        <span className="mt-0.5 block truncate text-[0.8125rem] text-ink-soft">
                          {meta}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex flex-none items-center gap-1.5 text-[0.875rem] leading-none font-semibold text-ink">
                      {r.source === "Google" ? (
                        <>
                          <GoogleIcon className="size-4 flex-none" />
                          <span>Google</span>
                        </>
                      ) : r.source === "MakeMyTrip" ? (
                        <MakeMyTripLogo className="h-[22px] w-auto" />
                      ) : (
                        <span>{r.source}</span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {visibleReviews.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4" aria-label="Review slide pagination">
            <SliderNavButton
              direction="prev"
              onClick={() => swiper?.slidePrev()}
              label="Previous review"
            />
            <div className="flex items-center gap-2">
              {visibleReviews.map((r, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={`${r.property}-${r.name}-dot`}
                    type="button"
                    onClick={() => (swiper?.params.loop ? swiper.slideToLoop(idx) : swiper?.slideTo(idx))}
                    aria-label={`View review ${idx + 1}`}
                    aria-current={active ? "true" : undefined}
                    className={cx(
                      "h-2 cursor-pointer rounded-full transition-all duration-300",
                      active ? "w-6 bg-gold" : "w-2 bg-current opacity-30 hover:opacity-60",
                    )}
                  />
                );
              })}
            </div>
            <SliderNavButton
              direction="next"
              onClick={() => swiper?.slideNext()}
              label="Next review"
            />
          </div>
        )}

        {moreList.length > 0 && (
          <div className="mt-[clamp(24px,3vw,36px)] flex flex-wrap gap-x-7 gap-y-3">
            {moreList.map((item) => (
              <TextLink key={item.href} href={item.href}>
                {item.label}
              </TextLink>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
