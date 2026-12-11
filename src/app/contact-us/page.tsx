import type { Metadata } from "next";
import { TripPlanner } from "@/components/trip-planner";
import { Container, Section, TextLink } from "@/components/ui";
import { AMALTAS_EMAIL, DESTINN_EMAIL, PHONES } from "@/lib/site";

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
      <section className="tone-deep border-b border-sand-line bg-forest-deep px-(--gutter) pt-[clamp(44px,7vw,84px)] pb-[clamp(32px,5vw,56px)] text-center">
        <Container>
          <h1 className="font-display text-page font-normal tracking-[0.14em] text-sand uppercase">
            CONTACT US
          </h1>

          <p className="mt-1 font-hand text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] -rotate-1 text-marigold">
            Get in Touch
          </p>

          <p className="mx-auto mt-4 max-w-[56ch] text-lead text-sand-soft">
            Fill in what you know or reach us directly. We&apos;ll reply on WhatsApp with options, rates and safari availability for your dates.
          </p>

          <div className="mt-7 flex items-center justify-center gap-3" aria-hidden="true">
            <div className="h-px w-20 bg-sand-line sm:w-28" />
            <div className="size-1.5 rotate-45 bg-marigold" />
            <div className="h-px w-20 bg-sand-line sm:w-28" />
          </div>
        </Container>
      </section>

      <Section tone="paper" aria-label="Contact form and contact details">
        <Container className="grid items-center gap-[clamp(32px,5vw,80px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <TripPlanner />

          <aside
            aria-label="Contact details"
            className="tone-forest grid gap-[26px] rounded-card border border-sand-line bg-forest-deep p-[clamp(22px,3vw,32px)]"
          >
            <h2 className="text-[1.6rem]">Reservations</h2>
            <div className="border-b border-sand-line pb-4">
              <h3 className={blockTitle}>Contact</h3>
              {PHONES.map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/[\s-]/g, "")}`}
                  className="inline-block text-[1.08rem] font-semibold text-sand tabular-nums no-underline hover:underline hover:decoration-marigold"
                >
                  {p}
                </a>
              ))}
            </div>
            <div className="border-b border-sand-line pb-4">
              <h3 className={blockTitle}>Email</h3>
              <div className="grid gap-3">
                <div>
                  <span className="block text-[0.75rem] font-semibold tracking-[0.12em] text-marigold uppercase">
                    Amaltas Villa
                  </span>
                  <a
                    href={`mailto:${AMALTAS_EMAIL}`}
                    className="mt-0.5 block break-words text-[0.98rem] font-semibold text-sand no-underline hover:underline hover:decoration-marigold"
                  >
                    amaltasbythejunglediaries
                    <wbr />
                    @gmail.com
                  </a>
                </div>
                <div>
                  <span className="block text-[0.75rem] font-semibold tracking-[0.12em] text-marigold uppercase">
                    Destinn Dhela Retreat
                  </span>
                  <a
                    href={`mailto:${DESTINN_EMAIL}`}
                    className="mt-0.5 block break-words text-[0.98rem] font-semibold text-sand no-underline hover:underline hover:decoration-marigold"
                  >
                    destindhellaretreat
                    <wbr />
                    @gmail.com
                  </a>
                </div>
              </div>
            </div>
            <div>
              <h3 className={blockTitle}>Our Villas</h3>
              <div className="grid gap-4">
                <div>
                  <span className="block text-[0.75rem] font-semibold tracking-[0.12em] text-marigold uppercase">
                    Amaltas Villa
                  </span>
                  <address className="mt-0.5 leading-normal font-medium text-sand not-italic">
                    Himmatpur Dotiyal, Dhela Road,
                    <br />
                    Ramnagar, Uttarakhand
                  </address>
                  <TextLink href="/amaltas-villa" className="mt-2 inline-block text-[0.875rem]">
                    Explore Amaltas
                  </TextLink>
                </div>
                <div>
                  <span className="block text-[0.75rem] font-semibold tracking-[0.12em] text-marigold uppercase">
                    Destinn Dhela Retreat
                  </span>
                  <address className="mt-0.5 leading-normal font-medium text-sand not-italic">
                    Dhela Road, Ramnagar, Uttarakhand
                    <br />
                    About 4 km from Ramnagar Railway Station
                  </address>
                  <TextLink href="/destinn-dhela-retreat" className="mt-2 inline-block text-[0.875rem]">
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
