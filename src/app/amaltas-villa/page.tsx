import type { Metadata } from "next";
import Image from "next/image";
import { LuCalendarDays, LuExternalLink } from "react-icons/lu";
import { AmaltasRooms, type AmaltasRoom } from "@/components/amaltas-rooms";
import { NextPage, PageHero } from "@/components/blocks";
import { Reviews } from "@/components/reviews";
import {
  Button,
  Container,
  Eyebrow,
  H2,
  JsonLd,
  Label,
  Lead,
  Note,
  Section,
  TextLink,
  Ticks,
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
      "/amaltas/b-room4.jpg",
      "/amaltas/Bijrani Room.png",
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
      "/amaltas/durgadevi-room.png",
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
      "/amaltas/d-room4.jpg",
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
    images: ["/amaltas/j-room1.jpeg", "/amaltas/j-room2.jpeg"],
  },
];

const FOR_WHOM = [
  "Couples",
  "Families",
  "Friends & small groups",
  "Wildlife & nature lovers",
  "Weekend travellers",
  "Slow travel & digital detox",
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
        title="An intimate forest escape in Corbett"
        intro="Five rooms, a pool, a forest-view terrace and a dining room for twelve. A slower, more personal way to experience Jim Corbett."
        image="/amaltas/dining-image.jpg"
        imageAlt="Amaltas Villa's pool terrace and lit verandas at dusk"
        logo={{
          src: amaltasLogo,
          alt: "Amaltas by Jungle Diaries",
          height: 72,
        }}
      >
        <Button href="/plan-a-trip#amaltas">
          <LuCalendarDays className="size-[18px] flex-none" aria-hidden="true" />
          Enquire about Amaltas
        </Button>
        <Button href={LINKS.amaltasSite} variant="ghost" external>
          <LuExternalLink className="size-[18px] flex-none" aria-hidden="true" />
          amaltasvilla.com ↗
        </Button>
      </PageHero>

      <Section aria-labelledby="villa-title">
        <Container className="grid items-center gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div>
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
          <figure className="relative m-0">
            <Image
              src="/amaltas/image2.jpg"
              alt="The stone cottage and pool at Amaltas Villa"
              width={1440}
              height={800}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="aspect-[3/2] w-full rounded-card object-cover"
            />
            <figcaption className="absolute right-2.5 bottom-[-22px] max-w-[calc(100%-20px)] rounded-card bg-paper px-3.5 py-1.5 shadow-[0_6px_20px_rgba(0,0,0,.12)] lg:-right-1.5">
              <Note>Wake up slowly. The forest isn&apos;t going anywhere.</Note>
            </figcaption>
          </figure>
        </Container>
      </Section>

      <Section tone="forest" id="rooms" aria-labelledby="rooms-title">
        <Container>
          <div className="mb-[30px] flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <Eyebrow>Rooms</Eyebrow>
              <H2 id="rooms-title" className="max-w-[14ch]">
                Five rooms, named for the forests of Corbett
              </H2>
            </div>
            <p className="max-w-[46ch] text-(--soft)">
              Five room types and a small inventory on purpose, so there are
              fewer guests, more attention and quieter rooms.
            </p>
          </div>

          <AmaltasRooms rooms={ROOMS} />
        </Container>
      </Section>

      <Section aria-label="Facilities and location">
        <Container className="grid gap-[clamp(24px,4vw,56px)] md:grid-cols-3">
          <div>
            <Label>At the villa</Label>
            <Ticks
              items={[
                "Swimming pool and forest-view terrace",
                "Dining room seating 12, freshly prepared meals",
                "Outdoor seating and outdoor games",
                "Free Wi-Fi and ample parking",
                "24×7 power backup by genset",
              ]}
            />
          </div>
          <div>
            <Label>Things to do</Label>
            <Ticks
              items={[
                "Help arranging jungle safaris in Jim Corbett National Park",
                "Taxis for local sightseeing",
                "Forest views and nature around the property",
                "Evening bonfire in winter",
              ]}
            />
            <TextLink href="/safaris" className="mt-4 inline-block">
              Which safari zone? →
            </TextLink>
          </div>
          <div>
            <Label>Find us</Label>
            <address className="leading-normal not-italic">
              Himmatpur Dotiyal, Dhela Road,
              <br />
              Ramnagar, Uttarakhand
            </address>
            <div className="mt-3 grid gap-1 font-semibold tabular-nums">
              {PHONES.map((phone) => (
                <span key={phone}>
                  <a href={`tel:${phone.replace(/[\s-]/g, "")}`} className="hover:underline">
                    {phone}
                  </a>
                </span>
              ))}
            </div>
            <a
              href={`mailto:${AMALTAS_EMAIL}`}
              className="mt-1 block break-all hover:underline"
            >
              {AMALTAS_EMAIL}
            </a>
            <div className="mt-4 flex flex-wrap gap-x-[22px] gap-y-2.5">
              <TextLink href="/plan-a-trip#amaltas">Enquire</TextLink>
              <TextLink href={LINKS.amaltasInstagram} external>
                Instagram
              </TextLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="forest" aria-labelledby="whom-title">
        <Container>
          <Eyebrow>Who stays here</Eyebrow>
          <H2 id="whom-title">Made for people who&apos;d rather slow down</H2>
          <ul className="mt-[26px] flex flex-wrap gap-2.5">
            {FOR_WHOM.map((w) => (
              <li
                key={w}
                className="rounded-card border border-sand-line px-[18px] pt-3 pb-2.5 font-display text-[clamp(1.15rem,1rem+0.6vw,1.5rem)] leading-none"
              >
                {w}
              </li>
            ))}
          </ul>
          <Lead className="mt-[26px]">
            Want the whole villa? Talk to us about booking all five rooms for a
            family gathering or a small group.
          </Lead>
        </Container>
      </Section>

      <Gallery data={GalleryProps} />

      <Reviews
        tone="forest"
        reviews={AMALTAS_REVIEWS}
        title="Stories from the stay"
        intro="What guests say after a few slow days at Amaltas."
        rating={AMALTAS_RATING}
      />

      <NextPage
        href="/destinn-dhela-retreat"
        title="Destinn Dhela Retreat"
        sub="Fourteen rooms, a rooftop infinity pool and stargazing"
      />
    </>
  );
}
