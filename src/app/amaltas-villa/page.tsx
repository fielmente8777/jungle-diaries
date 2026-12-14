import type { Metadata } from "next";
import {
  LuBinoculars,
  LuCar,
  LuCompass,
  LuFlame,
  LuHeart,
  LuHouse,
  LuSparkles,
  LuSun,
  LuTrees,
  LuUsers,
  LuUtensils,
  LuWaves,
  LuWifi,
  LuZap,
} from "react-icons/lu";
import { AmaltasRooms, type AmaltasRoom } from "@/components/amaltas-rooms";
import { AmaltasVillaSlider } from "@/components/amaltas-villa-slider";
import { CtaBand, PageHero } from "@/components/blocks";
import { PropertyFaqs, type PropertyFaqItem } from "@/components/property-faqs";
import { PropertyLocation } from "@/components/property-location";
import { Reviews } from "@/components/reviews";
import {
  Container,
  Eyebrow,
  H2,
  JsonLd,
  Lead,
  Section,
} from "@/components/ui";
import amaltasLogo from "@/images/amaltas-logo.png";
import { AMALTAS_EMAIL, LINKS, PHONES, siteUrl } from "@/lib/site";
import { AMALTAS_RATING, AMALTAS_REVIEWS } from "@/lib/reviews";
import Gallery from "@/components/Gallery";
import { GalleryProps } from "./pagedata";

export const metadata: Metadata = {
  title: "Amaltas Villa — Boutique Villa on Dhela Road, Jim Corbett",
  description:
    "Amaltas Villa by Jungle Diaries is a five-room boutique villa at Himmatpur Dotiyal, Dhela Road, Ramnagar. Pool, forest-view terrace, a dining room for twelve and winter bonfires.",
  alternates: { canonical: "/amaltas-villa" },
};

const ROOMS: AmaltasRoom[] = [
  {
    eyebrow: "ROOM 01 · PRIVATE BALCONY",
    name: "Bijrani Room",
    description:
      "A quiet room that opens onto its own balcony, morning tea with birdsong, evenings with the forest going dark.",
    tags: ["King bed", "Private balcony", "Forest side"],
    images: [
      "/amaltas/b-room1.jpg",
      "/amaltas/b-room2.jpg",
      "/amaltas/b-room3.jpg",
      "/amaltas/b-room5.webp",
      "/amaltas/b-room6.webp",
      "/amaltas/b-room4.jpg",
    ],
  },
  {
    eyebrow: "ROOM 02 · JUNGLE-FACING WINDOW",
    name: "Durgadevi Room",
    description:
      "Named for the zone beyond the river. One wide window frames the jungle, no screen competes with it.",
    tags: ["King bed", "Jungle-facing window", "Reading corner"],
    images: [
      "/amaltas/du-room1.jpg",
      "/amaltas/du-room2.jpg",
      "/amaltas/du-room3.jpg",
    ],
  },
  {
    eyebrow: "ROOM 03 · FOREST DECK",
    name: "Dhikala Room",
    description:
      "Expansive suite with panoramic views of the sal forest. Designed for peaceful retreats and slow mornings.",
    tags: ["King bed", "Forest deck", "Panoramic view"],
    images: [
      "/amaltas/d-room1.jpg",
      "/amaltas/d-room2.jpg",
      "/amaltas/d-room3.jpg",
      "/amaltas/d-room7.webp",
      "/amaltas/d-room4.jpg",
      "/amaltas/d-room8.webp",
      "/amaltas/d-room9.webp",
      "/amaltas/d-romm5.jpg",
    ],
  },
  {
    eyebrow: "ROOM 04 · CANOPY VIEW",
    name: "Sitabani Room",
    description:
      "Framed by ancient forest canopy, a peaceful sanctuary with natural light and serene atmosphere.",
    tags: ["King bed", "Canopy view", "Lounge seating"],
    images: ["/amaltas/s-room1.jpeg", "/amaltas/s-room2.jpeg"],
  },
  {
    eyebrow: "ROOM 05 · GARDEN PATIO",
    name: "Jhirna Room",
    description:
      "Ground-level suite opening directly onto lush private garden space, ideal for quiet reading and tea.",
    tags: ["King bed", "Garden patio", "Private entrance"],
    images: ["/amaltas/j-room.jpeg", "/amaltas/j-room3.jpeg"],
  },
];

const FOR_WHOM = [
  {
    title: "Couples",
    detail: "Quiet balconies, unhurried breakfasts and sunsets by the pool.",
    icon: LuHeart,
  },
  {
    title: "Families",
    detail: "Five forest-named rooms and home-cooked meals everyone enjoys.",
    icon: LuUsers,
  },
  {
    title: "Friends & small groups",
    detail: "Share a wing or gather in the dining room and lawn together.",
    icon: LuSparkles,
  },
  {
    title: "Wildlife & nature lovers",
    detail: "Close to Corbett's Dhela and Jhirna gates with a naturalist team.",
    icon: LuBinoculars,
  },
  {
    title: "Weekend travellers",
    detail: "An easy escape from the city to trade traffic for birdsong.",
    icon: LuCompass,
  },
  {
    title: "Slow travel & digital detox",
    detail: "Long veranda mornings, winter bonfires and forest stillness.",
    icon: LuTrees,
  },
];

const VILLA_AMENITIES = [
  { label: "Swimming pool and forest-view terrace", icon: LuWaves },
  { label: "Dining room seating 12, freshly prepared meals", icon: LuUtensils },
  { label: "Outdoor seating and outdoor games", icon: LuSun },
  { label: "Free Wi-Fi and ample parking", icon: LuWifi },
  { label: "24×7 power backup by genset", icon: LuZap },
];

const VILLA_ACTIVITIES = [
  { label: "Help arranging jungle safaris in Jim Corbett National Park", icon: LuBinoculars },
  { label: "Taxis for local sightseeing", icon: LuCar },
  { label: "Forest views and nature around the property", icon: LuTrees },
  { label: "Evening bonfire in winter", icon: LuFlame },
];

const AMALTAS_FAQS: PropertyFaqItem[] = [
  {
    q: "How far is Amaltas Villa from the Corbett safari gates?",
    a: "Amaltas Villa sits on Dhela Road in Himmatpur Dotiyal, Ramnagar — about 7 km from the Dhela Safari Gate and well positioned for Corbett's year-round Dhela and Jhirna zones.",
  },
  {
    q: "Can we book the whole villa for a family or group stay?",
    a: "Yes. With five named forest rooms — Bijrani, Durgadevi, Dhikala, Sitabani and Jhirna — plus a dining room seating 12, small groups and families can reserve the entire villa.",
  },
  {
    q: "What dining and facilities are available at the property?",
    a: "Guests enjoy freshly prepared home-style meals in the dining room, a swimming pool, forest-view terrace, outdoor seating and games, free Wi-Fi, ample parking and 24×7 genset power backup.",
  },
  {
    q: "Do you help arrange jungle safaris and local sightseeing?",
    a: "Yes. Our team helps plan jungle safaris in Jim Corbett National Park based on season and availability, arranges taxis for local sightseeing, and hosts winter evening bonfires.",
  },
  {
    q: "How do I enquire or confirm a stay at Amaltas Villa?",
    a: "You can click Plan a trip anywhere on this page or reach our team on phone or WhatsApp (+91 92582 34040) for dates, whole-villa bookings and rates.",
  },
];

export default function AmaltasPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Hotel",
          name: "Amaltas Villa by Jungle Diaries",
          url: `${siteUrl()}/amaltas-villa`,
          sameAs: [LINKS.amaltasSite, LINKS.amaltasInstagram],
          telephone: PHONES[0],
          email: AMALTAS_EMAIL,
          numberOfRooms: 5,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Himmatpur Dotiyal, Dhela Road",
            addressLocality: "Ramnagar",
            addressRegion: "Uttarakhand",
            addressCountry: "IN",
          },
          amenityFeature: [
            "Swimming pool",
            "Forest-view terrace",
            "Free Wi-Fi",
            "Parking",
            "Dining room",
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
        crumb="Amaltas Villa"
        eyebrow="Boutique villa · Himmatpur Dotiyal, Dhela Road"
        title={
          <>
            <span className="block">An intimate forest</span>
            <span className="block">
              <em className="text-marigold italic">escape</em> in Corbett
            </span>
          </>
        }
        intro="Five rooms, a pool, a forest-view terrace and a dining room for twelve. A slower, more personal way to experience Jim Corbett."
        image="/am-pic/view-b.jpg"
        imageAlt="Amaltas Villa stone facade, gardens and Corbett greenery view"
        logo={{
          src: amaltasLogo,
          alt: "Amaltas by Jungle Diaries",
          height: 88,
        }}
        centered
        hideCrumb
      />

      <Section aria-labelledby="villa-title">
        <Container className="grid grid-cols-1 items-center gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="min-w-0">
            <Eyebrow>The villa</Eyebrow>
            <H2 id="villa-title" className="mb-[22px]">
              Not every getaway needs an itinerary.
            </H2>
            <Lead>
              Amaltas is a comfortable, personal base for slowing down,
              reconnecting with nature and seeing Corbett beyond a standard
              safari plan.
            </Lead>
            <Lead className="mt-3.5">
              Spend the morning on a safari, the afternoon by the pool, or
              simply do less. The forest sets the pace.
            </Lead>
          </div>
          <AmaltasVillaSlider />
        </Container>
      </Section>

      <Gallery data={GalleryProps} tone="forest" />

      <Section tone="paper" id="rooms" aria-labelledby="rooms-title">
        <Container>
          <div className="mb-[36px] grid grid-cols-1 items-center gap-x-10 gap-y-5 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div>
              <Eyebrow>Rooms</Eyebrow>
              <H2 id="rooms-title">
                <span className="block">Five rooms, named for</span>
                <span className="block">the forests of Corbett</span>
              </H2>
            </div>
            <p className="max-w-[46ch] self-center text-[18px] leading-[1.6] text-(--soft) md:justify-self-end md:pt-4">
              Five room types and a small inventory on purpose, so there are
              fewer guests, more attention and quieter rooms.
            </p>
          </div>

          <AmaltasRooms rooms={ROOMS} />
        </Container>
      </Section>

      <Section tone="forest" aria-labelledby="facilities-title">
        <Container>
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-5 md:grid-cols-2">
            <div>
              <Eyebrow>At Amaltas</Eyebrow>
              <H2 id="facilities-title">Comfort inside, forest outside</H2>
            </div>
            <Lead className="m-0 max-w-[46ch] md:justify-self-end">
              Every essential waiting at the villa, plus safaris, sightseeing and winter bonfires arranged for your stay.
            </Lead>
          </div>

          <div className="mt-[clamp(28px,4vw,44px)] grid gap-[clamp(20px,3vw,32px)] md:grid-cols-2">
            <article className="tone-paper group flex min-w-0 flex-col rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(24px,3vw,34px)] shadow-[0_8px_24px_rgba(19,28,21,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_30px_rgba(19,28,21,0.12)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-label font-semibold tracking-[0.16em] text-(--eyebrow) uppercase">
                    At the villa
                  </span>
                  <h3 className="mt-1.5 text-h3 text-ink">Inside the property</h3>
                </div>
                <span
                  aria-hidden="true"
                  className="flex size-11 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink"
                >
                  <LuHouse className="size-5" />
                </span>
              </div>

              <ul className="mt-6 grid gap-3">
                {VILLA_AMENITIES.map((item) => {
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

            <article className="tone-paper group flex min-w-0 flex-col rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(24px,3vw,34px)] shadow-[0_8px_24px_rgba(19,28,21,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_30px_rgba(19,28,21,0.12)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-label font-semibold tracking-[0.16em] text-(--eyebrow) uppercase">
                    Things to do
                  </span>
                  <h3 className="mt-1.5 text-h3 text-ink">Experiences in Corbett</h3>
                </div>
                <span
                  aria-hidden="true"
                  className="flex size-11 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink"
                >
                  <LuCompass className="size-5" />
                </span>
              </div>

              <ul className="mt-6 grid flex-1 gap-3">
                {VILLA_ACTIVITIES.map((item) => {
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
          </div>
        </Container>
      </Section>

      <Section tone="paper" aria-labelledby="whom-title">
        <Container>
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-5 md:grid-cols-2">
            <div>
              <Eyebrow>Who stays here</Eyebrow>
              <H2 id="whom-title">Made for people who&apos;d rather slow down</H2>
            </div>
            <Lead className="m-0 max-w-[46ch] md:justify-self-end">
              Five rooms and quiet grounds make Amaltas feel more like a private forest home than a busy resort.
            </Lead>
          </div>

          <ul className="mt-[clamp(28px,4vw,44px)] grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FOR_WHOM.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="group flex flex-col rounded-card border border-line/70 bg-[#FAF6EE] p-6 text-ink shadow-[0_8px_24px_rgba(19,28,21,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_14px_30px_rgba(19,28,21,0.12)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-11 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="font-display text-[1.1rem] text-(--eyebrow)/80 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[1.35rem] leading-[1.2] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-[1.6] text-ink-soft">
                    {item.detail}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-col gap-3 rounded-card border border-line/70 bg-[#FAF6EE] px-6 py-5 text-ink shadow-[0_6px_20px_rgba(19,28,21,0.06)] sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex w-fit flex-none items-center rounded-full bg-forest px-3.5 py-1.5 text-[0.75rem] font-semibold tracking-[0.14em] text-marigold uppercase">
              Whole villa · 5 rooms
            </span>
            <p className="m-0 text-base font-medium leading-[1.6] text-ink sm:text-right">
              Want the whole villa? Talk to us about booking all five rooms for a
              family gathering or a small group.
            </p>
          </div>
        </Container>
      </Section>

      <PropertyFaqs
        tone="forest"
        eyebrow="Good to know"
        title="Before you enquire"
        intro="Answers to the most common questions about rooms, safari gates, meals and whole-villa bookings at Amaltas."
        items={AMALTAS_FAQS}
      />

      <PropertyLocation
        tone="paper"
        eyebrow="Location"
        title="Close to Jim Corbett Safari Gates — Dhela & Jhirna Zones"
        subtext="Set on Dhela Road in Himmatpur Dotiyal — far from town traffic, yet close to Corbett's year-round safari gates."
        address="Himmatpur Dotiyal, Dhela Road, Ramnagar, Jim Corbett, Uttarakhand 244715"
        distances={[
          { place: "Dhela Safari Gate", distance: "≈ 7 km" },
          { place: "Garjiya Devi Temple", distance: "≈ 10 km" },
          { place: "Ramnagar Railway Station", distance: "≈ 12 km" },
          { place: "Pantnagar Airport", distance: "≈ 80 km" },
          { place: "Delhi NCR", distance: "≈ 250 km · 5.5 hrs" },
        ]}
        mapEmbedUrl="https://maps.google.com/maps?q=The%20Amaltas%20Villa%20by%20Jungle%20Diaries%2C%20Dhela%20Road%2C%20Himmatpur%20Dotiyal%2C%20Ramnagar%2C%20Uttarakhand%20244715&t=&z=15&ie=UTF8&iwloc=&output=embed"
        mapLinkUrl="https://maps.google.com/?q=The%20Amaltas%20Villa%20by%20Jungle%20Diaries%2C%20Dhela%20Road%2C%20Himmatpur%20Dotiyal%2C%20Ramnagar%2C%20Uttarakhand%20244715"
        mapTitle="Amaltas Villa by Jungle Diaries Google Map Location"
      />

      <Reviews
        tone="forest"
        reviews={AMALTAS_REVIEWS}
        title="Stories from the stay"
        intro="What guests say after a few slow days at Amaltas."
        rating={AMALTAS_RATING}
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
