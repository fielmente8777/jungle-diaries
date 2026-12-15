"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  FaBed,
  FaEnvelope,
  FaPhone,
  FaUser,
  FaUsers,
} from "react-icons/fa6";
import { LuChevronDown, LuCompass, LuMinus, LuPlus, LuX } from "react-icons/lu";
import logo from "@/images/jd-logo.png";
import { formatDisplayRange, submitBookingLead, toIsoDate, validateBookingFields, type BookingErrors } from "@/lib/booking";
import { COUNTRIES } from "@/lib/countries";
import { BookNowIcon, cx } from "./ui";

const OPEN_EVENT = "jd:open-plan-trip-modal";

export function openPlanTripModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}

const STAY_OPTIONS = [
  "Help me choose a stay",
  "Amaltas Villa",
  "Destinn Dhela",
  "A tour across Uttarakhand",
  "A group, event or wedding",
];

const modalField =
  "flex min-h-[48px] items-center gap-2.5 rounded-card border bg-[#F5F5F5] px-3.5 py-2 text-ink transition-colors focus-within:border-gold focus-within:bg-white [&_input]:outline-none [&_select]:outline-none";

export function PlanTripModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [stay, setStay] = useState(STAY_OPTIONS[0]);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [startDate, endDate] = dateRange;
  const [errors, setErrors] = useState<BookingErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{ crmSaved: boolean; whatsappUrl: string } | null>(null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  useEffect(() => {
    const onOpen = () => {
      setErrors({});
      setSubmittedInfo(null);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  const guestSummary = `${adults} ${adults === 1 ? "Adult" : "Adults"}${
    children > 0 ? `, ${children} ${children === 1 ? "Child" : "Children"}` : ""
  }`;

  const handleSubmit = async (e: React.FormEvent) => {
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
        `Interested in: ${stay}`,
        `Check-in: ${toIsoDate(startDate)}`,
        ...(endDate ? [`Check-out: ${toIsoDate(endDate)}`] : []),
        `Guests: ${guestSummary}`,
      ].join("\n");

      const whatsappMessage = [
        `Hello Jungle Diaries, this is ${name.trim()}.`,
        "I'd like to plan a trip.",
        "",
        `Interested in: ${stay}`,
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
        formLocation: "plan_trip_popup_modal",
        extraData: { stay, adults, children },
        whatsappMessage,
      });

      setSubmittedInfo(res);
      if (res.crmSaved) {
        setName("");
        setPhone("");
        setEmail("");
        setDateRange([null, null]);
        setOpen(false);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-modal-title"
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-[430px] rounded-card border border-sand-line bg-forest-deep p-4 text-sand shadow-2xl sm:p-5"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close booking form"
          className="absolute top-3.5 right-3.5 flex size-8 cursor-pointer items-center justify-center rounded-full border border-sand-line text-sand transition-colors hover:border-marigold hover:text-marigold"
        >
          <LuX className="size-4" aria-hidden="true" />
        </button>

        <div className="text-center">
          <Image src={logo} alt="Jungle Diaries" width={48} height={48} className="mx-auto size-12" />
          <h2 id="plan-modal-title" className="mt-2.5 font-display text-h3 text-sand">
            Plan Your Corbett Getaway
          </h2>
          <p className="mt-1 text-small text-marigold">
            Save 15% when you book direct + free complimentary breakfast
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4 grid gap-2.5">
          <div>
            <label className={cx(modalField, errors.name ? "border-red-400" : "border-transparent")}>
              <FaUser className="size-4 flex-none text-ink/75" aria-hidden="true" />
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
            {errors.name && <p className="mt-1 px-1 text-[0.8rem] text-red-300">{errors.name}</p>}
          </div>

          <div>
            <div className={cx(modalField, errors.phone ? "border-red-400" : "border-transparent")}>
              <FaPhone className="size-4 flex-none text-ink/75" aria-hidden="true" />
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
            {errors.phone && <p className="mt-1 px-1 text-[0.8rem] text-red-300">{errors.phone}</p>}
          </div>

          <div>
            <label className={cx(modalField, errors.email ? "border-red-400" : "border-transparent")}>
              <FaEnvelope className="size-4 flex-none text-ink/75" aria-hidden="true" />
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
            {errors.email && <p className="mt-1 px-1 text-[0.8rem] text-red-300">{errors.email}</p>}
          </div>

          <label className={cx(modalField, "border-transparent")}>
            <FaBed className="size-4 flex-none text-ink/75" aria-hidden="true" />
            <select
              value={stay}
              onChange={(e) => setStay(e.target.value)}
              aria-label="Interested in"
              className="w-full min-w-0 cursor-pointer bg-transparent text-base text-ink focus:outline-none focus-visible:outline-none"
            >
              {STAY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-3 rounded-card bg-[#F5F5F5] px-3.5 py-2.5 text-ink">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-[0.86rem] font-semibold">
                <FaUsers className="size-4 text-ink/75" aria-hidden="true" />
                Adults
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAdults((v) => Math.max(1, v - 1))}
                  disabled={adults <= 1}
                  aria-label="Decrease adults"
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-line hover:border-gold disabled:opacity-35"
                >
                  <LuMinus className="size-3" aria-hidden="true" />
                </button>
                <span className="w-4 text-center text-[0.9rem] font-semibold tabular-nums">{adults}</span>
                <button
                  type="button"
                  onClick={() => setAdults((v) => Math.min(30, v + 1))}
                  aria-label="Increase adults"
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-line hover:border-gold"
                >
                  <LuPlus className="size-3" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-l border-line pl-3">
              <span className="text-[0.86rem] font-semibold">Children</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setChildren((v) => Math.max(0, v - 1))}
                  disabled={children <= 0}
                  aria-label="Decrease children"
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-line hover:border-gold disabled:opacity-35"
                >
                  <LuMinus className="size-3" aria-hidden="true" />
                </button>
                <span className="w-4 text-center text-[0.9rem] font-semibold tabular-nums">{children}</span>
                <button
                  type="button"
                  onClick={() => setChildren((v) => Math.min(20, v + 1))}
                  aria-label="Increase children"
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-line hover:border-gold"
                >
                  <LuPlus className="size-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className={cx(modalField, errors.dates ? "border-red-400" : "border-transparent")}>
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
                dateFormat="dd MMM yy"
                placeholderText="Check-in & out"
                autoComplete="off"
                popperClassName="booking-calendar !z-[60]"
                wrapperClassName="w-full min-w-0 flex-1"
                className="w-full min-w-0 cursor-pointer bg-transparent text-base text-ink placeholder:text-ink-soft focus:outline-none focus-visible:outline-none"
              />
            </div>
            {errors.dates && <p className="mt-1 px-1 text-[0.8rem] text-red-300">{errors.dates}</p>}
          </div>

          {submittedInfo && Object.keys(errors).length === 0 && (
            <p className="text-[0.86rem] text-sand-soft">
              {submittedInfo.crmSaved ? "Enquiry submitted. " : "Opening WhatsApp with your details. "}
              <Link
                href={submittedInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-marigold underline"
              >
                Continue on WhatsApp
              </Link>
              .
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-card border-[1.5px] border-transparent bg-gold px-6 text-base font-semibold tracking-[0.04em] text-gold-ink uppercase transition-all duration-200 hover:border-sand hover:bg-transparent hover:text-sand active:border-sand active:bg-transparent active:text-sand disabled:cursor-wait disabled:opacity-65"
          >
            <BookNowIcon className="size-[17px] flex-none" />
            {isSubmitting ? "Submitting..." : "Book Now"}
          </button>
        </form>
      </div>
    </div>
  );
}

export function PlanTripModalButton({
  label = "Plan a trip",
  variant = "gold",
  className = "",
}: {
  label?: string;
  variant?: "gold" | "ghost";
  className?: string;
}) {
  const look =
    variant === "gold"
      ? "border-transparent bg-gold text-gold-ink hover:border-current hover:bg-transparent hover:text-inherit active:border-current active:bg-transparent active:text-inherit"
      : "border-transparent bg-white text-gold-ink hover:border-current hover:bg-transparent hover:text-inherit active:border-current active:bg-transparent active:text-inherit";

  return (
    <button
      type="button"
      onClick={openPlanTripModal}
      className={`inline-flex cursor-pointer items-center gap-2.5 rounded-card border-[1.5px] px-[22px] pt-[15px] pb-[13px] text-[0.875rem] leading-none font-semibold tracking-[0.04em] uppercase transition-all duration-200 hover:-translate-y-px ${look} ${className}`}
    >
      <LuCompass className="size-[18px] flex-none" aria-hidden="true" />
      {label}
    </button>
  );
}
