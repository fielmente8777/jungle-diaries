"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  FaEnvelope,
  FaPhone,
  FaUser,
  FaUsers,
} from "react-icons/fa6";
import { LuChevronDown, LuMinus, LuPlus } from "react-icons/lu";
import { Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { formatDisplayRange, submitBookingLead, toIsoDate, validateBookingFields, type BookingErrors } from "@/lib/booking";
import { COUNTRIES } from "@/lib/countries";
import { BookNowIcon, Container, cx } from "./ui";

type Slide = {
  src: string;
  alt: string;
};

const HERO_SLIDES: Slide[] = [
  { src: "/new-destinn/banner1.webp", alt: "Destinn Dhela Retreat scenic forest and property view in Jim Corbett" },
  { src: "/new-amaltas/image2.jpg", alt: "Amaltas Villa stone cottage and swimming pool in Jim Corbett" },
  { src: "/new-destinn/banner2.webp", alt: "Destinn Dhela Retreat rooftop infinity pool overlooking the greenery" },
  { src: "/new-amaltas/image5.webp", alt: "Amaltas Villa forest-facing terrace and lush courtyard" },
  { src: "/new-destinn/banner-new-dx.webp", alt: "Destinn Dhela Retreat nature view near Dhela safari zone" },
  { src: "/new-amaltas/image6.webp", alt: "Amaltas Villa serene boutique stay amidst Corbett woods" },
  { src: "/new-destinn/banner-new-dy.webp", alt: "Destinn Dhela Retreat evening ambiance under the Corbett sky" },
];

const fieldWrap =
  "flex min-h-[60px] items-center gap-2.5 rounded-card border bg-[#F5F5F5] px-3.5 py-2 text-ink transition-colors focus-within:bg-white [&_input]:outline-none [&_select]:outline-none";

export function HomeHero() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section
      aria-labelledby="hero-title"
      className="group tone-photo relative isolate flex min-h-[600px] flex-col justify-end overflow-hidden px-(--gutter) pt-[clamp(90px,10vw,140px)] pb-[118px] sm:min-h-[680px] sm:pb-[126px] lg:min-h-[740px]"
    >
      {/* Full-bleed background photo carousel */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Swiper
          modules={[Autoplay, Keyboard]}
          loop
          speed={700}
          slidesPerView={1}
          spaceBetween={0}
          grabCursor
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          keyboard={{ enabled: true }}
          onSwiper={(instance) => {
            setSwiper(instance);
            setActiveSlide(instance.realIndex);
          }}
          onSlideChange={(instance) => setActiveSlide(instance.realIndex)}
          className="h-full w-full select-none [&_img]:pointer-events-none [&_img]:select-none"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <SwiperSlide key={idx} className="relative h-full w-full overflow-hidden">
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  draggable={false}
                  preload={idx === 0}
                  sizes="100vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <Container className="pointer-events-none relative z-10 my-auto text-center select-none">
        <div className="mx-auto max-w-[920px]">
          <p className="inline-flex min-h-[34px] items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-[12px] sm:text-[12px]">
            Jim Corbett · Ramnagar · Uttarakhand
          </p>

          <h1
            id="hero-title"
            className="mx-auto mt-6 text-hero max-sm:text-[clamp(1.45rem,6.9vw,2.35rem)] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)]"
          >
            <span className="block max-sm:whitespace-nowrap">Your journey. Your story.</span>
            <span className="block max-sm:whitespace-nowrap">
              Our <em className="text-marigold italic">wild</em> connection.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[58ch] text-lead text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
            Jungle Diaries is a travel and wildlife company based in Jim Corbett. We run two stays on Dhela Road in
            Ramnagar, plan safaris with people who know the forest, and put together journeys across Uttarakhand.
          </p>
        </div>
      </Container>

      <div
        className="absolute inset-x-0 bottom-[92px] z-20 flex items-center justify-center gap-3.5 sm:bottom-[96px]"
        aria-label="Hero slide pagination"
      >
        {HERO_SLIDES.map((_, idx) => {
          const active = idx === activeSlide;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => swiper?.slideToLoop(idx)}
              aria-label={`View banner image ${idx + 1}`}
              aria-current={active ? "true" : undefined}
              className={cx(
                "h-2.5 cursor-pointer rounded-full transition-all duration-300",
                active ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80",
              )}
            />
          );
        })}
      </div>
    </section>
  );
}

export function QuickBookingBar() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [startDate, endDate] = dateRange;

  const [errors, setErrors] = useState<BookingErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{ crmSaved: boolean; whatsappUrl: string } | null>(null);
  const guestsRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  useEffect(() => {
    if (!guestsOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (guestsRef.current && !guestsRef.current.contains(e.target as Node)) {
        setGuestsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGuestsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [guestsOpen]);

  const guestSummary = `${adults} ${adults === 1 ? "Adult" : "Adults"}${
    children > 0 ? `, ${children} ${children === 1 ? "Child" : "Children"}` : ""
  }`;

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateBookingFields({ name, phone, email, startDate });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedInfo(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const description = [
        `Check-in: ${toIsoDate(startDate)}`,
        ...(endDate ? [`Check-out: ${toIsoDate(endDate)}`] : []),
        `Guests: ${guestSummary}`,
      ].join("\n");

      const whatsappMessage = [
        `Hello Jungle Diaries, this is ${name.trim()}.`,
        "I'd like to enquire / book a Corbett stay or trip.",
        "",
        `Phone: ${code} ${phone.trim()}`,
        `Email: ${email.trim()}`,
        `Guests: ${guestSummary}`,
        `Dates: ${formatDisplayRange(startDate, endDate)}`,
      ].join("\n");

      const res = await submitBookingLead({
        name,
        countryCode: code,
        phone,
        email,
        startDate,
        endDate,
        description,
        formLocation: "home_hero_banner",
        extraData: { adults, children },
        whatsappMessage,
      });

      setSubmittedInfo(res);
      if (res.crmSaved) {
        setName("");
        setPhone("");
        setEmail("");
        setDateRange([null, null]);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative z-20 bg-forest-deep px-(--gutter) pt-px pb-7 sm:pb-9">
      <Container>
        <div className="mx-auto -mt-[76px] max-w-[1200px] rounded-card bg-white text-left text-ink shadow-xl sm:-mt-[78px]">
          <form
            onSubmit={handleEnquiry}
            noValidate
            className="grid grid-cols-1 items-start gap-2.5 p-3.5 sm:grid-cols-2 sm:p-4 lg:grid-cols-3 xl:grid-cols-[1fr_1.15fr_1fr_1.1fr_1.1fr_auto]"
          >
            <div>
              <label
                className={cx(
                  fieldWrap,
                  errors.name ? "border-[#B91C1C]" : "border-transparent focus-within:border-gold",
                )}
              >
                <FaUser className="size-4 flex-none text-ink" aria-hidden="true" />
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-label="Full Name"
                  className="w-full min-w-0 bg-transparent text-base text-ink placeholder:text-ink-soft focus:outline-none focus-visible:outline-none"
                />
              </label>
              {errors.name && <p className="mt-1.5 px-1 text-[0.8rem] text-[#B91C1C]">{errors.name}</p>}
            </div>

            <div>
              <div
                className={cx(
                  fieldWrap,
                  errors.phone ? "border-[#B91C1C]" : "border-transparent focus-within:border-gold",
                )}
              >
                <FaPhone className="size-4 flex-none text-ink" aria-hidden="true" />
                <div className="relative flex shrink-0 items-center">
                  <select
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    aria-label="Country code"
                    style={{ width: `${code.length + 2.5}ch` }}
                    className="cursor-pointer appearance-none bg-transparent pr-4 text-[0.88rem] font-semibold text-ink focus:outline-none focus-visible:outline-none"
                  >
                    {COUNTRIES.map((country, idx) => (
                      <option key={`${country.name}-${idx}`} value={country.code}>
                        {country.code}
                      </option>
                    ))}
                  </select>
                  <LuChevronDown
                    className="pointer-events-none absolute right-0 size-3.5 text-ink-soft"
                    aria-hidden="true"
                  />
                </div>
                <input
                  type="tel"
                  required
                  placeholder="Ph Number"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  aria-label="Phone Number"
                  className="w-full min-w-0 bg-transparent text-base text-ink placeholder:text-ink-soft focus:outline-none focus-visible:outline-none"
                />
              </div>
              {errors.phone && <p className="mt-1.5 px-1 text-[0.8rem] text-[#B91C1C]">{errors.phone}</p>}
            </div>

            <div>
              <label
                className={cx(
                  fieldWrap,
                  errors.email ? "border-[#B91C1C]" : "border-transparent focus-within:border-gold",
                )}
              >
                <FaEnvelope className="size-4 flex-none text-ink" aria-hidden="true" />
                <input
                  type="email"
                  required
                  placeholder="Email ID"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-label="Email ID"
                  className="w-full min-w-0 bg-transparent text-base text-ink placeholder:text-ink-soft focus:outline-none focus-visible:outline-none"
                />
              </label>
              {errors.email && <p className="mt-1.5 px-1 text-[0.8rem] text-[#B91C1C]">{errors.email}</p>}
            </div>

            {/* Guests dropdown (Adults & Children) */}
            <div ref={guestsRef} className="relative">
              <button
                type="button"
                aria-expanded={guestsOpen}
                aria-haspopup="dialog"
                onClick={() => setGuestsOpen((v) => !v)}
                className={cx(
                  fieldWrap,
                  "w-full cursor-pointer justify-between border-transparent text-left focus:outline-none focus-visible:outline-none focus-within:border-gold",
                )}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <FaUsers className="size-4 flex-none text-ink" aria-hidden="true" />
                  <span className="truncate text-base text-ink">{guestSummary}</span>
                </span>
                <LuChevronDown
                  className={cx("size-4 flex-none text-ink-soft transition-transform", guestsOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>

              {guestsOpen && (
                <div
                  role="dialog"
                  aria-label="Select guests"
                  className="absolute top-[calc(100%+8px)] left-0 z-50 w-full min-w-[240px] rounded-card border border-line bg-white p-4 text-ink shadow-xl"
                >
                  <div className="flex items-center justify-between gap-3 py-1.5">
                    <div>
                      <span className="block text-[0.92rem] font-semibold text-ink">Adults</span>
                      <span className="block text-[0.76rem] text-ink-soft">Ages 13+</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAdults((v) => Math.max(1, v - 1))}
                        disabled={adults <= 1}
                        aria-label="Decrease adults"
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-ink hover:border-gold disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <LuMinus className="size-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-5 text-center text-[0.95rem] font-semibold tabular-nums">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults((v) => Math.min(30, v + 1))}
                        aria-label="Increase adults"
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-ink hover:border-gold"
                      >
                        <LuPlus className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-3 border-t border-line pt-3 pb-1.5">
                    <div>
                      <span className="block text-[0.92rem] font-semibold text-ink">Children</span>
                      <span className="block text-[0.76rem] text-ink-soft">Ages 0–12</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setChildren((v) => Math.max(0, v - 1))}
                        disabled={children <= 0}
                        aria-label="Decrease children"
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-ink hover:border-gold disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <LuMinus className="size-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-5 text-center text-[0.95rem] font-semibold tabular-nums">{children}</span>
                      <button
                        type="button"
                        onClick={() => setChildren((v) => Math.min(20, v + 1))}
                        aria-label="Increase children"
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-ink hover:border-gold"
                      >
                        <LuPlus className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setGuestsOpen(false)}
                    className="mt-3 w-full cursor-pointer rounded-card bg-gold py-2 text-[0.85rem] font-semibold text-gold-ink"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>

            <div>
              <div
                className={cx(
                  fieldWrap,
                  errors.dates ? "border-[#B91C1C]" : "border-transparent focus-within:border-gold",
                )}
              >
                <BookNowIcon className="size-4 flex-none text-ink" />
                <DatePicker
                  selectsRange
                  startDate={startDate}
                  endDate={endDate}
                  onChange={(update) => {
                    setDateRange(update);
                    if (errors.dates && update[0]) setErrors((prev) => ({ ...prev, dates: undefined }));
                  }}
                  minDate={today}
                  dateFormat="dd MMM"
                  placeholderText="Check-in & out"
                  autoComplete="off"
                  ariaLabelledBy="hero-title"
                  popperClassName="!z-50"
                  className="w-full min-w-0 cursor-pointer bg-transparent text-base text-ink placeholder:text-ink-soft focus:outline-none focus-visible:outline-none"
                />
              </div>
              {errors.dates && <p className="mt-1.5 px-1 text-[0.8rem] text-[#B91C1C]">{errors.dates}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[60px] cursor-pointer items-center justify-center gap-2 rounded-card border-[1.5px] border-transparent bg-gold px-6 text-[1rem] font-semibold tracking-[0.04em] text-gold-ink uppercase transition-colors duration-200 hover:bg-forest-deep hover:text-white active:bg-forest-deep active:text-white disabled:cursor-wait disabled:opacity-65 sm:col-span-2 lg:col-span-1"
            >
              <BookNowIcon className="size-[17px] flex-none" />
              {isSubmitting ? "Submitting..." : "Book Now"}
            </button>
          </form>

          {submittedInfo && Object.keys(errors).length === 0 && (
            <div className="px-4 pb-3 text-[0.88rem]" aria-live="polite">
              <p className="text-ink-soft">
                {submittedInfo.crmSaved ? "Enquiry submitted. " : "Opening WhatsApp with your details. "}
                <Link
                  href={submittedInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink underline"
                >
                  Continue on WhatsApp
                </Link>
                .
              </p>
            </div>
          )}

          <div className="rounded-b-card bg-gradient-to-r from-[#fff0df] to-[#f4dcdf] px-5 py-3 text-center text-[0.875rem] font-medium text-[#614B33] sm:text-[1rem]">
            Save 15% when you book direct + free complimentary breakfast
          </div>
        </div>
      </Container>
    </div>
  );
}
