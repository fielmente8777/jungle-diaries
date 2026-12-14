import type { Metadata } from "next";
import {
  LuAward,
  LuBinoculars,
  LuBookOpen,
  LuBriefcase,
  LuCompass,
  LuHeartHandshake,
  LuShieldCheck,
  LuSparkles,
  LuTrees,
  LuUtensils,
} from "react-icons/lu";
import { AboutBeliefShowcase } from "@/components/about-belief-showcase";
import { PageHero } from "@/components/blocks";
import { PlanTripModalButton } from "@/components/plan-trip-modal";
import { Button, Container, Eyebrow, H2, Lead, Section, WhatsAppIcon } from "@/components/ui";
import { GENERAL_ENQUIRY, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Our Team",
  description:
    "Jungle Diaries grew from a long love of Corbett's forests. Meet founder Pankul Aggarwal and the team: a naturalist-ornithologist, an executive chef and the people who plan your trip.",
  alternates: { canonical: "/about" },
};

const CHARACTER = [
  { label: "Authentic", icon: LuSparkles },
  { label: "Warm", icon: LuHeartHandshake },
  { label: "Knowledgeable", icon: LuBookOpen },
  { label: "Nature-led", icon: LuTrees },
  { label: "Responsible", icon: LuShieldCheck },
  { label: "Dependable", icon: LuAward },
] as const;

const TEAM = [
  {
    name: "Kiran Sagar",
    icon: LuBinoculars,
    role: "Cluster GM & Head of Operations",
    years: "27",
    text: "A naturalist and ornithologist with extensive knowledge of Jim Corbett, its wildlife and birds, hospitality and destination management.",
  },
  {
    name: "KD Paliwal",
    icon: LuUtensils,
    role: "Executive Chef",
    years: "30",
    text: "Specialises in multi-cuisine operations, Indian cuisine and kitchen management.",
  },
  {
    name: "Dr. Akash Bhardwaj",
    icon: LuHeartHandshake,
    role: "Author · Social entrepreneur · Wildlife & tourism advocate",
    years: "18",
    text: "Focuses on inclusion, social responsibility, wildlife awareness and destination storytelling, with a particular interest in more opportunities for persons with disabilities in tourism.",
  },
  {
    name: "Dilshad",
    icon: LuBriefcase,
    role: "Head of Finance",
    years: "15+",
    text: "Expertise in finance and accounts, cost control, inventory management and hotel operations.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        eyebrow="About Jungle Diaries · Jim Corbett"
        title={
          <>
            <span className="block">Built on a long love</span>
            <span className="block">
              of the <em className="text-marigold italic">forest</em>
            </span>
          </>
        }
        intro="Jungle Diaries is a travel and wildlife company based in Jim Corbett. It grew from a long-standing passion for nature, wildlife, exploration and meaningful travel, and it exists to make trips in Uttarakhand reliable, personal and well organised."
        image="/new-amaltas/image6.webp"
        imageAlt="Amaltas Villa serene boutique stay amidst Corbett woods"
        centered
        hideCrumb
      />

      <AboutBeliefShowcase />

      <Section tone="forest" tight aria-labelledby="char-title">
        <Container>
          <Eyebrow id="char-title">How we want you to remember us</Eyebrow>
          <ul className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CHARACTER.map((c) => {
              const Icon = c.icon;
              return (
                <li
                  key={c.label}
                  className="flex flex-col items-center justify-center rounded-card border border-sand-line bg-paper px-4 py-6 text-center text-ink shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className="mb-3.5 flex size-12 items-center justify-center rounded-full border border-marigold/40 bg-forest text-marigold"
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-base leading-[1.25] text-ink sm:text-[1.125rem]">{c.label}</span>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section id="team" className="scroll-mt-24" aria-labelledby="team-title">
        <Container>
          <div className="grid items-center gap-x-10 gap-y-4 md:grid-cols-2">
            <div>
              <Eyebrow>Our team</Eyebrow>
              <H2 id="team-title">The people who keep the diaries</H2>
            </div>
            <Lead className="m-0 max-w-[46ch] md:justify-self-end">
              A founder rooted in Corbett alongside specialists in wildlife, culinary craft, inclusive tourism and hospitality.
            </Lead>
          </div>

          {/* Founder Card — All-White Editorial Layout */}
          <article className="group mt-[clamp(28px,4vw,44px)] grid items-center gap-6 rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(24px,3.2vw,38px)] shadow-[0_6px_20px_rgba(19,28,21,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_30px_rgba(19,28,21,0.12)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-10">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="flex size-12 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink"
              >
                <LuCompass className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-[clamp(1.6rem,1.25rem+1.1vw,2.1rem)] leading-[1.15] text-ink">
                  Pankul Aggarwal
                </h3>
                <span className="mt-1.5 block text-label font-semibold tracking-[0.16em] text-(--eyebrow) uppercase">
                  Founder &amp; Vision
                </span>
              </div>
            </div>
            <p className="text-lead leading-[1.7] text-ink-soft">
              A passionate traveller and wildlife enthusiast with a long-standing connection to Jim Corbett. His vision
              is to build reliable, personal and authentic travel experiences that show the natural beauty of
              Uttarakhand.
            </p>
          </article>

          {/* Leadership Team 2x2 Grid — Unified Warm White Cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TEAM.map((person) => {
              const Icon = person.icon;
              const hasPlus = person.years.endsWith("+");
              const baseYears = hasPlus ? person.years.slice(0, -1) : person.years;
              return (
                <article
                  key={person.name}
                  className="group flex min-w-0 flex-col rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(24px,2.8vw,32px)] shadow-[0_6px_20px_rgba(19,28,21,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_30px_rgba(19,28,21,0.12)]"
                >
                  <div className="flex items-start justify-between gap-4 max-sm:grid max-sm:grid-cols-[auto_minmax(0,1fr)_auto] max-sm:gap-x-3 max-sm:gap-y-2">
                    <div className="flex min-w-0 items-start gap-3.5 max-sm:contents">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex size-11 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-ink max-sm:col-start-1 max-sm:row-start-1 max-sm:mt-0"
                      >
                        <Icon className="size-4.5" />
                      </span>
                      <div className="min-w-0 max-sm:contents">
                        <h3 className="text-h3 leading-[1.2] text-ink max-sm:col-start-2 max-sm:row-start-1 max-sm:self-center">
                          {person.name}
                        </h3>
                        <span className="mt-1.5 block text-label leading-[1.4] font-semibold tracking-[0.12em] text-(--eyebrow) uppercase max-sm:col-span-full max-sm:row-start-2 max-sm:mt-1">
                          {person.role}
                        </span>
                      </div>
                    </div>

                    <div className="flex-none text-right max-sm:col-start-3 max-sm:row-start-1">
                      <span className="inline-flex items-baseline leading-none text-ink tabular-nums">
                        <span className="font-display text-[1.75rem] sm:text-[1.95rem]">
                          {baseYears}
                        </span>
                        {hasPlus && (
                          <span className="font-sans text-[1.35rem] font-extrabold text-ink sm:text-[1.5rem]">
                            +
                          </span>
                        )}
                        <span className="ml-1 font-sans text-[0.95rem] font-semibold text-ink">
                          yrs
                        </span>
                      </span>
                      <small className="mt-1 block font-sans text-[0.6875rem] font-medium tracking-[0.08em] text-ink-soft uppercase">
                        Hospitality
                      </small>
                    </div>
                  </div>

                  <p className="mt-4 text-base leading-[1.65] text-ink-soft">
                    {person.text}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Framed CTA inside Team section so sand padding cleanly separates it from dark green Footer */}
          <div className="tone-forest mt-[clamp(36px,5vw,56px)] grid items-center gap-x-10 gap-y-6 rounded-card border border-gold/35 bg-forest p-[clamp(24px,3.5vw,40px)] text-sand shadow-[0_14px_34px_rgba(19,28,21,0.16)] md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <Eyebrow>Plan with our team</Eyebrow>
              <h3 className="text-h2 text-sand">Tell us where you want to go</h3>
              <p className="mt-2.5 max-w-[54ch] text-lead text-sand-soft">
                Share your dates and who&apos;s travelling. Our Corbett team will reply on WhatsApp with stays, safari options and rates.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 max-sm:grid max-sm:w-full max-sm:grid-cols-2 max-sm:gap-2.5">
              <PlanTripModalButton
                label="Plan a trip"
                className="max-sm:w-full max-sm:justify-center max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[0.78rem] max-[359px]:px-2 max-[359px]:text-[0.72rem]"
              />
              <Button
                href={whatsappLink(GENERAL_ENQUIRY)}
                variant="ghost"
                external
                className="max-sm:w-full max-sm:justify-center max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[0.78rem] max-[359px]:px-2 max-[359px]:text-[0.72rem]"
              >
                <WhatsAppIcon />
                WhatsApp us
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
