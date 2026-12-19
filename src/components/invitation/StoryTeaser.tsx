"use client";

import type { InvitationConfig } from "@/types/invitation";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Monogram } from "@/components/ui/Monogram";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { SectionAmbience } from "@/components/ui/Ambience";
import { Reveal } from "@/components/ui/Reveal";

interface StoryTeaserProps {
  invitation: InvitationConfig;
}

export function StoryTeaser({ invitation }: StoryTeaserProps) {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="relative scroll-mt-8 overflow-hidden border-y border-white/60 bg-[linear-gradient(180deg,var(--color-ivory-deep)_0%,var(--color-ivory)_58%,#ffffff_100%)] py-24 sm:py-28 lg:py-32"
    >
      <SectionAmbience variant="blue" waves={false} />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Monogram
              letters={invitation.baby.monogram}
              className="mx-auto size-14 text-xl"
            />
            <Eyebrow className="mt-7">A blessing for our son</Eyebrow>
            <h2
              id="story-title"
              className="mt-5 font-display text-[clamp(2.4rem,6vw,3.4rem)] leading-[1.02] tracking-[-0.02em] text-ink text-balance"
            >
              With joyful hearts
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <OrnamentDivider className="my-8" />
            <p className="mx-auto max-w-2xl font-display text-[1.45rem] italic leading-relaxed text-ink/85 sm:text-[1.7rem]">
              &ldquo;{invitation.invitationMessage}&rdquo;
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <figure className="glass-card relative mx-auto mt-10 max-w-xl overflow-hidden rounded-[2rem] px-7 py-8 sm:px-10">
              <span
                aria-hidden="true"
                className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -top-5 select-none font-display text-[6rem] leading-none text-sage/20"
              >
                &ldquo;
              </span>
              <blockquote className="relative font-display text-lg leading-relaxed text-sage-deep sm:text-xl">
                &ldquo;{invitation.verse.text}&rdquo;
              </blockquote>
              <figcaption className="relative mt-4 text-[0.58rem] font-semibold uppercase tracking-[0.3em] text-gold-deep">
                {invitation.verse.reference}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
