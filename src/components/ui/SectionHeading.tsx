"use client";

import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Monogram } from "@/components/ui/Monogram";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  monogram?: string;
  description?: ReactNode;
  align?: "center" | "left";
  className?: string;
}

/** Consistent, animated heading block used across invitation sections. */
export function SectionHeading({
  eyebrow,
  title,
  id,
  monogram,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal
      className={cn(centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}
    >
      {monogram ? (
        <Monogram
          letters={monogram}
          className={cn("size-14 text-xl", centered && "mx-auto")}
        />
      ) : null}

      <Eyebrow align={align} className={monogram ? "mt-6" : undefined}>
        {eyebrow}
      </Eyebrow>

      <h2
        id={id}
        className="mt-5 font-display text-[clamp(2.35rem,5.5vw,3.35rem)] leading-[1.03] tracking-[-0.02em] text-ink text-balance"
      >
        {title}
      </h2>

      <OrnamentDivider align={align} className="my-7" />

      {description ? (
        <p
          className={cn(
            "text-[0.92rem] leading-7 text-muted",
            centered && "mx-auto max-w-xl",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
