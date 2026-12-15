import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { LuBinoculars, LuHouse } from "react-icons/lu";
import { whatsappLink } from "@/lib/site";
import { Button, cx, WhatsAppIcon } from "./ui";

function MoonIcon() {
  return (
    <svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 6.66675H29.3333"
        stroke="#E8BD3A"
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.6667 4V9.33333"
        stroke="#E8BD3A"
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.98 16.6479C27.855 18.9627 27.0622 21.1919 25.6974 23.0658C24.3326 24.9397 22.4542 26.3781 20.2894 27.2073C18.1245 28.0364 15.7658 28.2207 13.4984 27.7379C11.231 27.2551 9.15193 26.1259 7.51261 24.4868C5.87328 22.8476 4.74384 20.7687 4.26081 18.5014C3.77779 16.234 3.96185 13.8753 4.79076 11.7103C5.61967 9.54533 7.05794 7.6668 8.93169 6.3018C10.8054 4.93679 13.0345 4.14375 15.3493 4.01855C15.8893 3.98921 16.172 4.63188 15.8853 5.08921C14.9265 6.62329 14.516 8.43704 14.7207 10.2345C14.9254 12.0319 15.7332 13.7069 17.0124 14.9861C18.2916 16.2653 19.9666 17.0732 21.7641 17.2779C23.5615 17.4826 25.3753 17.072 26.9093 16.1132C27.368 15.8265 28.0093 16.1079 27.98 16.6479Z"
        stroke="#E8BD3A"
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type SignatureExperienceProps = {
  id: string;
  titleId: string;
  eyebrow: string;
  title: string;
  description: string;
  image: StaticImageData | string;
  imageAlt: string;
  icon: ReactNode;
  compact?: boolean;
  action?: ReactNode;
};

function SignatureExperienceBanner({
  id,
  titleId,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  icon,
  compact = false,
  action,
}: SignatureExperienceProps) {
  return (
    <section id={id} aria-labelledby={titleId} className="tone-paper bg-[#EADCC0]">
      <div
        className={cx(
          "signature-experience group relative isolate overflow-hidden border-y border-line bg-[#EADCC0]",
          compact && "signature-experience--compact",
          compact && Boolean(action) && "!h-[395px] max-lg:!h-[590px] max-sm:!h-[570px]",
        )}
      >
        <div className="signature-experience-image absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            {...(typeof image !== "string" ? { placeholder: "blur" } : {})}
            sizes="100vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        <div className="signature-experience-fade absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] items-start px-5 sm:px-8 lg:items-center lg:px-12 xl:px-14">
          <div
            className={cx(
              "signature-experience-copy flex w-full flex-col items-start",
              compact ? "py-6 lg:max-w-[740px] lg:py-7" : "py-10 lg:max-w-[636px] lg:py-12",
            )}
          >
            <span aria-hidden="true" className={compact ? "mb-3.5" : "mb-5"}>
              {icon}
            </span>

            <p
              className={cx(
                "rounded border border-[#8F6226]/35 bg-[#EADCC0]/90 px-4 py-2 text-xs font-medium leading-5 tracking-[1.5px] text-[#8F6226] uppercase sm:text-sm",
                compact ? "mb-3.5" : "mb-5",
              )}
            >
              {eyebrow}
            </p>

            <h2 id={titleId} className="text-h2 text-ink">
              {title}
            </h2>

            <p
              className={cx(
                "text-base leading-[1.65] text-ink-soft sm:text-lg",
                compact ? "mt-3.5 max-w-[535px]" : "mt-5 max-w-xl",
              )}
            >
              {description}
            </p>
            {action && <div className="mt-5">{action}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StargazingBanner() {
  return (
    <SignatureExperienceBanner
      id="stargazing-banner"
      titleId="signature-exp-title"
      eyebrow="A SIGNATURE DESTINN DHELA EXPERIENCE"
      title="Evenings End Beneath A Sky Full Of Stars."
      description="After the forest quiets, the night becomes the destination. Slow down on the rooftop and discover the sky through dedicated astronomical equipment."
      image="/destinn/rooftop-stargazing.jpg"
      imageAlt="Stargazing through astronomical equipment on the rooftop at Destinn Dhela Retreat"
      icon={<MoonIcon />}
    />
  );
}

export function NaturalistBanner() {
  return (
    <SignatureExperienceBanner
      id="naturalist-banner"
      titleId="naturalist-exp-title"
      eyebrow="Naturalist guidance"
      title="Plan it with a naturalist"
      description="Kiran Sagar, our Cluster GM and Head of Operations, is a naturalist and ornithologist with deep knowledge of Corbett's wildlife and birds. Tell us your dates and the team will suggest the zone that fits."
      image="/new-jd/about.webp"
      imageAlt="Misty layered forest hills across Jim Corbett National Park"
      icon={<LuBinoculars className="size-8 text-[#E8BD3A]" strokeWidth={1.75} />}
      compact
    />
  );
}

export function WholeVillaBanner() {
  return (
    <SignatureExperienceBanner
      id="whole-villa-banner"
      titleId="whole-villa-exp-title"
      eyebrow="Whole villa · 5 rooms"
      title="Reserve all five rooms together"
      description="Want the whole villa? Talk to us about booking all five rooms for a family gathering or a small group."
      image="/new-jd/new-about.webp"
      imageAlt="Amaltas Villa forest-facing terrace and lush courtyard for family and group stays"
      icon={<LuHouse className="size-8 text-[#E8BD3A]" strokeWidth={1.75} />}
      compact
      action={
        <Button
          href={whatsappLink(
            "Hello Jungle Diaries, I'd like to enquire about booking the whole Amaltas Villa (all 5 rooms).",
          )}
          external
        >
          <WhatsAppIcon />
          WhatsApp us
        </Button>
      }
    />
  );
}
