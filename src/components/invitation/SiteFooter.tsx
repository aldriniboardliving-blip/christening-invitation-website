import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { formatEventDate } from "@/lib/date";
import type { InvitationConfig } from "@/types/invitation";
import type { Recipient } from "@/types/recipient";
import { Container } from "@/components/ui/Container";
import { Monogram } from "@/components/ui/Monogram";

interface SiteFooterProps {
  invitation: InvitationConfig;
  recipient?: Recipient | null;
  onViewGallery?: () => void;
}

export function SiteFooter({
  invitation,
  recipient = null,
  onViewGallery,
}: SiteFooterProps) {
  const galleryHref = recipient ? `/gallery?for=${recipient.slug}` : "/gallery";
  const galleryLabel = `${invitation.envelope.openLabel} · Gallery`;

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#071f2e_0%,#0a2f45_48%,#0d3c60_100%)] py-14 text-white sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-12rem] size-[30rem] -translate-x-1/2 rounded-full bg-sage/20 blur-3xl" />
        <div className="absolute right-[-8rem] bottom-[-10rem] size-[24rem] animate-float-slow rounded-full bg-gold/25 blur-3xl" />
        <div className="absolute left-[-8rem] top-1/3 size-[20rem] rounded-full bg-sage/10 blur-3xl" />

        <div className="absolute left-1/2 top-0 h-[26rem] w-[40rem] -translate-x-1/2 -translate-y-1/3 rounded-[50%] border border-white/10" />
        <div className="absolute left-1/2 top-0 h-[22rem] w-[34rem] -translate-x-1/2 -translate-y-1/3 rounded-[50%] border border-sage/20" />
        <div className="absolute left-1/2 top-0 h-[18rem] w-[28rem] -translate-x-1/2 -translate-y-1/3 rounded-[50%] border border-gold/15" />

        <svg
          className="absolute inset-x-0 bottom-0 h-24 w-full text-sage/25"
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 70C240 20 480 110 720 70C960 30 1200 100 1440 50"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M0 100C260 55 500 130 740 95C980 60 1220 120 1440 80"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity=".6"
          />
        </svg>
        <Sparkles className="absolute left-[12%] top-[24%] size-4 text-gold/35" />
        <span className="absolute right-[18%] top-[30%] size-1.5 rounded-full bg-sage/50" />
      </div>

      <Container className="relative flex flex-col items-center text-center">
        <Monogram
          letters={invitation.baby.monogram}
          variant="glass"
          className="size-14 text-xl"
        />

        <p className="mt-6 font-display text-[1.75rem] leading-none text-white">
          {invitation.baby.fullName}
        </p>
        <p className="mt-3 text-[0.56rem] font-medium uppercase tracking-[0.3em] text-white/60">
          {formatEventDate(invitation.event.startsAt, invitation.event.timeZone)}
        </p>

        <span
          aria-hidden="true"
          className="my-7 h-px w-24 bg-gradient-to-r from-transparent via-sage/70 to-transparent"
        />

        {invitation.music.enabled ? (
          <p className="max-w-sm text-[0.68rem] leading-relaxed text-white/55">
            Music:{" "}
            <a
              href={invitation.music.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-sage/50 underline-offset-2 transition-colors hover:text-white"
            >
              {invitation.music.title}
            </a>{" "}
            by {invitation.music.artist} ·{" "}
            <a
              href={invitation.music.license.url}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-sage/50 underline-offset-2 transition-colors hover:text-white"
            >
              {invitation.music.license.label}
            </a>
          </p>
        ) : null}

        <p className="mt-6 max-w-md font-display text-[1.4rem] italic leading-relaxed text-sage-soft">
          {invitation.content.closingMessage}
        </p>

        <div className="mt-8">
          {onViewGallery ? (
            <button
              type="button"
              onClick={onViewGallery}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-[0.56rem] font-medium uppercase tracking-[0.24em] text-white shadow-soft backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-sage/60 hover:bg-white/15 hover:shadow-lift cursor-pointer"
            >
              <span>{galleryLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </button>
          ) : (
            <Link
              href={galleryHref}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-[0.56rem] font-medium uppercase tracking-[0.24em] text-white shadow-soft backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-sage/60 hover:bg-white/15 hover:shadow-lift"
            >
              <span>{galleryLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>
          )}
        </div>
      </Container>
    </footer>
  );
}
