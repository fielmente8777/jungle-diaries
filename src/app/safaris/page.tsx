import type { Metadata } from "next";
import { LuBinoculars, LuCompass } from "react-icons/lu";
import { PageHero } from "@/components/blocks";
import { JourneysMap } from "@/components/journeys-map";
import { Button, Container, Eyebrow, H2, Lead, Note, Section, TextLink, cx } from "@/components/ui";
import { ZonesTable } from "@/components/zones-table";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Safaris & Journeys across Corbett and Uttarakhand",
  description:
    "Explore Corbett safari zones and seasons alongside customised Uttarakhand tours, family holidays, MICE, destination weddings and school trips with Jungle Diaries.",
  alternates: { canonical: "/safaris" },
};

const EXPERIENCES = [
  { title: "Jungle safaris", text: "Wildlife tours and safaris in Corbett, matched to the zone, season and the time you have." },
  { title: "Birdwatching", text: "Birdwatching and nature experiences, planned by a team led by an ornithologist." },
  { title: "Photography", text: "Wildlife and nature photography experiences for those who come with a camera." },
];

const OFFERS = [
  { title: "In the forest", items: ["Wildlife tours and jungle safaris", "Birdwatching and nature experiences", "Wildlife and nature photography"] },
  { title: "Holidays", items: ["Customised family holidays", "Customised Uttarakhand tours", "Hotel and resort bookings"] },
  {
    title: "Groups and occasions",
    items: ["MICE: meetings, incentives, conferences and events", "Destination weddings and celebrations", "School and educational group tours"],
  },
  { title: "Getting around", items: ["Transportation, sightseeing and itinerary coordination"] },
];

const DESTINATIONS = ["Nainital", "Bhimtal", "Mussoorie", "Ranikhet", "Rishikesh", "Haridwar", "Mukteshwar", "Kausani"];

const AUDIENCE = [
  { title: "Families", text: "Holidays built around children, grandparents and everyone's pace." },
  { title: "Couples", text: "Quiet stays and unhurried days in the forest." },
  { title: "Wildlife enthusiasts", text: "Safaris, birding and photography planned around zones and seasons." },
  { title: "Leisure travellers", text: "A short break or a longer loop through the hills." },
  { title: "Small groups", text: "Friends travelling together, with stays that feel like your own." },
  { title: "Corporate groups", text: "Meetings, incentives, conferences and offsites." },
  { title: "Event planners", text: "Destination weddings and celebrations in Corbett and beyond." },
  { title: "Schools", text: "Educational group tours with nature at the centre." },
];

export default function SafarisPage() {
  return (
    <>
      <PageHero
        crumb="Safaris & Journeys"
        eyebrow="Corbett Safaris & Uttarakhand Journeys"
        title="Know your zone, then explore Uttarakhand"
        intro="Corbett is visited zone by zone, each with its own gate and season. Beyond our stays, we plan whole trips across Uttarakhand: stays, transport, sightseeing and custom itineraries."
        note="Our stays are on Dhela Road, a short drive from the Dhela gate."
        wordmark="Corbett"
      />

      <Section tone="paper" id="zones" aria-labelledby="zones-title">
        <Container className="grid items-start gap-[clamp(32px,5vw,80px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <Eyebrow>Zones and seasons</Eyebrow>
            <H2 id="zones-title" className="mb-[22px]">
              Two zones stay open all year
            </H2>
            <Lead>
              Dhela and Jhirna remain open through the year. Bijrani and Durga Devi reopen in mid-October, and Dhikala in
              mid-November.
            </Lead>
            <Lead className="mt-3.5">The rooms at Amaltas Villa take their names from these forests.</Lead>
            <div className="mt-[30px] rounded-card border border-line bg-paper px-6 py-[22px]">
              <b className="mb-1.5 block font-display text-[1.35rem] font-normal">Plan it with a naturalist</b>
              <p className="text-small text-ink-soft">
                Kiran Sagar, our Cluster GM and Head of Operations, is a naturalist and ornithologist with deep knowledge
                of Corbett&apos;s wildlife and birds. Tell us your dates and the team will suggest the zone that fits.
              </p>
            </div>
          </div>
          <div>
            <ZonesTable />
            <div className="mt-[22px] flex flex-wrap items-baseline justify-between gap-x-7 gap-y-3">
              <Note className="max-w-[44ch] text-[1.1rem]">
                Seasons are set by Corbett Tiger Reserve and depend on weather. We check them for your dates.
              </Note>
              <TextLink href={LINKS.permitPortal} external>
                Official permit portal
              </TextLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="forest" aria-labelledby="exp-title">
        <Container>
          <Eyebrow>Wildlife experiences</Eyebrow>
          <H2 id="exp-title" className="mb-[clamp(32px,4vw,48px)]">
            Three ways into the forest
          </H2>
          <div className="grid gap-[clamp(16px,2.4vw,28px)] md:grid-cols-3">
            {EXPERIENCES.map((e) => (
              <div key={e.title} className="flex min-w-0 flex-col gap-2.5 border-t-[1.5px] border-sand pt-[18px]">
                <h3 className="text-h3">{e.title}</h3>
                <p className="text-small text-sand-soft">{e.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-[clamp(44px,6vw,64px)] grid items-center gap-[clamp(24px,5vw,64px)] border-t border-sand-line pt-[clamp(32px,5vw,48px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div>
              <Eyebrow>Wildlife with responsibility</Eyebrow>
              <h3 className="text-h2">The forest comes first</h3>
            </div>
            <div>
              <Lead>
                We promote wildlife tourism that respects animals, forests, local communities and the rules of the protected area.
              </Lead>
              <Lead className="mt-3.5">
                Around the safari, we coordinate the rest: where you stay, transport, sightseeing, meals and any special arrangements.
              </Lead>
              <div className="mt-7">
                <Button href="/contact-us#safari">
                  <LuBinoculars className="size-[18px] flex-none" aria-hidden="true" />
                  Plan a safari
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper" id="journeys" aria-labelledby="what-title">
        <Container className="grid items-start gap-[clamp(32px,5vw,72px)] lg:grid-cols-2">
          <div>
            <Eyebrow>Journeys across Uttarakhand</Eyebrow>
            <H2 id="what-title" className="mb-[clamp(28px,3vw,40px)]">
              Ten kinds of trips, one team
            </H2>
            <div className="grid gap-x-8 gap-y-[30px] sm:grid-cols-2">
              {OFFERS.map((group) => (
                <div key={group.title}>
                  <h3 className="mb-2.5 text-[1.25rem]">{group.title}</h3>
                  <ul className="grid gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-4 text-small leading-[1.45] text-(--soft) before:absolute before:top-[0.62em] before:left-0 before:h-[1.5px] before:w-[7px] before:bg-(--dot) before:content-['']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div>
            <JourneysMap />
            <ul aria-label="Key destinations" className="mt-4 flex flex-wrap gap-2">
              <li className="rounded-card bg-marigold px-3 pt-1.5 pb-[5px] text-[0.9rem] leading-none font-semibold text-gold-ink">
                Jim Corbett
              </li>
              {[...DESTINATIONS, "and other Himalayan destinations"].map((d) => (
                <li key={d} className="rounded-card border border-(--rule) px-3 pt-1.5 pb-[5px] text-[0.9rem] leading-none">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="forest" aria-labelledby="aud-title">
        <Container>
          <Eyebrow>Who we plan for</Eyebrow>
          <H2 id="aud-title" className="mb-[clamp(32px,4vw,48px)]">
            Every trip starts with who&apos;s coming
          </H2>
          <ul className="grid border-t-[1.5px] border-sand sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE.map((a, i) => (
              <li
                key={a.title}
                className={cx(
                  "min-w-0 border-b border-(--rule) pt-5 pr-5 pb-[22px]",
                  i % 2 === 1 && "sm:border-l sm:pl-5",
                  i % 4 === 2 && "lg:border-l lg:pl-5",
                )}
              >
                <h3 className="text-[1.25rem] leading-[1.3]">{a.title}</h3>
                <p className="mt-1.5 text-small text-(--soft)">{a.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-[clamp(36px,5vw,56px)] flex flex-wrap items-center justify-between gap-6 pt-2">
            <div>
              <h3 className="text-h3">Where should the journey go?</h3>
              <p className="mt-1.5 max-w-[54ch] text-small text-(--soft)">
                Tell us the places on your list and how long you have. We&apos;ll suggest a route, stays and transport.
              </p>
            </div>
            <Button href="/contact-us#tour">
              <LuCompass className="size-[18px] flex-none" aria-hidden="true" />
              Plan a journey
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
