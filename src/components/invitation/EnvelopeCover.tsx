"use client";

import type { KeyboardEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { InvitationConfig } from "@/types/invitation";
import type { Recipient } from "@/types/recipient";
import { silk } from "@/lib/motion";
import { getGodparentRoleLabel } from "@/lib/recipients";
import { CornerFlourish, Sprig } from "@/components/ui/Botanical";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LeafMark } from "@/components/ui/Ornament";
import { Envelope } from "@/components/invitation/Envelope";

interface EnvelopeCoverProps {
  invitation: InvitationConfig;
  recipient?: Recipient | null;
  opening: boolean;
  reducedMotion: boolean;
  onOpen: () => void;
}

export function EnvelopeCover({
  invitation,
  recipient = null,
  opening,
  reducedMotion,
  onOpen,
}: EnvelopeCoverProps) {
  const { envelope, baby } = invitation;

  /** Only one action exists inside the gate, so keep Tab on it. */
  function trapFocus(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;

    const openButton = event.currentTarget.querySelector<HTMLButtonElement>(
      "[data-open-invitation]",
    );

    if (openButton) {
      event.preventDefault();
      openButton.focus();
    }
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
      aria-describedby="gate-note"
      onKeyDown={trapFocus}
      className="fixed inset-0 z-50 overflow-hidden bg-ivory"
      exit={{
        opacity: 0,
        scale: reducedMotion ? 1 : 1.03,
        filter: reducedMotion ? "blur(0px)" : "blur(8px)",
        transition: { duration: reducedMotion ? 0.15 : 0.65, ease: silk },
      }}
    >
      <CoverBackdrop opening={opening} reducedMotion={reducedMotion} />

      <div className="relative z-10 flex h-svh overflow-y-auto overscroll-contain">
        <motion.div
          className="my-auto w-full px-6 py-10 sm:py-14 sm:[@media(max-height:760px)]:py-8"
          animate={
            opening
              ? {
                  opacity: 0,
                  y: reducedMotion ? 0 : -16,
                  scale: reducedMotion ? 1 : 1.04,
                  transition: {
                    duration: reducedMotion ? 0.1 : 0.5,
                    delay: reducedMotion ? 0 : 0.64,
                    ease: silk,
                  },
                }
              : { opacity: 1, y: 0, scale: 1 }
          }
          initial={false}
        >
          <div className="mx-auto w-full max-w-md text-center">
            <div className="cover-rise cover-rise-1">
              <motion.div
                initial={false}
                animate={{ opacity: opening ? 0 : 1 }}
                transition={{
                  duration: reducedMotion ? 0.12 : 0.32,
                  ease: silk,
                }}
              >
                <Eyebrow align="center" className="text-gold-deep">
                  {envelope.eyebrow}
                </Eyebrow>

                <p
                  id="gate-title"
                  className="text-gradient mt-6 font-display text-[3rem] leading-[0.94] tracking-[-0.025em] text-balance sm:text-[3.5rem] sm:[@media(max-height:760px)]:text-[2.8rem]"
                >
                  {envelope.title}
                </p>

                <p className="mx-auto mt-5 max-w-[19rem] text-[0.58rem] uppercase leading-relaxed tracking-[0.28em] text-muted sm:text-[0.62rem]">
                  {envelope.subtitle}
                </p>

                <p className="mt-3 font-display text-[1.8rem] italic leading-tight text-sage-deep sm:text-[2rem]">
                  {baby.fullName}
                </p>

                {recipient ? (
                  <p className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-sage/35 bg-paper/75 px-4 py-1.5 text-[0.52rem] font-medium uppercase tracking-[0.26em] text-gold-deep shadow-soft backdrop-blur-md">
                    <Sparkles aria-hidden="true" className="size-3 text-sage" />
                    Prepared for {getGodparentRoleLabel(recipient.role)}{" "}
                    {recipient.name}
                  </p>
                ) : null}
              </motion.div>
            </div>

            <div className="cover-rise cover-rise-2 mx-auto mt-9 w-full max-w-[20.5rem] sm:mt-11 sm:max-w-[24rem] sm:[@media(max-height:760px)]:mt-7 sm:[@media(max-height:760px)]:max-w-[20rem]">
              <Envelope
                invitation={invitation}
                opening={opening}
                reducedMotion={reducedMotion}
              />
            </div>

            <div className="cover-rise cover-rise-3 mt-11 sm:mt-12 sm:[@media(max-height:760px)]:mt-7">
              <button
                type="button"
                onClick={onOpen}
                disabled={opening}
                autoFocus
                data-open-invitation
                aria-busy={opening}
                className="btn btn-primary btn-lg group disabled:cursor-wait disabled:opacity-90"
              >
                <span className="relative">
                  {opening ? "Opening\u2026" : envelope.openLabel}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </button>

              <p
                id="gate-note"
                className="mt-5 text-[0.55rem] uppercase tracking-[0.35em] text-muted"
              >
                {envelope.note}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function CoverBackdrop({
  opening,
  reducedMotion,
}: {
  opening: boolean;
  reducedMotion: boolean;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 wash-sage" />
      <div className="absolute inset-0 wash-gold opacity-70" />

      {/* Luminous orbs */}
      <div className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full bg-sage/15 blur-3xl" />
      <div className="absolute -left-24 bottom-[-6rem] size-[22rem] animate-float-slow rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ivory-deep/80 to-transparent" />

      {/* Fine double frame */}
      <div className="absolute inset-2 rounded-[2rem] border border-white/70 sm:inset-4 sm:rounded-[2.6rem]" />
      <div className="absolute inset-3 rounded-[1.8rem] border border-gold/15 sm:inset-6 sm:rounded-[2.2rem]" />

      {/* Concentric arches behind the envelope */}
      <div className="absolute left-1/2 top-1/2 h-[34rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-t-[15rem] rounded-b-[3rem] border border-sage/20 sm:h-[40rem] sm:w-[31rem]" />
      <div className="absolute left-1/2 top-1/2 h-[32rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-t-[14rem] rounded-b-[2.6rem] border border-gold/15 sm:h-[38rem] sm:w-[29rem]" />

      <CornerFlourish className="absolute left-3 top-3 size-24 text-sage/45 sm:left-5 sm:top-5 sm:size-32" />
      <CornerFlourish className="absolute right-3 top-3 size-24 rotate-90 text-sage/40 sm:right-5 sm:top-5 sm:size-32" />
      <CornerFlourish className="absolute bottom-3 right-3 size-24 rotate-180 text-gold/35 sm:bottom-5 sm:right-5 sm:size-32" />
      <CornerFlourish className="absolute bottom-3 left-3 size-24 -rotate-90 text-gold/30 sm:bottom-5 sm:left-5 sm:size-32" />

      <Sprig className="absolute -left-8 bottom-8 h-56 w-36 rotate-[18deg] text-sage/40 sm:-left-5 sm:bottom-10 sm:h-72 sm:w-44" />
      <Sprig
        mirrored
        className="absolute -right-10 top-16 h-60 w-40 -rotate-12 text-gold/30 sm:-right-6 sm:top-24 sm:h-80 sm:w-48"
      />

      <LeafMark className="absolute left-[14%] top-[18%] size-4 animate-drift text-gold/50 [animation-delay:1.5s]" />
      <LeafMark className="absolute right-[18%] top-[62%] size-3.5 animate-drift-slow text-sage/55 [animation-delay:3s]" />
      <LeafMark className="absolute bottom-[16%] left-[22%] size-3.5 animate-float text-gold/35 [animation-delay:2.2s]" />
      <span className="absolute right-[22%] top-[28%] size-1 rounded-full bg-gold/45" />
      <span className="absolute bottom-[28%] left-[16%] size-1 rounded-full bg-sage/55" />

      {/* Light bloom that swells as the envelope opens */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.95)_0%,rgba(217,243,245,0.7)_30%,rgba(62,198,201,0.22)_52%,transparent_72%)]"
        initial={false}
        animate={{
          opacity: opening ? 1 : 0,
          scale: opening && !reducedMotion ? 1.12 : 1,
        }}
        transition={{
          duration: reducedMotion ? 0.1 : 0.7,
          delay: opening && !reducedMotion ? 0.3 : 0,
          ease: silk,
        }}
      />
    </div>
  );
}
