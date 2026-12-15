"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { LuCheck, LuChevronDown, LuMinus, LuPlus } from "react-icons/lu";
import { formatDisplayRange, submitBookingLead, toIsoDate, validateBookingFields, type BookingErrors } from "@/lib/booking";
import { COUNTRIES } from "@/lib/countries";
import { BookNowIcon, cx } from "./ui";

const STAY_OPTIONS = [
  "Help me choose a stay",
  "Amaltas Villa",
  "Destinn Dhela Retreat",
  "A tour across Uttarakhand",
  "A group, event or wedding",
] as const;

// Links like /contact-us#amaltas arrive with the right option already chosen.
const HASH_TO_STAY: Record<string, (typeof STAY_OPTIONS)[number]> = {
  "#amaltas": "Amaltas Villa",
  "#destinn": "Destinn Dhela Retreat",
  "#tour": "A tour across Uttarakhand",
  "#group": "A group, event or wedding",
  "#safari": "Help me choose a stay",
};

const HELP_OPTIONS = [
  "Jungle safari",
  "Birdwatching",
  "Wildlife photography",
  "Local sightseeing",
  "Transport",
] as const;

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

const fieldLabel = "text-label font-semibold tracking-[0.12em] text-ink-soft uppercase";
const fieldInput =
  "min-h-[48px] w-full min-w-0 rounded-card border-[1.5px] bg-paper px-3.5 py-2.5 text-base leading-[1.4] text-ink placeholder:text-ink-soft/70 transition-colors outline-none focus:outline-none focus-visible:outline-none focus:border-gold";

export function TripPlanner() {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => "",
  );

  const [name, setName] = useState("");
  const [code, setCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [stayChoice, setStayChoice] = useState<string | null>(null);
  const [stayOpen, setStayOpen] = useState(false);
  const stayRef = useRef<HTMLDivElement>(null);
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [startDate, endDate] = dateRange;
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [guestsTouched, setGuestsTouched] = useState(false);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const guestsRef = useRef<HTMLDivElement>(null);

  const [help, setHelp] = useState<string[]>([]);
  const [helpOpen, setHelpOpen] = useState(false);
  const helpRef = useRef<HTMLDivElement>(null);

  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<BookingErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{ crmSaved: boolean; whatsappUrl: string } | null>(null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  useEffect(() => {
    if (!stayOpen && !guestsOpen && !helpOpen) return;
    const onPointer = (e: MouseEvent) => {
      const target = e.target as Node;
      if (stayOpen && stayRef.current && !stayRef.current.contains(target)) {
        setStayOpen(false);
      }
      if (guestsOpen && guestsRef.current && !guestsRef.current.contains(target)) {
        setGuestsOpen(false);
      }
      if (helpOpen && helpRef.current && !helpRef.current.contains(target)) {
        setHelpOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setStayOpen(false);
        setGuestsOpen(false);
        setHelpOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [stayOpen, guestsOpen, helpOpen]);

  const stay = stayChoice ?? HASH_TO_STAY[hash] ?? STAY_OPTIONS[0];
  const isDefaultStay = stay === STAY_OPTIONS[0] && stayChoice === null;
  const guestSummary = `${adults} ${adults === 1 ? "Adult" : "Adults"}${
    children > 0 ? `, ${children} ${children === 1 ? "Child" : "Children"}` : ""
  }`;

  const toggleHelp = (option: string) => {
    setHelp((prev) => (prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]));
  };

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
      const helpText = help.length > 0 ? help.join(", ") : "General stay enquiry";
      const descriptionLines = [
        `Interested in: ${stay}`,
        `Check-in: ${toIsoDate(startDate)}`,
        ...(endDate ? [`Check-out: ${toIsoDate(endDate)}`] : []),
        `Guests: ${guestSummary}`,
        `Help with: ${helpText}`,
      ];
      if (notes.trim()) descriptionLines.push(`Message: ${notes.trim()}`);

      const whatsappLines = [
        `Hello Jungle Diaries, this is ${name.trim()}.`,
        "I'd like to enquire / book a Corbett stay or trip.",
        "",
        `Phone: ${code} ${phone.trim()}`,
        `Email: ${email.trim()}`,
        `Interested in: ${stay}`,
        `Check-in & out: ${formatDisplayRange(startDate, endDate)}`,
        `Guests: ${guestSummary}`,
        `Help with: ${helpText}`,
      ];
      if (notes.trim()) whatsappLines.push(`Message: ${notes.trim()}`);

      const res = await submitBookingLead({
        name,
        countryCode: code,
        phone,
        email,
        startDate,
        endDate,
        description: descriptionLines.join("\n"),
        formLocation: "contact_us_page",
        extraData: { stay, help_with: helpText, adults, children },
        whatsappMessage: whatsappLines.join("\n"),
      });

      setSubmittedInfo(res);
      if (res.crmSaved) {
        setName("");
        setPhone("");
        setEmail("");
        setDateRange([null, null]);
        setHelp([]);
        setNotes("");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="grid grid-cols-1 gap-x-[18px] gap-y-4 sm:grid-cols-2" noValidate onSubmit={handleSubmit}>
      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor="f-name" className={fieldLabel}>
          Full Name
        </label>
        <input
          id="f-name"
          type="text"
          required
          autoComplete="name"
          placeholder="Full Name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          className={cx(fieldInput, errors.name ? "border-[#B91C1C]" : "border-line")}
        />
        {errors.name && <p className="px-0.5 text-[0.8rem] text-[#B91C1C]">{errors.name}</p>}
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor="f-phone" className={fieldLabel}>
          Contact Number
        </label>
        <div
          className={cx(
            "flex min-h-[48px] items-center gap-2 rounded-card border-[1.5px] bg-paper px-3.5 py-2 text-ink transition-colors focus-within:border-gold",
            errors.phone ? "border-[#B91C1C]" : "border-line",
          )}
        >
          <div className="relative flex shrink-0 items-center">
            <select
              value={code}
              onChange={(e) => setCode(e.target.value)}
              aria-label="Country code"
              style={{ width: `${code.length + 2.5}ch` }}
              className="cursor-pointer appearance-none bg-transparent pr-4 text-[0.92rem] font-semibold text-ink-soft/85 outline-none focus:outline-none focus-visible:outline-none"
            >
              {COUNTRIES.map((country, idx) => (
                <option key={`${country.name}-${idx}`} value={country.code} className="bg-paper text-ink">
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
            id="f-phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="Ph Number"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            className="w-full min-w-0 bg-transparent text-base text-ink placeholder:text-ink-soft/70 outline-none focus:outline-none focus-visible:outline-none"
          />
        </div>
        {errors.phone && <p className="px-0.5 text-[0.8rem] text-[#B91C1C]">{errors.phone}</p>}
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor="f-email" className={fieldLabel}>
          Email ID
        </label>
        <input
          id="f-email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email ID"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          className={cx(fieldInput, errors.email ? "border-[#B91C1C]" : "border-line")}
        />
        {errors.email && <p className="px-0.5 text-[0.8rem] text-[#B91C1C]">{errors.email}</p>}
      </div>

      <div ref={stayRef} className="relative flex min-w-0 flex-col gap-1.5">
        <span id="f-stay-label" className={fieldLabel}>
          Interested in
        </span>
        <button
          type="button"
          id="f-stay"
          aria-labelledby="f-stay-label"
          aria-expanded={stayOpen}
          aria-haspopup="listbox"
          onClick={() => {
            setGuestsOpen(false);
            setHelpOpen(false);
            setStayOpen((v) => !v);
          }}
          className={cx(
            fieldInput,
            "flex cursor-pointer items-center justify-between gap-2 pr-3.5 text-left",
            stayOpen ? "border-gold" : "border-line",
            isDefaultStay ? "text-ink-soft/70" : "text-ink",
          )}
        >
          <span className="truncate">{stay}</span>
          <LuChevronDown
            className={cx("size-4 flex-none text-ink-soft transition-transform", stayOpen && "rotate-180")}
            aria-hidden="true"
          />
        </button>

        {stayOpen && (
          <div
            role="listbox"
            aria-labelledby="f-stay-label"
            className="absolute top-[calc(100%+8px)] left-0 z-50 grid w-full gap-1 rounded-card border border-line bg-white p-2.5 text-ink shadow-xl"
          >
            {STAY_OPTIONS.map((option) => {
              const selected = stay === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setStayChoice(option);
                    setStayOpen(false);
                  }}
                  className={cx(
                    "flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-card px-3 py-2 text-left text-[0.94rem] transition-colors outline-none focus-visible:outline-none",
                    selected ? "bg-gold/15 font-medium text-ink" : "text-ink hover:bg-paper/60",
                  )}
                >
                  <span>{option}</span>
                  <span
                    className={cx(
                      "flex size-4.5 flex-none items-center justify-center rounded-full border transition-colors",
                      selected ? "border-gold bg-gold text-gold-ink" : "border-line bg-white",
                    )}
                  >
                    {selected && <LuCheck className="size-3 stroke-[2.5]" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor="f-dates" className={fieldLabel}>
          Check-in &amp; out
        </label>
        <DatePicker
          id="f-dates"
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
          popperClassName="booking-calendar !z-50"
          wrapperClassName="w-full"
          className={cx(fieldInput, "cursor-pointer", errors.dates ? "border-[#B91C1C]" : "border-line")}
        />
        {errors.dates && <p className="px-0.5 text-[0.8rem] text-[#B91C1C]">{errors.dates}</p>}
      </div>

      <div ref={guestsRef} className="relative flex min-w-0 flex-col gap-1.5">
        <span id="f-guests-label" className={fieldLabel}>
          Guests
        </span>
        <button
          type="button"
          aria-labelledby="f-guests-label"
          aria-expanded={guestsOpen}
          aria-haspopup="dialog"
          onClick={() => {
            setStayOpen(false);
            setHelpOpen(false);
            setGuestsOpen((v) => !v);
          }}
          className={cx(
            fieldInput,
            "flex cursor-pointer items-center justify-between gap-2 pr-3.5 text-left",
            guestsOpen ? "border-gold" : "border-line",
            guestsTouched ? "text-ink" : "text-ink-soft/70",
          )}
        >
          <span className="truncate">{guestSummary}</span>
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
                  onClick={() => {
                    setGuestsTouched(true);
                    setAdults((v) => Math.max(1, v - 1));
                  }}
                  disabled={adults <= 1}
                  aria-label="Decrease adults"
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-ink outline-none focus-visible:outline-none hover:border-gold disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <LuMinus className="size-3.5" aria-hidden="true" />
                </button>
                <span className="w-5 text-center text-[0.95rem] font-semibold tabular-nums">{adults}</span>
                <button
                  type="button"
                  onClick={() => {
                    setGuestsTouched(true);
                    setAdults((v) => Math.min(30, v + 1));
                  }}
                  aria-label="Increase adults"
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-ink outline-none focus-visible:outline-none hover:border-gold"
                >
                  <LuPlus className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3 border-t border-line pt-3 pb-1.5">
              <div>
                <span className="block text-[0.92rem] font-semibold text-ink">Children</span>
                <span className="block text-[0.76rem] text-ink-soft">Ages 0 to 12</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setGuestsTouched(true);
                    setChildren((v) => Math.max(0, v - 1));
                  }}
                  disabled={children <= 0}
                  aria-label="Decrease children"
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-ink outline-none focus-visible:outline-none hover:border-gold disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <LuMinus className="size-3.5" aria-hidden="true" />
                </button>
                <span className="w-5 text-center text-[0.95rem] font-semibold tabular-nums">{children}</span>
                <button
                  type="button"
                  onClick={() => {
                    setGuestsTouched(true);
                    setChildren((v) => Math.min(20, v + 1));
                  }}
                  aria-label="Increase children"
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-ink outline-none focus-visible:outline-none hover:border-gold"
                >
                  <LuPlus className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setGuestsTouched(true);
                setGuestsOpen(false);
              }}
              className="mt-3 w-full cursor-pointer rounded-card bg-gold py-2 text-[0.85rem] font-semibold text-gold-ink outline-none focus-visible:outline-none"
            >
              Done
            </button>
          </div>
        )}
      </div>

      {/* Multi-select dropdown for I'd like help with */}
      <div ref={helpRef} className="relative col-span-full flex min-w-0 flex-col gap-1.5">
        <span id="f-help-label" className={fieldLabel}>
          I&apos;d like help with
        </span>
        <button
          type="button"
          aria-labelledby="f-help-label"
          aria-expanded={helpOpen}
          aria-haspopup="listbox"
          onClick={() => {
            setStayOpen(false);
            setGuestsOpen(false);
            setHelpOpen((v) => !v);
          }}
          className={cx(
            fieldInput,
            "flex cursor-pointer items-center justify-between gap-2 pr-3.5 text-left",
            helpOpen ? "border-gold" : "border-line",
            help.length > 0 ? "text-ink" : "text-ink-soft/70",
          )}
        >
          <span className="truncate">{help.length > 0 ? help.join(", ") : "Select options"}</span>
          <LuChevronDown
            className={cx("size-4 flex-none text-ink-soft transition-transform", helpOpen && "rotate-180")}
            aria-hidden="true"
          />
        </button>

        {helpOpen && (
          <div
            role="listbox"
            aria-multiselectable="true"
            aria-label="Select services you need help with"
            className="absolute top-[calc(100%+8px)] left-0 z-50 w-full rounded-card border border-line bg-white p-2.5 text-ink shadow-xl"
          >
            <div className="grid gap-1 sm:grid-cols-2">
              {HELP_OPTIONS.map((option) => {
                const selected = help.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => toggleHelp(option)}
                    className={cx(
                      "flex cursor-pointer items-center gap-2.5 rounded-card px-3 py-2 text-left text-[0.94rem] transition-colors outline-none focus-visible:outline-none",
                      selected ? "bg-gold/15 font-medium text-ink" : "text-ink hover:bg-paper/60",
                    )}
                  >
                    <span
                      className={cx(
                        "flex size-4.5 flex-none items-center justify-center rounded-[4px] border transition-colors",
                        selected ? "border-gold bg-gold text-gold-ink" : "border-line bg-white",
                      )}
                    >
                      {selected && <LuCheck className="size-3.5 stroke-[2.5]" aria-hidden="true" />}
                    </span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setHelpOpen(false)}
              className="mt-2.5 w-full cursor-pointer rounded-card bg-gold py-2 text-[0.85rem] font-semibold text-gold-ink outline-none focus-visible:outline-none"
            >
              Done
            </button>
          </div>
        )}
      </div>

      <div className="col-span-full flex min-w-0 flex-col gap-1.5">
        <label htmlFor="f-notes" className={fieldLabel}>
          Your Message
        </label>
        <textarea
          id="f-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={cx(fieldInput, "min-h-[96px] resize-y border-line")}
        />
      </div>

      <div className="col-span-full flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-card border-[1.5px] border-transparent bg-gold px-7 py-4 text-base leading-none font-semibold tracking-[0.04em] text-gold-ink uppercase transition-colors duration-200 outline-none focus:outline-none focus-visible:outline-none hover:bg-forest-deep hover:text-white active:bg-forest-deep active:text-white disabled:cursor-wait disabled:opacity-65"
        >
          <BookNowIcon className="size-[17px] flex-none" />
          {isSubmitting ? "Submitting..." : "Book Now"}
        </button>
        {submittedInfo && Object.keys(errors).length === 0 && (
          <small className="text-[0.88rem] text-ink-soft" aria-live="polite">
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
          </small>
        )}
      </div>
    </form>
  );
}
