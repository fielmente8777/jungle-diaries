import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks";
import { TripPlanner } from "@/components/trip-planner";
import { Container, Section, TextLink } from "@/components/ui";
import { AMALTAS_EMAIL, DESTINN_EMAIL, LINKS, PHONES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Jungle Diaries or share your dates, group and interests. We'll reply on WhatsApp with stays, safari availability and rates for Jim Corbett and Uttarakhand.",
  alternates: { canonical: "/contact-us" },
};

const blockTitle = "mb-2 font-sans text-label font-semibold tracking-[0.14em] text-sand-soft uppercase";

export default function ContactUsPage() {
  return (
    <>
      <PageHero
        crumb="Contact Us"
        eyebrow="Jungle Diaries · Reservations & Trip Planning"
        title={
          <>
            <span className="block">Tell us when you&apos;re travelling,</span>
            <span className="block">
              we&apos;ll plan the <em className="text-marigold italic">rest</em>
            </span>
          </>
        }
        intro="Fill in what you know or reach us directly. We'll reply on WhatsApp with options, rates and safari availability for your dates."
        image="/dd-pic/reception.webp"
        imageAlt="Warm hospitality reception desk at Destinn Dhela Retreat by Jungle Diaries"
        centered
        hideCrumb
      />

      <Section tone="paper" aria-label="Contact form and contact details">
        <Container className="grid items-center gap-[clamp(32px,5vw,80px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <TripPlanner />

          <aside
            aria-label="Contact details"
            className="tone-forest grid gap-[26px] rounded-card border border-sand-line bg-forest-deep p-[clamp(22px,3vw,32px)]"
          >
            <h2 className="text-h3">Reservations</h2>
            <div className="border-b border-sand-line pb-4">
              <h3 className={blockTitle}>Contact</h3>
              {PHONES.map((p) => (
                <Link
                  key={p}
                  href={`tel:${p.replace(/[\s-]/g, "")}`}
                  className="inline-block text-base font-semibold text-sand tabular-nums no-underline hover:underline hover:decoration-marigold"
                >
                  {p}
                </Link>
              ))}
            </div>
            <div className="border-b border-sand-line pb-4">
              <h3 className={blockTitle}>Email</h3>
              <div className="grid gap-3">
                <div>
                  <span className="block text-label font-semibold tracking-[0.12em] text-marigold uppercase">
                    Amaltas Villa
                  </span>
                  <Link
                    href={`mailto:${AMALTAS_EMAIL}`}
                    className="mt-0.5 block break-words text-base font-semibold text-sand no-underline hover:underline hover:decoration-marigold"
                  >
                    amaltasbythejunglediaries
                    <wbr />
                    @gmail.com
                  </Link>
                </div>
                <div>
                  <span className="block text-label font-semibold tracking-[0.12em] text-marigold uppercase">
                    Destinn Dhela Retreat
                  </span>
                  <Link
                    href={`mailto:${DESTINN_EMAIL}`}
                    className="mt-0.5 block break-words text-base font-semibold text-sand no-underline hover:underline hover:decoration-marigold"
                  >
                    destindhellaretreat
                    <wbr />
                    @gmail.com
                  </Link>
                </div>
              </div>
            </div>
            <div>
              <h3 className={blockTitle}>Our Villas</h3>
              <div className="grid gap-4">
                <div>
                  <span className="block text-label font-semibold tracking-[0.12em] text-marigold uppercase">
                    Amaltas Villa
                  </span>
                  <address className="mt-0.5 text-base leading-normal font-medium text-sand not-italic">
                    <Link
                      href={LINKS.amaltasDirections}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Get directions to Amaltas Villa on Google Maps"
                      className="text-sand no-underline hover:underline hover:decoration-marigold"
                    >
                      Himmatpur Dotiyal, Dhela Road,
                      <br />
                      Ramnagar, Uttarakhand
                    </Link>
                  </address>
                  <TextLink href="/amaltas-villa" className="mt-2 inline-block text-small">
                    Explore Amaltas
                  </TextLink>
                </div>
                <div>
                  <span className="block text-label font-semibold tracking-[0.12em] text-marigold uppercase">
                    Destinn Dhela Retreat
                  </span>
                  <address className="mt-0.5 text-base leading-normal font-medium text-sand not-italic">
                    <Link
                      href={LINKS.destinnDirections}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Get directions to Destinn Dhela Retreat on Google Maps"
                      className="text-sand no-underline hover:underline hover:decoration-marigold"
                    >
                      Dhela Road, Ramnagar, Uttarakhand
                      <br />
                      About 4 km from Ramnagar Railway Station
                    </Link>
                  </address>
                  <TextLink href="/destinn-dhela-retreat" className="mt-2 inline-block text-small">
                    Explore Destinn Dhela
                  </TextLink>
                </div>
              </div>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
