"use client";

import { PropertyOverviewSlider, type PropertySlide } from "./property-overview-slider";

const VILLA_SLIDES: PropertySlide[] = [
  {
    src: "/amaltas/image2.jpg",
    alt: "The stone cottage and pool at Amaltas Villa",
  },
  {
    src: "/amaltas/image1.jpg",
    alt: "Amaltas Villa outdoor seating and peaceful forest lawn",
  },
  {
    src: "/amaltas/image4.jpg",
    alt: "Amaltas Villa courtyard and sunlit forest surroundings",
  },
  {
    src: "/amaltas/image3.jpg",
    alt: "Amaltas Villa veranda and stone architecture surrounded by greenery",
  },
  {
    src: "/new-amaltas/image5.webp",
    alt: "Amaltas Villa forest-facing terrace and lush courtyard",
  },
  {
    src: "/new-amaltas/image6.webp",
    alt: "Amaltas Villa serene boutique stay amidst Corbett woods",
  },
];

export function AmaltasVillaSlider() {
  return (
    <PropertyOverviewSlider
      slides={VILLA_SLIDES}
      note="Wake up slowly. The forest isn't going anywhere."
      labelPrefix="villa"
      noteClassName="!text-(--eyebrow)"
      className="max-lg:order-2 sm:max-lg:mb-2"
    />
  );
}
