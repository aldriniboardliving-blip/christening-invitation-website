"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { CalendarDays, ChevronDown, MapPin, Sparkles } from "lucide-react";
import {
  formatEventDate,
  formatEventDay,
  formatEventMonth,
  formatEventYear,
} from "@/lib/date";
import { silk } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { getGodparentRoleLabel } from "@/lib/recipients";
import type { InvitationConfig } from "@/types/invitation";
import type { Recipient } from "@/types/recipient";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Monogram } from "@/components/ui/Monogram";
import { LeafMark, OrnamentDivider } from "@/components/ui/Ornament";
import { Sprig } from "@/components/ui/Botanical";

interface HeroProps {
  invitation: InvitationConfig;
  opened: boolean;
  recipient?: Recipient | null;
}

export function Hero({ invitation, opened, recipient = null }: HeroProps) {
  const { baby, parents, hero, content, event, photos } = invitation;

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.08,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 22,
      filter: "blur(6px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.9, ease: silk },
    },
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      <HeroBackdrop />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 xl:gap-20">
          <motion.div
            variants={container}
            initial="hidden"
            animate={opened ? "visible" : "hidden"}
            className="order-2 text-center lg:order-1 lg:text-left"
          >
            {recipient ? (
              <motion.p
                variants={item}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-sage/35 bg-paper/75 px-4 py-2 text-[0.52rem] font-medium uppercase tracking-[0.26em] text-gold-deep shadow-soft backdrop-blur-md"
              >
                <Sparkles aria-hidden="true" className="size-3.5 text-sage" />
                Prepared for {getGodparentRoleLabel(recipient.role)}{" "}
                {recipient.name}
              </motion.p>
            ) : null}

            <motion.div variants={item}>
              <Eyebrow align="center" className="lg:justify-start">
                {content.eyebrow}
              </Eyebrow>
            </motion.div>

            <motion.h1
              id="hero-title"
              tabIndex={-1}
              variants={item}
              className="mt-6 font-display text-[clamp(3.1rem,13.5vw,6.4rem)] leading-[0.88] tracking-[-0.025em] text-balance outline-none sm:mt-7"
            >
              {baby.displayNameLines.map((line, index) => (
                <span
                  key={line}
                  className={cn(
                    "block",
                    index === baby.displayNameLines.length - 1 &&
                      "text-gradient italic",
                  )}
                >
                  {line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              variants={item}
              className="mx-auto mt-6 max-w-sm font-display text-[1.4rem] italic leading-snug text-sage-deep sm:text-[1.65rem] lg:mx-0"
            >
              {hero.blessing}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-7 flex justify-center lg:justify-start"
            >
              <OrnamentDivider align="center" className="lg:justify-start" />
            </motion.div>

            <motion.p
              variants={item}
              className="mx-auto mt-6 max-w-md text-[0.92rem] leading-7 text-muted lg:mx-0"
            >
              {content.subtitle}
            </motion.p>

            <motion.div variants={item} className="mt-7">
              <p className="text-[0.56rem] font-medium uppercase tracking-[0.3em] text-muted">
                {hero.parentsLabel}
              </p>
              <p className="mt-2 font-display text-2xl text-ink sm:text-[1.7rem]">
                {parents.mother}
                <span className="text-gradient mx-2.5 font-display text-lg italic">
                  &amp;
                </span>
                {parents.father}
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-paper/70 px-4 py-2 text-[0.56rem] font-medium uppercase tracking-[0.22em] text-sage-deep shadow-soft backdrop-blur-md">
                <CalendarDays aria-hidden="true" className="size-3.5 text-gold-deep" />
                {formatEventDate(event.startsAt, event.timeZone)}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-paper/70 px-4 py-2 text-[0.56rem] font-medium uppercase tracking-[0.22em] text-muted shadow-soft backdrop-blur-md">
                <MapPin aria-hidden="true" className="size-3.5 text-sage" />
                {event.church.name}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="group relative order-1 mx-auto w-full max-w-[21rem] sm:max-w-[24rem] lg:order-2 lg:max-w-[26rem]"
            initial={false}
            animate={
              opened
                ? { opacity: 1, y: 0, scale: 1 }
                : {
                    opacity: 0,
                    y: 26,
                    scale: 0.98,
                  }
            }
            transition={{
              duration: 1.05,
              delay: 0.18,
              ease: silk,
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rotate-[2.5deg] rounded-t-[15rem] rounded-b-[2.5rem] border border-gold/30 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[1deg] sm:-inset-5"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-2 -rotate-1 rounded-t-[15rem] rounded-b-[2rem] border border-sage/40 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0"
            />
            <div
              aria-hidden="true"
              className="absolute inset-6 animate-glow rounded-t-[14rem] rounded-b-[2rem] bg-sage/20 blur-2xl"
            />

            <figure className="relative overflow-hidden rounded-t-[15rem] rounded-b-[1.85rem] border border-white/70 bg-ivory-deep shadow-lift">
              <Image
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
                preload
                sizes="(max-width: 640px) 84vw, (max-width: 1024px) 60vw, 26rem"
                className="aspect-[4/5] h-full w-full object-cover object-[50%_38%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#072434]/75 via-[#072434]/10 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-t-[15rem] rounded-b-[1.85rem] ring-1 ring-inset ring-white/30"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-display text-2xl leading-none text-white">
                    {baby.firstName}
                  </p>
                  <p className="mt-1.5 text-[0.5rem] uppercase tracking-[0.3em] text-white/80">
                    {hero.portraitCaption}
                  </p>
                </div>
                <Monogram
                  letters={baby.monogram}
                  variant="glass"
                  className="size-10 text-xs"
                />
              </figcaption>
            </figure>

            {/* Vertical date mark */}
            <div className="absolute -right-3 top-10 z-10 flex flex-col items-center rounded-full border border-gold/25 bg-paper/90 px-2.5 py-4 shadow-lift backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 sm:-right-5 sm:px-3">
              <span className="text-[0.42rem] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {formatEventMonth(event.startsAt, event.timeZone)}
              </span>
              <span className="mt-1 font-display text-[1.6rem] leading-none text-ink">
                {formatEventDay(event.startsAt, event.timeZone)}
              </span>
              <span className="mt-1.5 text-[0.4rem] uppercase tracking-[0.18em] text-muted">
                {formatEventYear(event.startsAt, event.timeZone)}
              </span>
            </div>

            <Sprig className="absolute -bottom-14 -left-12 h-44 w-28 -rotate-12 text-sage/55 sm:-left-16 sm:h-56 sm:w-36" />
            <Sprig
              mirrored
              className="absolute -right-12 bottom-20 h-32 w-20 rotate-12 text-gold/35 sm:-right-16 sm:h-40 sm:w-24"
            />

            <LeafMark className="absolute -left-5 top-24 size-4 animate-drift text-gold/60 sm:-left-7" />
            <LeafMark className="absolute -right-7 top-1/3 size-3 animate-drift-slow text-sage/60 [animation-delay:2.4s]" />
          </motion.div>
        </div>

        <motion.a
          href="#story"
          aria-label="Continue to the invitation message"
          className="group mx-auto mt-16 flex w-fit flex-col items-center gap-3 text-muted transition-colors hover:text-sage-deep sm:mt-20 lg:mt-24"
          animate={{ opacity: opened ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <span className="text-[0.5rem] font-medium uppercase tracking-[0.35em]">
            A note from our hearts
          </span>
          <span className="relative grid size-10 place-items-center rounded-full border border-gold/30 bg-paper/60 shadow-soft backdrop-blur-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-sage/60 group-hover:bg-paper/90 group-hover:text-gold-deep">
            <motion.span
              animate={{ y: [-2, 2, -2], opacity: [0.55, 1, 0.55] }}
              transition={{
                duration: 2.6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <ChevronDown
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={1.5}
              />
            </motion.span>
          </span>
        </motion.a>
      </Container>
    </section>
  );
}

function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_62%_at_50%_0%,rgba(62,198,201,0.2),transparent_70%)]" />
      <div className="absolute left-1/2 top-[-6rem] h-[34rem] w-[46rem] -translate-x-1/2 animate-glow rounded-full bg-sage/12 blur-3xl" />
      <div className="absolute right-[-9rem] top-1/3 size-[24rem] animate-float-slow rounded-full bg-gold/12 blur-3xl" />
      <div className="absolute bottom-[-8rem] left-[-6rem] size-[22rem] rounded-full bg-gold-soft/60 blur-3xl" />

      <div className="absolute left-1/2 top-10 hidden h-[42rem] w-[34rem] -translate-x-1/2 rounded-t-[17rem] border border-sage/20 lg:block" />
      <div className="absolute left-1/2 top-16 hidden h-[40rem] w-[31.5rem] -translate-x-1/2 rounded-t-[16rem] border border-gold/15 lg:block" />

      <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />

      <LeafMark className="absolute left-[12%] top-[22%] size-4 animate-drift text-gold/40" />
      <LeafMark className="absolute right-[10%] top-[62%] size-3.5 animate-drift-slow text-sage/45 [animation-delay:2s]" />
      <span className="absolute right-[26%] top-[14%] size-1 rounded-full bg-gold/45" />
      <span className="absolute bottom-[20%] left-[14%] size-1.5 rounded-full bg-sage/40" />
    </div>
  );
}
