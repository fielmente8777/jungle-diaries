import { LuMapPin } from "react-icons/lu";
import { Container, Eyebrow, H2, Lead, Section } from "./ui";

export type LocationDistance = {
  place: string;
  distance: string;
};

interface PropertyLocationProps {
  eyebrow?: string;
  title: string;
  subtext: string;
  address: string;
  distances: LocationDistance[];
  mapEmbedUrl: string;
  mapLinkUrl?: string;
  mapTitle: string;
  tone?: "paper" | "paper-2" | "forest" | "deep";
  tight?: boolean;
}

export function PropertyLocation({
  eyebrow = "Location",
  title,
  subtext,
  address,
  distances,
  mapEmbedUrl,
  mapTitle,
  tone = "paper",
  tight = false,
}: PropertyLocationProps) {
  return (
    <Section id="location" tone={tone} tight={tight} aria-labelledby="location-title">
      <Container>
        <div className="grid grid-cols-1 items-center gap-[clamp(28px,5vw,60px)] lg:grid-cols-2">
          <div className="flex min-w-0 flex-col max-lg:contents lg:order-1">
            <div className="max-lg:order-1">
              <Eyebrow>{eyebrow}</Eyebrow>
              <H2 id="location-title">{title}</H2>
              <Lead className="mt-4">{subtext}</Lead>
            </div>

            <div className="max-lg:order-3">
              <p className="inline-flex items-start gap-2.5 font-sans text-base font-medium leading-[1.5] text-ink lg:mt-4">
                <LuMapPin className="mt-1 size-4.5 flex-none text-(--eyebrow)" aria-hidden="true" />
                <span>{address}</span>
              </p>

              <div className="mt-6 divide-y divide-(--rule) border-y border-(--rule)">
                {distances.map((row) => (
                  <div
                    key={row.place}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="font-sans text-base text-(--soft)">{row.place}</span>
                    <span className="flex-none font-sans text-base font-semibold leading-none text-(--eyebrow) tabular-nums">
                      {row.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative h-[320px] w-full min-w-0 overflow-hidden rounded-card border border-(--rule) bg-[#FAF6EE] shadow-[0_14px_34px_rgba(19,28,21,0.1)] max-lg:order-2 sm:h-[440px] lg:order-2 lg:h-[540px]">
            <iframe
              title={mapTitle}
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
