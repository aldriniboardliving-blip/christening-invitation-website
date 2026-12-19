"use client";

import { motion } from "motion/react";
import { formatEventDateNumeric } from "@/lib/date";
import { silk } from "@/lib/motion";
import type { InvitationConfig } from "@/types/invitation";
import { Laurel } from "@/components/ui/Botanical";
import { WaxSeal } from "@/components/ui/WaxSeal";

interface EnvelopeProps {
  invitation: InvitationConfig;
  opening: boolean;
  reducedMotion: boolean;
}

export function Envelope({ invitation, opening, reducedMotion }: EnvelopeProps) {
  const { baby, event, envelope } = invitation;
  const dateLabel = formatEventDateNumeric(event.startsAt, event.timeZone);

  return (
    <div className="relative w-full [perspective:1600px]">
      {/* Soft grounded shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-4 -bottom-7 h-10 rounded-full bg-[#0a3a55]/20 blur-2xl"
      />

      <div className="relative aspect-[1.52/1] w-full">
        {/* Envelope back and glass-paper texture */}
        <div className="absolute inset-0 rounded-2xl border border-sage/40 bg-[linear-gradient(135deg,#ffffff_0%,#eaf7f9_46%,#d3eef3_100%)] shadow-lift shadow-inset">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_24%_16%,rgba(255,255,255,.85),transparent_54%)]"
          />
        </div>

        {/* Letter tucked inside — bright paper with an aqua tint */}
        <motion.div
          className="absolute left-[7%] top-[8%] z-10 h-[86%] w-[86%] rounded-md border border-gold/20 bg-[linear-gradient(180deg,#ffffff_0%,#e9f6f8_100%)] px-4 py-3 shadow-[0_8px_24px_-14px_rgba(7,45,67,0.35)]"
          initial={false}
          animate={
            opening
              ? {
                  y: reducedMotion ? "-28%" : "-62%",
                  rotate: reducedMotion ? 0 : -1.5,
                }
              : { y: "0%", rotate: 0 }
          }
          transition={{
            duration: reducedMotion ? 0.2 : 1,
            ease: silk,
            delay: reducedMotion ? 0 : 0.12,
          }}
        >
          <motion.div
            data-letter-text
            className="flex h-full flex-col items-center justify-center text-center"
            initial={false}
            animate={{ opacity: opening ? 1 : 0 }}
            transition={{
              duration: reducedMotion ? 0.15 : 0.5,
              delay: opening && !reducedMotion ? 0.42 : 0,
              ease: silk,
            }}
          >
            <Laurel className="h-5 w-9 text-gold/60" />
            <p className="mt-1.5 text-[0.44rem] uppercase tracking-[0.34em] text-muted">
              The Christening of
            </p>
            <p className="mt-1 font-display text-lg leading-tight text-ink sm:text-xl">
              {baby.displayNameLines.join(" ")}
            </p>
            <span className="my-1.5 h-px w-8 bg-gradient-to-r from-sage/60 to-gold/60" />
            <p className="text-[0.46rem] uppercase tracking-[0.3em] text-sage-deep">
              {dateLabel}
            </p>
          </motion.div>
        </motion.div>

        {/* Front pocket */}
        <svg
          aria-hidden="true"
          viewBox="0 0 500 330"
          preserveAspectRatio="none"
          className="absolute inset-0 z-20 h-full w-full overflow-hidden rounded-b-2xl"
        >
          <defs>
            <linearGradient id="envelope-front" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#ecf8fa" />
              <stop offset="100%" stopColor="#d6eff4" />
            </linearGradient>
            <linearGradient id="envelope-side" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity=".26" />
              <stop offset="100%" stopColor="#2f80ed" stopOpacity=".1" />
            </linearGradient>
          </defs>
          <path
            d="M0 104L250 205L500 104L500 318Q500 330 488 330H12Q0 330 0 318Z"
            fill="url(#envelope-front)"
          />
          <path
            d="M0 104L250 205L500 104"
            fill="none"
            stroke="#2F80ED"
            strokeOpacity=".38"
            strokeWidth="1"
          />
          <path
            d="M0 104L0 318Q0 330 12 330H250V205Z"
            fill="url(#envelope-side)"
          />
          <path
            d="M500 104L500 318Q500 330 488 330H250V205Z"
            fill="url(#envelope-side)"
          />
        </svg>

        <p className="absolute bottom-[8%] left-1/2 z-[21] -translate-x-1/2 font-display text-[0.76rem] italic tracking-[0.16em] text-gold-deep/75">
          with love
        </p>

        {/* Postage stamp — a little droplet of grace */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: opening ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.35, ease: silk }}
          className="absolute right-[6.5%] top-[7%] z-[22] rotate-2 border border-dashed border-sage/50 bg-paper/95 p-[3px] shadow-sm"
        >
          <div className="grid size-9 place-items-center border border-sage/25 bg-[linear-gradient(145deg,rgba(62,198,201,.16),rgba(47,128,237,.12))] text-gold-deep">
            <svg viewBox="0 0 24 24" fill="none" className="size-5">
              <path
                d="M12 3.8C12 3.8 6.4 10.2 6.4 14.1C6.4 17.4 8.9 20 12 20C15.1 20 17.6 17.4 17.6 14.1C17.6 10.2 12 3.8 12 3.8Z"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinejoin="round"
                fill="currentColor"
                fillOpacity=".14"
              />
              <path
                d="M9.2 14.6C9.4 16 10.4 17 11.8 17.2"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeOpacity=".7"
              />
            </svg>
          </div>
        </motion.div>

        {/* Opening flap */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[62%] origin-top"
          style={{
            transformStyle: "preserve-3d",
            zIndex: opening ? 5 : 30,
          }}
          initial={false}
          animate={
            opening
              ? reducedMotion
                ? { opacity: 0 }
                : { rotateX: -172, opacity: 1 }
              : { rotateX: 0, opacity: 1 }
          }
          transition={{ duration: reducedMotion ? 0.15 : 0.95, ease: silk }}
        >
          <svg
            viewBox="0 0 500 205"
            preserveAspectRatio="none"
            className="h-full w-full drop-shadow-[0_12px_14px_rgba(10,60,100,0.14)]"
          >
            <defs>
              <linearGradient id="envelope-flap" x1="0" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#e7f5f8" />
                <stop offset="100%" stopColor="#cfeaf0" />
              </linearGradient>
            </defs>
            <path d="M0 0H500L250 205Z" fill="url(#envelope-flap)" />
            <path
              d="M0 0L250 205L500 0"
              fill="none"
              stroke="#2F80ED"
              strokeOpacity=".36"
              strokeWidth="1"
            />
            <path
              d="M18 0L250 181L482 0"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity=".65"
              strokeWidth=".8"
            />
          </svg>
        </motion.div>

        {/* Wax seal */}
        <div className="absolute left-1/2 top-[58%] z-40 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={false}
            animate={
              opening
                ? { opacity: 0, scale: 0.65, rotate: -22, y: 18 }
                : { opacity: 1, scale: 1, rotate: 0, y: 0 }
            }
            transition={{
              duration: reducedMotion ? 0.15 : 0.45,
              ease: silk,
            }}
          >
            <WaxSeal
              monogram={envelope.sealMonogram}
              className="size-[4.6rem] sm:size-[5.2rem]"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
