import axios from "axios";
import { EAZOTEL_DOMAIN, EAZOTEL_ENDPOINT, EAZOTEL_HID, whatsappLink } from "./site";

export type BookingErrors = {
  name?: string;
  phone?: string;
  email?: string;
  dates?: string;
};

export function toIsoDate(date: Date | null) {
  if (!date) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function formatDisplayRange(start: Date | null, end: Date | null) {
  if (!start) return "Flexible dates";
  const fmt = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  return end ? `${fmt(start)} to ${fmt(end)}` : `${fmt(start)} (check-out flexible)`;
}

export function validateBookingFields({
  name,
  phone,
  email,
  startDate,
}: {
  name: string;
  phone: string;
  email: string;
  startDate: Date | null;
}): BookingErrors {
  const errors: BookingErrors = {};
  const trimmedName = name.trim();
  const digits = phone.replace(/\D/g, "");
  const trimmedEmail = email.trim();

  if (!trimmedName) {
    errors.name = "Name cannot be empty";
  }

  if (!digits) {
    errors.phone = "Phone number is required";
  } else if (!/^[0-9]{10,15}$/.test(digits)) {
    errors.phone = "Phone must be 10-15 digits";
  }

  if (!trimmedEmail) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Invalid email format";
  }

  if (!startDate) {
    errors.dates = "Check-in date is required";
  }

  return errors;
}

export async function submitBookingLead({
  name,
  countryCode,
  phone,
  email,
  startDate,
  endDate,
  description,
  formLocation,
  extraData,
  whatsappMessage,
}: {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  startDate: Date | null;
  endDate: Date | null;
  description: string;
  formLocation: string;
  extraData?: Record<string, unknown>;
  whatsappMessage: string;
}) {
  const checkIn = toIsoDate(startDate);
  const checkOut = toIsoDate(endDate);
  const whatsappUrl = whatsappLink(whatsappMessage);

  if (typeof window !== "undefined") {
    const w = window as Window & { dataLayer?: Array<Record<string, unknown>> };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: "booking_enquiry_submit",
      form_location: formLocation,
      has_dates: Boolean(startDate),
      ...extraData,
    });
  }

  let crmSaved = false;
  try {
    const { data } = await axios.post<{ Status?: boolean }>(EAZOTEL_ENDPOINT, {
      Domain: EAZOTEL_DOMAIN,
      Name: name.trim(),
      email: email.trim(),
      Contact: `${countryCode}${phone.replace(/\D/g, "")}`,
      check_in: checkIn,
      check_out: checkOut,
      Description: description,
      created_from: "webform",
      source_url: typeof window !== "undefined" ? window.location.href : "",
      ...(EAZOTEL_HID ? { hId: EAZOTEL_HID } : {}),
    });
    crmSaved = Boolean(data?.Status);
  } catch {
    crmSaved = false;
  }

  if (typeof window !== "undefined") {
    if (crmSaved) {
      window.open("/thank-you/", "_blank", "noopener,noreferrer");
    } else {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  }

  return { crmSaved, whatsappUrl };
}
