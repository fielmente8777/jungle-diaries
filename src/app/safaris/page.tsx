import type { Metadata } from "next";
import {
  LuBinoculars,
  LuBriefcase,
  LuCamera,
  LuCar,
  LuCheck,
  LuCompass,
  LuFeather,
  LuGraduationCap,
  LuHeart,
  LuShieldCheck,
  LuSparkles,
  LuSun,
  LuTent,
  LuTrees,
  LuUsers,
} from "react-icons/lu";
import { PageHero } from "@/components/blocks";
import { JourneysMap } from "@/components/journeys-map";
import { PlanTripModalButton } from "@/components/plan-trip-modal";
import { Button, Container, Eyebrow, H2, Lead, Note, Section, WhatsAppIcon } from "@/components/ui";
import { ZonesTable } from "@/components/zones-table";
import { GENERAL_ENQUIRY, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Safaris & Journeys across Corbett and Uttarakhand",
  description:
    "Explore Corbett safari zones and seasons alongside customised Uttarakhand tours, family holidays, MICE, destination weddings and school trips with Jungle Diaries.",
  alternates: { canonical: "/safaris" },
};

const EXPERIENCES = [
  {
    title: "Jungle safaris",
    icon: LuBinoculars,
    text: "Wildlife tours and safaris in Corbett, matched to the zone, season and the time you have.",
  },
  {
    title: "Birdwatching",
    icon: LuFeather,
    text: "Birdwatching and nature experiences, planned by a team led by an ornithologist.",
  },
  {
    title: "Photography",
    icon: LuCamera,
    text: "Wildlife and nature photography experiences for those who come with a camera.",
  },
];

const OFFERS = [
  {
    title: "In the forest",
    icon: LuTrees,
    items: ["Wildlife tours and jungle safaris", "Birdwatching and nature experiences", "Wildlife and nature photography"],
  },
  {
    title: "Holidays",
    icon: LuSun,
    items: ["Customised family holidays", "Customised Uttarakhand tours", "Hotel and resort bookings"],
  },
  {
    title: "Groups and occasions",
    icon: LuUsers,
    items: ["MICE: meetings, incentives, conferences and events", "Destination weddings and celebrations", "School and educational group tours"],
  },
  {
    title: "Getting around",
    icon: LuCar,
    items: ["Transportation, sightseeing and itinerary coordination"],
  },
];

const AUDIENCE = [
  { title: "Families", icon: LuUsers, text: "Holidays built around children, grandparents and everyone's pace." },
  { title: "Couples", icon: LuHeart, text: "Quiet stays and unhurried days in the forest." },
  { title: "Wildlife enthusiasts", icon: LuBinoculars, text: "Safaris, birding and photography planned around zones and seasons." },
  { title: "Leisure travellers", icon: LuCompass, text: "A short break or a longer loop through the hills." },
  { title: "Small groups", icon: LuTent, text: "Friends travelling together, with stays that feel like your own." },
  { title: "Corporate groups", icon: LuBriefcase, text: "Meetings, incentives, conferences and offsites." },
  { title: "Event planners", icon: LuSparkles, text: "Destination weddings and celebrations in Corbett and beyond." },
  { title: "Schools", icon: LuGraduationCap, text: "Educational group tours with nature at the centre." },
];

export default function SafarisPage() {
  return (
    <>
      <PageHero
        crumb="Safaris & Journeys"
        eyebrow="Corbett Safaris · Uttarakhand Tours"
        title={
          <>
            <span className="block">Into the wild, and across</span>
            <span className="block">
              all of <em className="text-marigold italic">Uttarakhand</em>
            </span>
          </>
        }
        intro="Corbett is visited zone by zone, each with its own gate and season. Beyond our stays, we plan whole trips across Uttarakhand: stays, transport, sightseeing and custom itineraries."
        image="/dd-pic/view.webp"
        imageAlt="Scenic forest and mountain landscape across Jim Corbett and Uttarakhand"
        centered
        hideCrumb
      />

      <Section tone="paper" id="zones" aria-labelledby="zones-title">
        <Container>
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-5 md:grid-cols-2">
            <div>
              <Eyebrow>Zones and seasons</Eyebrow>
              <H2 id="zones-title">Two zones stay open all year</H2>
            </div>
            <div className="md:w-full md:justify-self-end">
              <Lead className="m-0 max-w-none">
                Dhela and Jhirna remain open through the year. Bijrani and Durga Devi reopen in mid-October, and
                Dhikala in mid-November. The rooms at Amaltas Villa take their names from these forests.
              </Lead>
              <div className="mt-3 hidden md:block">
                <Note>
                  Seasons are set by Corbett Tiger Reserve and depend on weather. We check them for your dates.
                </Note>
              </div>
            </div>
          </div>

          <div className="mt-[clamp(28px,4vw,44px)] rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(20px,2.8vw,30px)] shadow-[0_8px_24px_rgba(19,28,21,0.06)]">
            <ul className="flex flex-wrap justify-center gap-4">
              <ZonesTable />
            </ul>
          </div>

          <div className="group mt-6 flex flex-col gap-5 rounded-card border border-line/70 bg-[#FAF6EE] p-[clamp(22px,2.8vw,32px)] text-ink shadow-[0_8px_24px_rgba(19,28,21,0.06)] transition-colors duration-300 hover:border-gold sm:flex-row sm:items-center sm:gap-6">
            <span
              aria-hidden="true"
              className="flex size-12 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
            >
              <LuBinoculars className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-h3 text-ink">Plan it with a naturalist</h3>
                <span className="inline-flex items-center rounded-full border border-gold/35 bg-paper px-3 py-1 text-[0.75rem] font-semibold tracking-[0.06em] text-(--eyebrow) uppercase">
                  Naturalist guidance
                </span>
              </div>
              <p className="mt-2 text-base leading-[1.6] text-ink-soft">
                Kiran Sagar, our Cluster GM and Head of Operations, is a naturalist and ornithologist with deep
                knowledge of Corbett&apos;s wildlife and birds. Tell us your dates and the team will suggest the zone
                that fits.
              </p>
            </div>
          </div>

          <div className="mt-6 md:hidden">
            <Note>
              Seasons are set by Corbett Tiger Reserve and depend on weather. We check them for your dates.
            </Note>
          </div>
        </Container>
      </Section>

      <Section tone="forest" aria-labelledby="exp-title">
        <Container>
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-4 md:grid-cols-2">
            <div>
              <Eyebrow>Wildlife experiences</Eyebrow>
              <H2 id="exp-title">Three ways into the forest</H2>
            </div>
            <Lead className="m-0 max-w-[48ch] md:justify-self-end">
              Pick how you want to spend your hours inside the reserve — tracking big cats, listing birdcalls or waiting
              for the right light.
            </Lead>
          </div>

          <div className="mt-[clamp(28px,4vw,44px)] grid grid-cols-1 gap-5 md:grid-cols-3">
            {EXPERIENCES.map((e, idx) => {
              const Icon = e.icon;
              return (
                <article
                  key={e.title}
                  className="tone-paper group flex min-w-0 flex-col rounded-card border border-gold/35 bg-paper p-[clamp(24px,3vw,32px)] text-ink shadow-[0_10px_28px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_18px_36px_rgba(0,0,0,0.3)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-11 flex-none items-center justify-center rounded-full border border-marigold/40 bg-forest text-marigold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="font-display text-[1.1rem] text-(--eyebrow)/80 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-h3 text-ink">{e.title}</h3>
                  <p className="mt-2.5 text-base leading-[1.6] text-ink-soft">{e.text}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section tone="paper" aria-labelledby="resp-title">
        <Container>
          <div className="grid items-center gap-[clamp(28px,5vw,64px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <Eyebrow>Wildlife with responsibility</Eyebrow>
              <H2 id="resp-title">The forest comes first</H2>
              <Lead className="mt-4">
                Safaris planned with patience and local knowledge, keeping the reserve&apos;s pace and rules ahead of
                checklists.
              </Lead>
            </div>

            <div className="grid gap-4">
              <article className="group flex items-start gap-4 rounded-card border border-line/70 bg-[#FAF6EE] p-6 text-ink shadow-[0_8px_24px_rgba(19,28,21,0.06)] transition-colors duration-300 hover:border-gold">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-11 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
                >
                  <LuShieldCheck className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-h3 text-ink">Respect the reserve</h3>
                  <p className="mt-1.5 text-base leading-[1.6] text-ink-soft">
                    We promote wildlife tourism that respects animals, forests, local communities and the rules of the
                    protected area.
                  </p>
                </div>
              </article>

              <article className="group flex items-start gap-4 rounded-card border border-line/70 bg-[#FAF6EE] p-6 text-ink shadow-[0_8px_24px_rgba(19,28,21,0.06)] transition-colors duration-300 hover:border-gold">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-11 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
                >
                  <LuCompass className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-h3 text-ink">Everything else coordinated</h3>
                  <p className="mt-1.5 text-base leading-[1.6] text-ink-soft">
                    Around the safari, we coordinate the rest: where you stay, transport, sightseeing, meals and any
                    special arrangements.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="forest" id="journeys" aria-labelledby="what-title">
        <Container>
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-4 md:grid-cols-2">
            <div>
              <Eyebrow>Journeys across Uttarakhand</Eyebrow>
              <H2 id="what-title">Ten kinds of trips, one team</H2>
            </div>
            <Lead className="m-0 max-w-[48ch] md:justify-self-end">
              Corbett stays paired with custom routes across Kumaon and Garhwal — tailored for families, groups,
              schools and corporate retreats.
            </Lead>
          </div>

          <div className="mt-[clamp(28px,4vw,44px)] grid items-center gap-[clamp(28px,4.5vw,56px)] lg:grid-cols-2">
            <div className="grid gap-4">
              {OFFERS.map((group, idx) => {
                const Icon = group.icon;
                return (
                  <article
                    key={group.title}
                    className="tone-paper group flex min-w-0 flex-col rounded-card border border-gold/35 bg-paper p-5 text-ink shadow-[0_10px_28px_rgba(0,0,0,0.2)] transition-colors duration-300 hover:border-gold"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex size-10 flex-none items-center justify-center rounded-full border border-marigold/40 bg-forest text-marigold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
                        >
                          <Icon className="size-4.5" />
                        </span>
                        <h3 className="font-display text-[1.25rem] leading-tight text-ink sm:text-[1.35rem]">
                          {group.title}
                        </h3>
                      </div>
                      <span className="font-display text-[1rem] text-(--eyebrow)/80 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <ul className="mt-3.5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="group/item inline-flex items-center gap-2 rounded-card border border-line/50 bg-[#FAF6EE]/85 px-3 py-1.5 text-small font-medium leading-[1.35] text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-[#FAF6EE] hover:shadow-xs"
                        >
                          <span
                            aria-hidden="true"
                            className="flex size-4.5 flex-none items-center justify-center rounded-full bg-forest/10 text-(--eyebrow) transition-colors duration-200 group-hover/item:bg-gold group-hover/item:text-gold-ink"
                          >
                            <LuCheck className="size-2.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <JourneysMap />
          </div>
        </Container>
      </Section>

      <Section tone="paper" aria-labelledby="aud-title">
        <Container>
          <Eyebrow>Who we plan for</Eyebrow>
          <H2 id="aud-title" className="mb-[clamp(28px,4vw,42px)]">
            Every trip starts with who&apos;s coming
          </H2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE.map((a, idx) => {
              const Icon = a.icon;
              return (
                <li
                  key={a.title}
                  className="group flex min-w-0 flex-col rounded-card border border-line/65 bg-[#FAF6EE] p-5 text-ink shadow-[0_8px_22px_rgba(19,28,21,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_30px_rgba(19,28,21,0.1)] sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-10 flex-none items-center justify-center rounded-full border border-gold/40 bg-paper text-(--eyebrow) transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
                    >
                      <Icon className="size-4.5" />
                    </span>
                    <span className="font-display text-[1rem] text-(--eyebrow)/70 tabular-nums transition-colors duration-300 group-hover:text-(--eyebrow)">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[1.25rem] leading-[1.25] text-ink">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-[1.55] text-(--soft)">{a.text}</p>
                </li>
              );
            })}
          </ul>

          <div className="tone-forest mt-[clamp(36px,5vw,56px)] grid items-center gap-x-10 gap-y-6 rounded-card border border-gold/35 bg-forest p-[clamp(24px,3.5vw,40px)] text-sand shadow-[0_14px_34px_rgba(19,28,21,0.16)] md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <Eyebrow>Plan with our team</Eyebrow>
              <h3 className="text-h2 text-sand">Where should the journey go?</h3>
              <p className="mt-2.5 max-w-[54ch] text-lead text-sand-soft">
                Tell us the places on your list and how long you have. We&apos;ll suggest a route, stays and transport.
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
