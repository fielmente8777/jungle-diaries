import Link from "next/link";
import { FaBinoculars, FaUsers } from "react-icons/fa6";
import { AboutSection } from "@/components/about-section";
import { CtaBand } from "@/components/blocks";
import { HomeHero, QuickBookingBar } from "@/components/home-hero";
import { Reviews } from "@/components/reviews";
import { StaysOverview } from "@/components/stays-overview";
import { Container, Eyebrow, H2, JsonLd, Section } from "@/components/ui";
import { PHONES, SITE_NAME, siteUrl } from "@/lib/site";
import { ALL_REVIEWS, AMALTAS_RATING, DESTINN_RATING } from "@/lib/reviews";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};


const EXPLORE = [
  {
    href: "/safaris",
    kind: "Safaris & Journeys",
    icon: FaBinoculars,
    title: "From Corbett zones to Uttarakhand journeys",
    text: "Pick the right safari zone for the season, or pair Corbett with Nainital, Mukteshwar, Rishikesh and Mussoorie for family holidays, MICE, weddings and school trips.",
    rows: [
      ["Dhela, Jhirna", "Open all year"],
      ["Bijrani, Durga Devi", "From 15 Oct"],
      ["Dhikala", "From 15 Nov"],
    ],
    go: "Explore Safaris & Journeys",
  },
  {
    href: "/about#team",
    kind: "About us",
    icon: FaUsers,
    title: "The people who keep the diaries",
    text: "A naturalist and ornithologist runs operations. The kitchen is led by a chef with nearly 30 years in hospitality.",
    rows: [
      ["Pankul Aggarwal", "Founder & Vision"],
      ["Kiran Sagar", "Cluster GM & Ops · 27 yrs"],
      ["KD Paliwal", "Executive Chef · 30 yrs"],
      ["Dr. Akash Bhardwaj", "Wildlife & Tourism · 18 yrs"],
      ["Dilshad", "Head of Finance · 15+ yrs"],
    ],
    go: "Meet Our Team",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: SITE_NAME,
          url: siteUrl(),
          logo: `${siteUrl()}/icon.png`,
          telephone: PHONES[0],
          slogan: "Your Journey. Your Story. Our Wild Connection.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Himmatpur Dotiyal, Dhela Road",
            addressLocality: "Ramnagar",
            addressRegion: "Uttarakhand",
            addressCountry: "IN",
          },
          areaServed: "Uttarakhand, India",
        }}
      />

      <HomeHero />
      <QuickBookingBar />

      <StaysOverview tone="paper-2" />

      <AboutSection tone="forest" />

      <Section tone="paper" tight aria-labelledby="explore-title">
        <Container>
          <Eyebrow>Beyond the stay</Eyebrow>
          <H2 id="explore-title">Plan the whole trip with us</H2>
          <div className="mt-[clamp(28px,3.5vw,40px)] grid gap-[clamp(18px,2.4vw,26px)] md:grid-cols-2">
            {EXPLORE.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex min-w-0 flex-col gap-3 rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(22px,2.6vw,30px)] no-underline shadow-[0_8px_24px_rgba(19,28,21,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_16px_34px_rgba(19,28,21,0.14)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[0.875rem] font-semibold tracking-[0.16em] text-(--eyebrow) uppercase sm:text-[1rem]">
                      {card.kind}
                    </span>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="text-h3 text-ink">{card.title}</h3>
                  <p className="text-base leading-[1.6] text-ink-soft">{card.text}</p>

                  <ul className="mt-2 grid gap-2 text-base">
                    {card.rows.map(([label, detail]) => (
                      <li
                        key={label}
                        className="flex items-center justify-between gap-3 border-b border-line/60 pb-2 last:border-b-0 last:pb-0"
                      >
                        <span className="font-medium text-ink">{label}</span>
                        <span className="text-right text-ink-soft">{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-4">
                    <span className="inline-flex items-center border-b-[1.5px] border-gold pb-px font-semibold text-ink transition-[border-width] duration-200 group-hover:border-b-[3px]">
                      {card.go}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <Reviews
        tone="forest"
        tight
        id="guest-reviews"
        eyebrow="Guests reviews"
        title="Stories From The Stay"
        reviews={ALL_REVIEWS}
        ratings={[AMALTAS_RATING, DESTINN_RATING]}
        showFilter
      />

      <CtaBand
        tone="paper"
        useModal
        title="Tell us where you want to go"
        text="Share your dates and who's travelling. We'll reply on WhatsApp with stays, safari options and rates."
        href="/contact-us"
        button="Plan a trip"
      />
    </>
  );
}
