import type { Metadata } from "next";
import { GalleryView } from "@/components/gallery-view";
import { Container, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gallery: A Visual Journey | Jungle Diaries Corbett",
  description:
    "A glimpse of the comfort, beauty, and memories that await at Amaltas Villa and Destinn Dhela Retreat. Every photo tells the story of your perfect Jim Corbett stay.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <section
        aria-labelledby="page-title"
        className="tone-paper relative isolate overflow-hidden bg-gradient-to-b from-[#FBF7EE] via-[#F2E5CB] to-paper px-(--gutter) pt-[clamp(68px,8vw,104px)] pb-[clamp(36px,4.5vw,56px)]"
      >
        {/* Warm sunlit radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_65%_at_50%_0%,rgba(214,164,28,0.2),transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-20 bg-gradient-to-t from-paper to-transparent"
        />

        <Container className="relative z-10 text-center">
          <div className="mx-auto max-w-[920px] px-4 py-4 sm:px-10 sm:py-6">
            <h1
              id="page-title"
              className="font-display text-[clamp(2.4rem,1.9rem+2.4vw,4rem)] font-normal tracking-[0.02em] text-ink"
            >
              Gallery
            </h1>

            <p className="mt-2 inline-block -rotate-2 font-hand text-[clamp(1.75rem,1.35rem+1.6vw,2.5rem)] text-[#8f6226]">
              A Visual Journey
            </p>

            <p className="mx-auto mt-4 max-w-[54ch] text-lead text-ink-soft">
              A glimpse of the comfort, beauty, and memories that await. Every photo tells the story of your perfect
              stay.
            </p>

            {/* Ornamental golden divider line */}
            <div aria-hidden="true" className="mx-auto mt-7 flex max-w-[340px] items-center justify-center gap-3">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/65 to-gold" />
              <span className="size-1.5 rounded-full bg-gold/75" />
              <span className="size-2.5 rotate-45 border-[1.5px] border-gold bg-[#F7EEDB]" />
              <span className="size-1.5 rounded-full bg-gold/75" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/65 to-gold" />
            </div>
          </div>
        </Container>
      </section>

      {/* Gallery Grid & Filter Section */}
      <Section tone="paper" tight className="pt-8 sm:pt-12">
        <Container>
          <GalleryView />
        </Container>
      </Section>
    </>
  );
}

