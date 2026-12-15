"use client";

import { useState } from "react";
import { LuMinus, LuPlus } from "react-icons/lu";
import { Container, Eyebrow, H2, Lead, Section, cx } from "./ui";

export interface PropertyFaqItem {
  q: string;
  a: string;
}

export function PropertyFaqs({
  id = "faqs",
  tone = "forest",
  tight = false,
  eyebrow = "Good to know",
  title = "Before you enquire",
  intro,
  items,
}: {
  id?: string;
  tone?: "paper" | "paper-2" | "forest" | "deep";
  tight?: boolean;
  eyebrow?: string;
  title?: string;
  intro?: string;
  items: PropertyFaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = tone === "forest" || tone === "deep";

  return (
    <Section tone={tone} tight={tight} id={id} aria-labelledby={`${id}-title`}>
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:gap-16">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>{eyebrow}</Eyebrow>
            <H2 id={`${id}-title`}>{title}</H2>
            {intro && <Lead className="mt-4">{intro}</Lead>}
          </div>

          <div className="divide-y divide-(--rule) border-y border-(--rule)">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors sm:py-6"
                  >
                    <span
                      className={cx(
                        "min-w-0 flex-1 font-display text-[1.2rem] leading-[1.3] transition-colors sm:text-[1.38rem]",
                        isOpen
                          ? isDark
                            ? "text-marigold"
                            : "text-ink"
                          : isDark
                            ? "text-sand group-hover:text-marigold"
                            : "text-ink group-hover:text-(--eyebrow)",
                      )}
                    >
                      {item.q}
                    </span>

                    <span
                      aria-hidden="true"
                      className={cx(
                        "flex size-9 flex-none items-center justify-center rounded-full border transition-colors duration-200",
                        isOpen
                          ? "border-marigold bg-marigold text-gold-ink"
                          : isDark
                            ? "border-sand-line text-marigold group-hover:border-marigold"
                            : "border-gold/45 text-(--eyebrow) group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink",
                      )}
                    >
                      {isOpen ? <LuMinus className="size-4" /> : <LuPlus className="size-4" />}
                    </span>
                  </button>

                  <div
                    className={cx(
                      "grid transition-[grid-template-rows] duration-300 ease-in-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-8 text-base leading-[1.65] text-(--soft) sm:pb-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
