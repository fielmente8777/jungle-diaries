import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

type Tone = "paper" | "paper-2" | "forest" | "deep";

const toneClass: Record<Tone, string> = {
  paper: "tone-paper",
  "paper-2": "tone-paper-2",
  forest: "tone-forest",
  deep: "tone-deep",
};

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1200px]", className)}>{children}</div>;
}

export function Section({
  tone = "paper",
  tight = false,
  className,
  children,
  ...rest
}: { tone?: Tone; tight?: boolean } & ComponentProps<"section">) {
  return (
    <section
      className={cx(
        toneClass[tone],
        "overflow-x-clip px-(--gutter)",
        tight ? "py-[clamp(48px,6vw,80px)]" : "py-[clamp(64px,9vw,120px)]",
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}

export function Eyebrow({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <p
      id={id}
      className={cx(
        "mb-4 text-[0.875rem] font-semibold tracking-[0.16em] text-(--eyebrow) uppercase sm:text-[1rem]",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function Note({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-block -rotate-2 font-hand text-[1.2rem] leading-[1.3] text-(--mark)", className)}>
      {children}
    </span>
  );
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("max-w-[60ch] text-lead text-(--soft)", className)}>{children}</p>;
}

export function H2({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={cx("text-h2", className)}>
      {children}
    </h2>
  );
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cx(
        "mb-3.5 font-sans text-label font-semibold tracking-[0.14em] text-(--soft) uppercase",
        className,
      )}
    >
      {children}
    </h2>
  );
}

type ButtonProps = {
  href: string;
  variant?: "gold" | "ghost";
  external?: boolean;
  className?: string;
  children: ReactNode;
};

const buttonBase =
  "inline-flex items-center gap-2.5 rounded-card border-[1.5px] px-[22px] pt-[15px] pb-[13px] text-[0.875rem] leading-none font-semibold tracking-[0.04em] uppercase no-underline transition-all duration-200 hover:-translate-y-px";

export function Button({ href, variant = "gold", external, className, children }: ButtonProps) {
  const look =
    variant === "gold"
      ? "border-transparent bg-gold text-gold-ink hover:border-current hover:bg-transparent hover:text-inherit active:border-current active:bg-transparent active:text-inherit"
      : "border-transparent bg-white text-gold-ink hover:border-current hover:bg-transparent hover:text-inherit active:border-current active:bg-transparent active:text-inherit";
  const cls = cx(buttonBase, look, className);
  if (external) {
    return (
      <Link href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function TextLink({
  href,
  external,
  className,
  children,
}: {
  href: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const cls = cx(
    "border-b-[1.5px] border-gold pb-px font-semibold no-underline transition-[border-width] hover:border-b-[3px]",
    className,
  );
  if (external) {
    return (
      <Link href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children} <span aria-hidden="true">↗</span>
      </Link>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Ticks({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cx("grid gap-[9px]", className)}>
      {items.map((item, i) => (
        <li
          key={i}
          className="relative pl-[22px] leading-[1.45] before:absolute before:top-[0.55em] before:left-0.5 before:size-2 before:rounded-full before:bg-(--dot) before:content-['']"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function WhatsAppIcon({ className = "size-[18px] flex-none" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.001 2C17.524 2 22.001 6.477 22.001 12C22.001 17.523 17.524 22 12.001 22C10.2337 22.003 8.49757 21.5353 6.97099 20.645L2.00499 22L3.35699 17.032C2.46595 15.5049 1.99789 13.768 2.00099 12C2.00099 6.477 6.47799 2 12.001 2ZM8.59299 7.3L8.39299 7.308C8.26368 7.31691 8.13734 7.35087 8.02099 7.408C7.91257 7.46951 7.81355 7.5463 7.72699 7.636C7.60699 7.749 7.53899 7.847 7.46599 7.942C7.09611 8.4229 6.89999 9.62 6.89999 9.62C6.90199 10.11 7.02999 10.587 7.22999 11.033C7.63899 11.935 8.31199 12.89 9.19999 13.775C9.41399 13.988 9.62399 14.202 9.84999 14.401C10.9534 15.3724 12.2683 16.073 13.69 16.447L14.258 16.534C14.443 16.544 14.628 16.53 14.814 16.521C15.1052 16.5056 15.3895 16.4268 15.647 16.29C15.7778 16.2223 15.9056 16.1489 16.03 16.07C16.03 16.07 16.0723 16.0413 16.155 15.98C16.29 15.88 16.373 15.809 16.485 15.692C16.569 15.6053 16.639 15.5047 16.695 15.39C16.773 15.227 16.851 14.916 16.883 14.657C16.907 14.459 16.9 14.351 16.897 14.284C16.893 14.177 16.804 14.066 16.707 14.019L16.125 13.758C16.125 13.758 15.255 13.379 14.723 13.137C14.6673 13.1128 14.6077 13.0989 14.547 13.096C14.4786 13.0888 14.4094 13.0965 14.3442 13.1184C14.279 13.1403 14.2192 13.176 14.169 13.223C14.164 13.221 14.097 13.278 13.374 14.154C13.3325 14.2098 13.2753 14.2519 13.2098 14.2751C13.1443 14.2982 13.0733 14.3013 13.006 14.284C12.9408 14.2666 12.877 14.2446 12.815 14.218C12.691 14.166 12.648 14.146 12.563 14.11C11.9889 13.8599 11.4574 13.5215 10.988 13.107C10.862 12.997 10.745 12.877 10.625 12.761C10.2316 12.3842 9.88874 11.958 9.60499 11.493L9.54599 11.398C9.50425 11.3338 9.47003 11.265 9.44399 11.193C9.40599 11.046 9.50499 10.928 9.50499 10.928C9.50499 10.928 9.74799 10.662 9.86099 10.518C9.97099 10.378 10.064 10.242 10.124 10.145C10.242 9.955 10.279 9.76 10.217 9.609C9.93699 8.925 9.64766 8.24467 9.34899 7.568C9.28999 7.434 9.11499 7.338 8.95599 7.319C8.90199 7.31233 8.84799 7.307 8.79399 7.303C8.65972 7.2953 8.52508 7.29664 8.39099 7.307L8.59299 7.3Z" />
    </svg>
  );
}

export function BookNowIcon({ className = "size-[17px] flex-none" }: { className?: string }) {
  return (
    <svg viewBox="0 0 17 17" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 14.1667C0 15.5833 1.08333 16.6667 2.5 16.6667H14.1667C15.5833 16.6667 16.6667 15.5833 16.6667 14.1667V7.5H0V14.1667ZM14.1667 1.66667H12.5V0.833333C12.5 0.333333 12.1667 0 11.6667 0C11.1667 0 10.8333 0.333333 10.8333 0.833333V1.66667H5.83333V0.833333C5.83333 0.333333 5.5 0 5 0C4.5 0 4.16667 0.333333 4.16667 0.833333V1.66667H2.5C1.08333 1.66667 0 2.75 0 4.16667V5.83333H16.6667V4.16667C16.6667 2.75 15.5833 1.66667 14.1667 1.66667Z" />
    </svg>
  );
}

export function SliderNavButton({
  direction,
  onClick,
  label,
  className,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  label: string;
  className?: string;
}) {
  const Icon = direction === "prev" ? LuArrowLeft : LuArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cx(
        "flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform duration-200 hover:scale-105 active:scale-95",
        className,
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
    </button>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
