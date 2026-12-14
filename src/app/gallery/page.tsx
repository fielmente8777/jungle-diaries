import type { Metadata } from "next";
import { PageHero } from "@/components/blocks";
import { GalleryView } from "@/components/gallery-view";
import { Container, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gallery — A Visual Journey | Jungle Diaries Corbett",
  description:
    "A glimpse of the comfort, beauty, and memories that await at Amaltas Villa and Destinn Dhela Retreat. Every photo tells the story of your perfect Jim Corbett stay.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="Jungle Diaries · A Visual Journey"
        title={
          <>
            <span className="block">
              A <em className="text-marigold italic">visual</em> journey
            </span>
            <span className="block">through our Corbett stays</span>
          </>
        }
        intro="A glimpse of the comfort, beauty, and memories that await. Every photo tells the story of your perfect stay."
        image="/am-pic/view.webp"
        imageAlt="Serene property and forest views at Amaltas Villa in Jim Corbett"
        centered
        hideCrumb
      />

      {/* Gallery Grid & Filter Section */}
      <Section tone="paper" tight className="pt-10 sm:pt-14">
        <Container>
          <GalleryView />
        </Container>
      </Section>
    </>
  );
}

