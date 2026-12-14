"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LuCompass } from "react-icons/lu";
import logo from "@/images/jd-logo.png";
import { NAV } from "@/lib/site";
import { openPlanTripModal } from "./plan-trip-modal";
import { cx } from "./ui";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const primary = NAV.filter((n) => n.href !== "/");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-sand-line bg-forest-deep/95 px-(--gutter) text-sand backdrop-blur-md">
      <div className="mx-auto flex h-[80px] max-w-[1200px] items-center justify-between gap-4 sm:h-[86px]">
        <Link href="/" className="flex min-w-0 items-center gap-3.5 no-underline" onClick={() => setOpen(false)}>
          <Image src={logo} alt="" width={56} height={56} className="size-12 flex-none sm:size-14" preload />
          <span className="text-[0.9rem] font-bold tracking-[0.14em] whitespace-nowrap uppercase sm:text-[1.05rem] sm:tracking-[0.2em]">
            Jungle Diaries
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-3.5 xl:gap-6">
          {primary.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "relative hidden py-1.5 text-[0.96rem] font-medium whitespace-nowrap no-underline transition-colors lg:inline-block xl:text-[1.0625rem]",
                  "after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-left after:bg-marigold after:transition-transform after:duration-200 after:content-['']",
                  active
                    ? "text-sand after:scale-x-100"
                    : "text-sand-soft after:scale-x-0 hover:text-sand hover:after:scale-x-100 active:text-sand active:after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openPlanTripModal();
            }}
            className="hidden cursor-pointer items-center gap-2.5 rounded-card border-[1.5px] border-transparent bg-gold px-[22px] pt-[15px] pb-[13px] text-[0.875rem] leading-none font-semibold tracking-[0.04em] whitespace-nowrap text-gold-ink uppercase no-underline transition-all duration-200 hover:-translate-y-px hover:border-sand hover:bg-transparent hover:text-sand active:border-sand active:bg-transparent active:text-sand min-[421px]:inline-flex"
          >
            <LuCompass className="size-[18px] flex-none" aria-hidden="true" />
            Plan a trip
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-panel"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-card border border-sand-line px-3.5 py-2.5 text-[0.92rem] leading-none font-semibold text-sand lg:hidden"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="size-4">
              {open ? <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /> : <path d="M2 4.5h12M2 8h12M2 11.5h12" />}
            </svg>
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </div>

      <div id="menu-panel" hidden={!open} className="mx-auto max-w-[1200px] border-t border-sand-line pt-2.5 pb-[18px] lg:hidden">
        <ul className="grid">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between gap-3 border-b border-sand-line px-0.5 py-[13px] no-underline transition-colors duration-200 hover:text-marigold"
                >
                  <span className={cx("font-display text-[1.45rem] leading-[1.1]", active && "text-marigold")}>
                    {item.label}
                  </span>
                  <span className="text-right text-[0.85rem] text-sand-soft">{item.hint}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
