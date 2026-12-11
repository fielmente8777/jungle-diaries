import Link from "next/link";
import { FaBinoculars, FaRoute, FaUsers } from "react-icons/fa6";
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
    kind: "Safaris",
    icon: FaBinoculars,
    title: "Know your zone before you book",
    rows: [
      ["Dhela, Jhirna", "open all year"],
      ["Bijrani, Durga Devi", "from 15 Oct"],
      ["Dhikala", "from 15 Nov"],
    ],
    go: "Explore Safari",
  },
  {
    href: "/safaris#journeys",
    kind: "Journeys",
    icon: FaRoute,
    title: "Corbett first, then the rest of Uttarakhand",
    text: "Family holidays, custom tours, MICE, weddings and school trips, to Nainital, Mukteshwar, Rishikesh, Mussoorie and more.",
    go: "Explore Journeys",
  },
  {
    href: "/about",
    kind: "About us",
    icon: FaUsers,
    title: "The people who keep the diaries",
    text: "A naturalist and ornithologist runs operations. The kitchen is led by a chef with nearly 30 years in hospitality.",
    go: "Explore Team",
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

      <Section tone="paper" aria-labelledby="explore-title">
        <Container>
          <Eyebrow>Beyond the stay</Eyebrow>
          <H2 id="explore-title">Plan the whole trip with us</H2>
          <div className="mt-[clamp(28px,3.5vw,40px)] grid gap-[clamp(16px,2.2vw,24px)] md:grid-cols-3">
            {EXPLORE.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex min-w-0 flex-col gap-3 rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(20px,2.4vw,26px)] no-underline shadow-[0_8px_24px_rgba(19,28,21,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_16px_34px_rgba(19,28,21,0.14)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-label font-semibold tracking-[0.14em] text-(--eyebrow) uppercase">
                      {card.kind}
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-full bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="text-h3 text-ink">{card.title}</h3>
                  {card.rows ? (
                    <ul className="grid gap-1.5 text-small">
                      {card.rows.map(([a, b]) => (
                        <li key={a} className="flex items-center justify-between gap-3 border-b border-line/60 pb-1.5">
                          <span className="font-medium text-ink">{a}</span>
                          <span className="text-right text-ink-soft">{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[0.95rem] leading-[1.55] text-ink-soft">{card.text}</p>
                  )}
                  <div className="mt-auto pt-2">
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
