import type { Metadata } from "next";
import {
  LuBed,
  LuBinoculars,
  LuBuilding2,
  LuCar,
  LuFlame,
  LuMapPin,
  LuMoon,
  LuPlane,
  LuSparkles,
  LuTrainFront,
  LuTrees,
  LuWaves,
} from "react-icons/lu";
import { CtaBand, PageHero } from "@/components/blocks";
import { DestinnDining } from "@/components/destinn-dining";
import { DestinnRooms } from "@/components/destinn-rooms";
import { PropertyFaqs, type PropertyFaqItem } from "@/components/property-faqs";
import { PropertyLocation } from "@/components/property-location";
import { PropertyOverviewSlider, type PropertySlide } from "@/components/property-overview-slider";
import { Reviews } from "@/components/reviews";
import { StargazingBanner } from "@/components/stargazing-banner";
import { DESTINN_RATING, DESTINN_REVIEWS } from "@/lib/reviews";
import {
  Container,
  Eyebrow,
  H2,
  JsonLd,
  Lead,
  Section,
} from "@/components/ui";
import { LINKS, PHONES, siteUrl } from "@/lib/site";
import { GalleryProps } from "./pagedata";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Destinn Dhela Retreat | Rooftop Infinity Pool near Dhela Safari Zone",
  description:
    "Destinn Dhela Retreat by Jungle Diaries: 14 spacious rooms near Ramnagar and the Dhela Safari Zone, with a rooftop infinity pool, Sir Jim's Dining, Jim's Sky Grill and stargazing.",
  alternates: { canonical: "/destinn-dhela-retreat" },
};

const DAY = [
  {
    when: "Dawn",
    icon: LuBinoculars,
    title: "Safari at Dhela",
    text: "The Dhela Safari Entrance Gate is about 8 km away. We help arrange safaris and local sightseeing.",
  },
  {
    when: "Afternoon",
    icon: LuWaves,
    title: "Rooftop infinity pool",
    text: "Swim with mountain and greenery views, or settle into the indoor games area.",
  },
  {
    when: "Evening",
    icon: LuFlame,
    title: "Dinner on the roof",
    text: "Grilled food at Jim's Sky Grill, or a sit-down meal at Sir Jim's Dining.",
  },
  {
    when: "Night",
    icon: LuMoon,
    title: "Stargazing",
    text: "Look up through astronomical equipment set up for guests.",
  },
];

const RETREAT_FEATURES = [
  { label: "14 rooms, including 450 sq. ft. categories", icon: LuBed },
  { label: "Forest-facing views and private balconies", icon: LuTrees },
  { label: "Rooftop infinity pool", icon: LuWaves },
  { label: "Kitty party and indoor games area", icon: LuSparkles },
  { label: "Lift access and ample parking", icon: LuCar },
];

const DISTANCES = [
  { place: "Ramnagar Railway Station", km: "≈ 4 km", icon: LuTrainFront },
  { place: "Dhela Safari Entrance Gate", km: "≈ 8 km", icon: LuBinoculars },
  {
    place: "Pantnagar Airport",
    km: "≈ 85 km",
    note: "subject to road and traffic",
    icon: LuPlane,
  },
];

const DESTINN_FAQS: PropertyFaqItem[] = [
  {
    q: "How far is Destinn Dhela Retreat from the Dhela Safari Gate?",
    a: "Destinn Dhela Retreat is located on Dhela Road in Village Himmatpur Dotiyal, Ramnagar, approximately 8 km from the Dhela Safari Entrance Gate and about 4 km from Ramnagar Railway Station.",
  },
  {
    q: "Is stargazing available during the stay?",
    a: "Yes. Evening stargazing sessions with astronomical equipment set up on the rooftop are arranged for staying guests.",
  },
  {
    q: "Do you host families and small groups?",
    a: "Yes. With generous rooms (including 450 sq. ft. categories), private forest-view balconies, a rooftop infinity pool, an indoor games and kitty party area, lift access and ample parking, the retreat suits families and groups.",
  },
  {
    q: "What dining options are available at Destinn Dhela?",
    a: "You can dine indoors at Sir Jim's Dining or head to the rooftop at Jim's Sky Grill for open-air grilled meals with mountain and greenery views.",
  },
  {
    q: "How do I enquire or confirm a booking?",
    a: "You can click Plan a trip on this page or message our team on phone or WhatsApp (+91 92582 34040) for room availability, safari planning and rates.",
  },
];

const RETREAT_SLIDES: PropertySlide[] = [
  {
    src: "/new-destinn/banner1.webp",
    alt: "Destinn Dhela Retreat scenic forest and property view in Jim Corbett",
  },
  {
    src: "/new-jd/destinn-banner-clean.webp",
    alt: "Destinn Dhela Retreat rooftop infinity pool overlooking the greenery",
  },
  {
    src: "/destinn/garden.webp",
    alt: "The lawn and illuminated garden walk at Destinn Dhela Retreat at dusk",
  },
  {
    src: "/destinn/exterior.webp",
    alt: "Destinn Dhela Retreat exterior framed by forest trees near Ramnagar",
  },
  {
    src: "/destinn/rooftop.webp",
    alt: "Destinn Dhela Retreat rooftop lounge and open-air seating",
  },
  {
    src: "/new-destinn/banner5.webp",
    alt: "Destinn Dhela Retreat illuminated in the forest evening",
  },
  {
    src: "/new-destinn/banner-new-dx.webp",
    alt: "Destinn Dhela Retreat nature view near Dhela safari zone",
  },
  {
    src: "/new-destinn/banner-new-dy.webp",
    alt: "Destinn Dhela Retreat evening ambiance under the Corbett sky",
  },
];

export default function DestinnPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Resort",
          name: "Destinn Dhela Retreat by Jungle Diaries",
          url: `${siteUrl()}/destinn-dhela-retreat`,
          sameAs: [LINKS.destinnSite, LINKS.destinnInstagram],
          telephone: PHONES[0],
          numberOfRooms: 14,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Dhela Road",
            addressLocality: "Ramnagar",
            addressRegion: "Uttarakhand",
            addressCountry: "IN",
          },
          amenityFeature: [
            "Rooftop infinity pool",
            "Restaurant",
            "Rooftop grill",
            "Stargazing",
            "Lift",
            "Parking",
          ].map((name) => ({
            "@type": "LocationFeatureSpecification",
            name,
            value: true,
          })),
          parentOrganization: {
            "@type": "Organization",
            name: "Jungle Diaries",
          },
        }}
      />

      <PageHero
        crumb="Destinn Dhela Retreat"
        eyebrow="Nature retreat · about 4 km from Ramnagar"
        title={
          <>
            <span className="block">Stay close to the wild.</span>
            <span className="block">
              Stay close to <em className="text-marigold italic">comfort.</em>
            </span>
          </>
        }
        intro="Fourteen spacious rooms near the Dhela Safari Zone, with a rooftop infinity pool, two restaurants and stargazing at night."
        image="/new-jd/destinn-banner-clean.webp"
        imageAlt="Destinn's rooftop terrace and infinity pool with forest views at sunset"
        logo={{
          src: "/destinn/destinn-dhela-logo.png",
          alt: "Destinn Dhela Retreat by The Jungle Diaries",
          height: 60,
          width: 228,
        }}
        centered
        hideCrumb
      />

      <Section tight aria-labelledby="retreat-title">
        <Container className="grid !max-w-[1280px] grid-cols-1 items-center gap-[clamp(28px,3.8vw,48px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)]">
          <div className="min-w-0 max-lg:contents">
            <div className="max-lg:order-1">
              <Eyebrow>Destinn Dhela Retreat</Eyebrow>
              <H2 id="retreat-title" className="lg:mb-[22px]">
                More than a stopover between safaris
              </H2>
            </div>
            <div className="max-lg:order-3">
              <Lead>
                Set along Dhela Road about four kilometres from Ramnagar, Destinn Dhela Retreat surrounds you with open
                lawns, forest-facing vistas, indoor games and space to slow down close to the Dhela Safari Zone.
              </Lead>
              <Lead className="mt-3.5">
                Afternoons unfold by the rooftop infinity pool, while evenings bring grilled flavours at Jim&apos;s Sky
                Grill, Kumaoni meals at Sir Jim&apos;s Dining and stargazing beneath the Corbett sky.
              </Lead>
            </div>
          </div>
          <PropertyOverviewSlider
            slides={RETREAT_SLIDES}
            note="Close to the forest gate, made for unhurried evenings."
            labelPrefix="retreat"
            noteClassName="!text-(--eyebrow)"
            className="max-lg:order-2 sm:max-lg:mb-2"
          />
        </Container>
      </Section>

      <Gallery data={GalleryProps} tone="forest" />

      <DestinnRooms />

      <Section tone="forest" tight aria-labelledby="day-title">
        <Container>
          <Eyebrow>A day at Destinn</Eyebrow>
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-4 md:grid-cols-2">
            <H2 id="day-title">From safari to stargazing</H2>
            <Lead className="m-0 max-w-[46ch] md:justify-self-end">
              Start early at the forest gate, cool off on the roof by afternoon and dine beneath the open night sky.
            </Lead>
          </div>

          <ol className="mt-[clamp(28px,4vw,44px)] grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DAY.map((d, i) => {
              const Icon = d.icon;
              return (
                <li
                  key={d.when}
                  className="tone-paper group flex min-w-0 flex-col rounded-card border border-gold/35 bg-paper p-6 text-ink shadow-[0_8px_24px_rgba(19,28,21,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_14px_30px_rgba(19,28,21,0.2)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-11 flex-none items-center justify-center rounded-full border border-gold/45 bg-[#FAF6EE] text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="font-hand text-[1rem] text-(--eyebrow)">
                      0{i + 1} · {d.when}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[1.35rem] leading-[1.2] text-ink">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-base leading-[1.6] text-ink-soft">
                    {d.text}
                  </p>
                </li>
              );
            })}
          </ol>
        </Container>
      </Section>

      <StargazingBanner />

      <DestinnDining />

      <Section tone="paper" tight aria-labelledby="retreat-details-title">
        <Container>
          <Eyebrow>At Destinn</Eyebrow>
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-5 md:grid-cols-2">
            <H2 id="retreat-details-title">Comfort inside, Dhela nearby</H2>
            <Lead className="m-0 max-w-[46ch] md:justify-self-end">
              Fourteen rooms with lift access and rooftop leisure, just minutes from Ramnagar station and the safari gate.
            </Lead>
          </div>

          <div className="mt-[clamp(28px,4vw,44px)] grid gap-[clamp(20px,3vw,32px)] md:grid-cols-2">
            <article className="group flex min-w-0 flex-col rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(24px,3vw,34px)] shadow-[0_8px_24px_rgba(19,28,21,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_30px_rgba(19,28,21,0.12)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-label font-semibold tracking-[0.16em] text-(--eyebrow) uppercase">
                    At the retreat
                  </span>
                  <h3 className="mt-1.5 text-h3 text-ink">Inside the property</h3>
                </div>
                <span
                  aria-hidden="true"
                  className="flex size-11 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink"
                >
                  <LuBuilding2 className="size-5" />
                </span>
              </div>

              <ul className="mt-6 grid gap-3">
                {RETREAT_FEATURES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.label}
                      className="group/item flex items-center gap-3.5 rounded-card border border-line/60 bg-paper/55 px-4 py-3 transition-all duration-200 hover:translate-x-1.5 hover:border-gold hover:bg-paper hover:shadow-xs"
                    >
                      <span
                        aria-hidden="true"
                        className="flex size-9 flex-none items-center justify-center rounded-full border border-gold/35 bg-[#FAF6EE] text-(--eyebrow) transition-colors duration-200 group-hover/item:border-gold group-hover/item:bg-gold group-hover/item:text-gold-ink"
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="text-base font-medium leading-[1.45] text-ink">
                        {item.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </article>

            <article className="group flex min-w-0 flex-col rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(24px,3vw,34px)] shadow-[0_8px_24px_rgba(19,28,21,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_30px_rgba(19,28,21,0.12)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-label font-semibold tracking-[0.16em] text-(--eyebrow) uppercase">
                    Getting here
                  </span>
                  <h3 className="mt-1.5 text-h3 text-ink">Distances &amp; arrival</h3>
                </div>
                <span
                  aria-hidden="true"
                  className="flex size-11 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink"
                >
                  <LuMapPin className="size-5" />
                </span>
              </div>

              <ul className="mt-6 grid flex-1 gap-3">
                {DISTANCES.map((d) => {
                  const Icon = d.icon;
                  return (
                    <li
                      key={d.place}
                      className="group/item flex items-center justify-between gap-4 rounded-card border border-line/60 bg-paper/55 px-4 py-3.5 transition-all duration-200 hover:translate-x-1.5 hover:border-gold hover:bg-paper hover:shadow-xs"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className="flex size-9 flex-none items-center justify-center rounded-full border border-gold/35 bg-[#FAF6EE] text-(--eyebrow) transition-colors duration-200 group-hover/item:border-gold group-hover/item:bg-gold group-hover/item:text-gold-ink"
                        >
                          <Icon className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-base font-medium leading-[1.4] text-ink">
                            {d.place}
                          </span>
                          {d.note && (
                            <small className="mt-0.5 block text-[0.82rem] leading-[1.3] text-ink-soft">
                              {d.note}
                            </small>
                          )}
                        </div>
                      </div>
                      <span className="flex-none font-display text-[1.35rem] leading-[1.1] whitespace-nowrap text-ink tabular-nums">
                        {d.km}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </article>
          </div>
        </Container>
      </Section>

      <PropertyFaqs
        tone="forest"
        tight
        eyebrow="Good to know"
        title="Before you enquire"
        intro="Quick details on safari distances, stargazing, dining and room facilities at Destinn Dhela Retreat."
        items={DESTINN_FAQS}
      />

      <PropertyLocation
        tone="paper"
        tight
        eyebrow="Location"
        title="Close to Ramnagar. Convenient for Destinn Dhela."
        subtext='Practical distances, not just "in the middle of nature." Here is exactly what sits nearby.'
        address="Village Himmatpur Dotiyal, Dhela Road, Ramnagar, Nainital, Uttarakhand 244715"
        distances={[
          { place: "Ramnagar Town", distance: "≈ 4 km" },
          { place: "Ramnagar Railway Station", distance: "≈ 4 km" },
          { place: "Dhela Safari Entrance Gate", distance: "≈ 8 km" },
          { place: "Pantnagar Airport", distance: "≈ 85 km" },
        ]}
        mapEmbedUrl="https://maps.google.com/maps?q=Destinn+Dhela+Retreat+by+Jungle+Diaries,+Ramnagar&ll=29.4004007,79.075197&t=&z=15&ie=UTF8&iwloc=B&output=embed"
        mapLinkUrl="https://maps.google.com/?q=Destinn+Dhela+Retreat+by+Jungle+Diaries,+Ramnagar"
        mapTitle="Destinn Dhela Retreat by Jungle Diaries Google Map Location"
      />

      <Reviews
        tone="forest"
        tight
        reviews={DESTINN_REVIEWS}
        title="Stories from the stay"
        intro="What guests say after staying at Destinn Dhela Retreat."
        rating={DESTINN_RATING}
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
