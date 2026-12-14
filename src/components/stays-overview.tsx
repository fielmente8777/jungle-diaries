import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  FaBed,
  FaFire,
  FaLocationDot,
  FaMoon,
  FaPersonSwimming,
  FaUtensils,
  FaWaterLadder,
} from "react-icons/fa6";
import amaltasLogo from "@/images/amaltas-logo.png";
import { Container, Eyebrow, Lead, Section, TextLink } from "./ui";

type StayFact = {
  icon: IconType;
  big: string;
  small: string;
};

type Stay = {
  href: string;
  kind: string;
  name: string;
  blurb: string;
  image: StaticImageData | string;
  imageAlt: string;
  logo: StaticImageData | string;
  logoAlt: string;
  logoWidth?: number;
  logoHeight?: number;
  facts: StayFact[];
  cta: string;
};

const STAYS: Stay[] = [
  {
    href: "/amaltas-villa",
    kind: "Boutique villa · Dhela Road",
    name: "Amaltas Villa by Jungle Diaries",
    blurb: "An intimate forest escape for couples, families and small groups who want a slower, more personal Corbett.",
    image: "/new-amaltas/image2.jpg",
    imageAlt: "Amaltas Villa stone cottage and pool lit up under the night sky",
    logo: amaltasLogo,
    logoAlt: "Amaltas by Jungle Diaries logo",
    logoHeight: 84,
    facts: [
      { icon: FaBed, big: "5", small: "forest-named rooms" },
      { icon: FaUtensils, big: "12", small: "seats in the dining room" },
      { icon: FaWaterLadder, big: "Pool", small: "and a terrace with forest views" },
      { icon: FaFire, big: "Bonfire", small: "on winter evenings" },
    ],
    cta: "Explore Amaltas Villa",
  },
  {
    href: "/destinn-dhela-retreat",
    kind: "Nature retreat · near Dhela Safari Zone",
    name: "Destinn Dhela Retreat",
    blurb: "Spacious rooms, a rooftop infinity pool, two places to eat and a night sky you can study through a telescope.",
    image: "/new-destinn/banner5.webp",
    imageAlt: "Destinn Dhela Retreat illuminated in the forest evening",
    logo: "/destinn/destinn-dhela-logo.png",
    logoAlt: "Destinn Dhela Retreat by The Jungle Diaries logo",
    logoWidth: 189,
    logoHeight: 50,
    facts: [
      { icon: FaBed, big: "14", small: "rooms, some 450 sq. ft." },
      { icon: FaLocationDot, big: "8 km", small: "to the Dhela Safari Entrance Gate" },
      { icon: FaPersonSwimming, big: "Rooftop", small: "infinity pool and Jim's Sky Grill" },
      { icon: FaMoon, big: "Stargazing", small: "with astronomical equipment" },
    ],
    cta: "Explore Destinn Dhela",
  },
];

type StaysTone = "paper" | "paper-2" | "forest" | "deep";

export function StaysOverview({ tone = "paper-2" }: { tone?: StaysTone }) {
  return (
    <Section tone={tone} id="stays" aria-labelledby="stays-title">
      <Container>
        <div className="mb-[clamp(36px,5vw,56px)] grid grid-cols-1 items-center gap-x-10 gap-y-5 md:grid-cols-2">
          <div>
            <Eyebrow>Our stays</Eyebrow>
            <h2 id="stays-title" className="text-h2">
              <span className="block">Two stays,</span>
              <span className="block">two ways to see Corbett</span>
            </h2>
          </div>
          <Lead className="m-0 max-w-[48ch] md:justify-self-end">
            Both are run by the Jungle Diaries team on Dhela Road, Ramnagar. One is small and unhurried. The other has
            room for families, groups and rooftop evenings.
          </Lead>
        </div>
        <div className="grid gap-[clamp(20px,3vw,36px)] md:grid-cols-2">
          {STAYS.map((stay) => (
            <article
              key={stay.href}
              className="group flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-paper"
            >
              <figure className="relative m-0 aspect-[4/3] overflow-hidden">
                <Image
                  src={stay.image}
                  alt={stay.imageAlt}
                  fill
                  {...(typeof stay.image !== "string" ? { placeholder: "blur" } : {})}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-[18px] left-[18px] overflow-hidden rounded-card shadow-[0_6px_18px_rgba(0,0,0,.25)]">
                  {typeof stay.logo === "string" ? (
                    <Image
                      src={stay.logo}
                      alt={stay.logoAlt}
                      width={stay.logoWidth ?? 189}
                      height={stay.logoHeight ?? 50}
                      style={{ height: stay.logoHeight ?? 50, width: "auto" }}
                    />
                  ) : (
                    <Image src={stay.logo} alt={stay.logoAlt} style={{ height: stay.logoHeight ?? 84, width: "auto" }} />
                  )}
                </span>
              </figure>
              <div className="flex flex-1 flex-col p-[clamp(24px,3vw,34px)]">
                <span className="text-[0.875rem] font-semibold tracking-[0.16em] text-(--eyebrow) uppercase sm:text-[1rem]">
                  {stay.kind}
                </span>
                <h3 className="mt-2 text-h3">
                  <Link href={stay.href} className="no-underline">
                    {stay.name}
                  </Link>
                </h3>
                <p className="mt-3 text-ink-soft leading-[1.6]">{stay.blurb}</p>
                <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {stay.facts.map((fact) => {
                    const Icon = fact.icon;
                    return (
                      <li
                        key={fact.big}
                        className="flex items-start gap-3 rounded-card border border-line/60 border-l-[3px] border-l-gold bg-paper px-3.5 py-3 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-sm"
                      >
                        <Icon
                          className="mt-1 size-5 flex-none text-gold drop-shadow-[0_1px_1px_rgba(28,43,32,0.18)]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <b className="block font-display text-[1.25rem] leading-[1.2] font-normal text-ink tabular-nums">
                            {fact.big}
                          </b>
                          <span className="mt-0.5 block text-[0.9375rem] leading-[1.45] text-ink-soft sm:text-base">{fact.small}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-auto pt-7">
                  <TextLink href={stay.href}>{stay.cta}</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
