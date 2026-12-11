import type { Metadata } from "next";
import Image from "next/image";
import { LuMapPinHouse } from "react-icons/lu";
import { Button, Container, Section, WhatsAppIcon } from "@/components/ui";
import logo from "@/images/jd-logo.png";
import { GENERAL_ENQUIRY, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for reaching out to Jungle Diaries. Our team will get back to you shortly.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <Section tone="paper" className="min-h-[65vh] flex items-center">
      <Container className="flex flex-col items-center justify-center text-center">
        <div className="mb-4 overflow-hidden rounded-card">
          <Image
            src={logo}
            alt="Jungle Diaries"
            width={110}
            height={110}
            className="size-24 object-contain transition-transform duration-500 ease-out hover:scale-105 sm:size-28"
            preload
          />
        </div>
        <p className="text-[0.875rem] font-semibold tracking-[0.16em] text-(--eyebrow) uppercase">
          Thank you for submitting
        </p>
        <h1 className="mt-3 max-w-[18ch] font-display text-page text-ink">
          We will get back to you shortly!
        </h1>
        <p className="mt-4 max-w-[48ch] text-lead text-ink-soft">
          Our reservations team has received your enquiry and will connect with stays, safari options and best direct rates.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">
            <LuMapPinHouse className="size-[18px] flex-none" aria-hidden="true" />
            Back to Home
          </Button>
          <Button href={whatsappLink(GENERAL_ENQUIRY)} variant="ghost" external>
            <WhatsAppIcon />
            WhatsApp Us
          </Button>
        </div>
      </Container>
    </Section>
  );
}
