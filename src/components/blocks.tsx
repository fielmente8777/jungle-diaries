import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LuCompass } from "react-icons/lu";
import { GENERAL_ENQUIRY, whatsappLink } from "@/lib/site";
import { PlanTripModalButton } from "./plan-trip-modal";
import { Button, Container, cx, Lead, Note, Section, WhatsAppIcon } from "./ui";

type PageHeroProps = {
  crumb: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image?: StaticImageData | string;
  imageAlt?: string;
  logo?: { src: StaticImageData | string; alt: string; height: number; width?: number };
  wordmark?: string;
  note?: ReactNode;
  centered?: boolean;
  hideCrumb?: boolean;
  children?: ReactNode;
};

export function PageHero({
  crumb,
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  logo,
  wordmark,
  note,
  centered = false,
  hideCrumb = false,
  children,
}: PageHeroProps) {
  const photo = Boolean(image);
  return (
    <section
      aria-labelledby="page-title"
      className={cx(
        "group relative isolate overflow-hidden px-(--gutter)",
        photo && centered
          ? "tone-photo flex min-h-[620px] flex-col justify-center bg-forest-deep pt-[clamp(96px,10vw,140px)] pb-[clamp(68px,7vw,104px)] sm:min-h-[720px] lg:min-h-[800px] xl:min-h-[860px]"
          : photo
            ? "tone-photo min-h-[600px] bg-forest-deep pt-[clamp(140px,18vw,240px)] pb-[clamp(64px,8vw,96px)] sm:min-h-[680px] lg:min-h-[780px]"
            : "tone-deep pt-[clamp(72px,10vw,132px)] pb-[clamp(48px,6vw,76px)]",
      )}
    >
      {image && (
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          {...(typeof image !== "string" ? { placeholder: "blur" } : {})}
          sizes="100vw"
          className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}
      <Container className={centered ? "relative z-10 my-auto text-center" : undefined}>
        <div className={centered ? "mx-auto max-w-[920px]" : undefined}>
          {!hideCrumb && (
            <nav aria-label="Breadcrumb" className="mb-[26px] flex flex-wrap gap-2 text-[0.85rem] text-(--soft)">
              <Link href="/" className="no-underline opacity-80 hover:underline hover:opacity-100">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{crumb}</span>
            </nav>
          )}
          {logo && (
            <div className={centered ? "mb-5 flex justify-center" : "mb-[22px]"}>
              <span className="inline-block overflow-hidden rounded-card">
                {typeof logo.src === "string" ? (
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width ?? Math.round((logo.height * 972) / 583)}
                    height={logo.height}
                    style={{ height: logo.height, width: "auto" }}
                  />
                ) : (
                  <Image src={logo.src} alt={logo.alt} style={{ height: logo.height, width: "auto" }} />
                )}
              </span>
            </div>
          )}
          {centered ? (
            <>
              <p className="inline-flex min-h-[34px] items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-[12px] sm:text-[12px]">
                {eyebrow}
              </p>
              <h1
                id="page-title"
                className="mx-auto mt-6 text-hero text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)]"
              >
                {title}
              </h1>
              <p className="mx-auto mt-5 max-w-[58ch] text-lead text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                {intro}
              </p>
            </>
          ) : (
            <>
              <p className="mb-4 text-[0.875rem] font-semibold tracking-[0.16em] text-(--eyebrow) uppercase sm:text-[1rem]">
                {eyebrow}
              </p>
              <h1 id="page-title" className="max-w-[16ch] text-page drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
                {title}
              </h1>
              <p className="mt-[22px] max-w-[56ch] text-lead text-(--soft) drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                {intro}
              </p>
            </>
          )}
          {note && <Note className={centered ? "mx-auto mt-[22px]" : "mt-[22px]"}>{note}</Note>}
          {children && (
            <div className={cx("mt-8 flex flex-wrap gap-3", centered && "justify-center")}>{children}</div>
          )}
        </div>
      </Container>
      {wordmark && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[calc(var(--gutter)*-0.5)] bottom-[-0.2em] -z-10 hidden font-display text-[clamp(6rem,15vw,14rem)] leading-none whitespace-nowrap text-sand/[0.07] md:block"
        >
          {wordmark}
        </span>
      )}
    </section>
  );
}

export function NextPage({ href, title, sub }: { href: string; title: string; sub: string }) {
  return (
    <Link href={href} className="group tone-paper-2 block border-t border-line px-(--gutter) py-[clamp(44px,6vw,72px)] no-underline">
      <Container className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <span className="mb-2.5 block text-label font-semibold tracking-[0.16em] text-ink-soft uppercase">Next</span>
          <span className="font-display text-h2">{title}</span>
          <span className="mt-2 block text-ink-soft">{sub}</span>
        </div>
        <span
          aria-hidden="true"
          className="font-display text-h2 text-note transition-transform duration-300 group-hover:translate-x-2"
        >
          →
        </span>
      </Container>
    </Link>
  );
}

export function CtaBand({
  title,
  text,
  href,
  button,
  tone = "forest",
  useModal = false,
}: {
  title: string;
  text: string;
  href: string;
  button: string;
  tone?: "paper" | "paper-2" | "forest" | "deep";
  useModal?: boolean;
}) {
  return (
    <Section tone={tone} tight aria-labelledby="cta-title">
      <Container className="grid items-center gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h2 id="cta-title" className="text-h2">
            {title}
          </h2>
          <Lead className="mt-4">{text}</Lead>
        </div>
        <div className="flex flex-wrap gap-3 max-sm:grid max-sm:w-full max-sm:grid-cols-2 max-sm:gap-2.5">
          {useModal ? (
            <PlanTripModalButton
              label={button}
              className="max-sm:w-full max-sm:justify-center max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[0.78rem] max-[359px]:px-2 max-[359px]:text-[0.72rem]"
            />
          ) : (
            <Button
              href={href}
              className="max-sm:w-full max-sm:justify-center max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[0.78rem] max-[359px]:px-2 max-[359px]:text-[0.72rem]"
            >
              <LuCompass className="size-[18px] flex-none" aria-hidden="true" />
              {button}
            </Button>
          )}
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
      </Container>
    </Section>
  );
}

export function FactGrid({ facts }: { facts: Array<{ big: string; small: string }> }) {
  return (
    <ul className="grid grid-cols-2 border-t border-(--rule)">
      {facts.map((f, i) => (
        <li
          key={f.big}
          className={cx(
            "flex min-w-0 flex-col gap-0.5 border-b border-(--rule) py-3",
            i % 2 === 0 ? "pr-3.5" : "border-l pl-3.5",
          )}
        >
          <b className="font-display text-stat font-normal tabular-nums">{f.big}</b>
          <span className="text-small leading-[1.35] text-(--soft)">{f.small}</span>
        </li>
      ))}
    </ul>
  );
}
