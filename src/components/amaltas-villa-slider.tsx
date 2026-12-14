"use client";

import { PropertyOverviewSlider, type PropertySlide } from "./property-overview-slider";

const VILLA_SLIDES: PropertySlide[] = [
  {
    src: "/amaltas/image2.jpg",
    alt: "The stone cottage and pool at Amaltas Villa",
  },
  {
    src: "/new-amaltas/image2.jpg",
    alt: "Amaltas Villa stone cottage and swimming pool in Jim Corbett",
  },
  {
    src: "/amaltas/dining-image.jpg",
    alt: "Amaltas Villa pool terrace and lit verandas at dusk",
  },
  {
    src: "/new-amaltas/image5.webp",
    alt: "Amaltas Villa forest-facing terrace and lush courtyard",
  },
  {
    src: "/new-amaltas/image6.webp",
    alt: "Amaltas Villa serene boutique stay amidst Corbett woods",
  },
  {
    src: "/amaltas/image1.jpg",
    alt: "Amaltas Villa outdoor seating and peaceful forest lawn",
  },
  {
    src: "/amaltas/image3.jpg",
    alt: "Amaltas Villa veranda and stone architecture surrounded by greenery",
  },
];

export function AmaltasVillaSlider() {
  return (
    <PropertyOverviewSlider
      slides={VILLA_SLIDES}
      note="Wake up slowly. The forest isn't going anywhere."
      labelPrefix="villa"
    />
  );
}
