"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Clock, MapPin, Navigation } from "lucide-react";
import type { InvitationConfig } from "@/types/invitation";
import { Container } from "@/components/ui/Container";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAmbience } from "@/components/ui/Ambience";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface LocationGuideProps {
  invitation: InvitationConfig;
}

interface VenueData {
  key: "church" | "reception";
  eyebrow: string;
  name: string;
  address: string;
  mapsUrl: string;
  image: string;
  time: string;
  description: string;
}

function formatAddress(addressLines: readonly string[] | undefined) {
  if (!addressLines || addressLines.length === 0)
    return "Address to Be Announced";
  return addressLines.join(" · ");
}

export function LocationGuide({ invitation }: LocationGuideProps) {
  const receptionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const { event } = invitation;

  const church: VenueData = {
    key: "church",
    eyebrow: "The Holy Ceremony",
    name: event.church?.name ?? "Church Name to Be Announced",
    address: formatAddress(event.church?.addressLines),
    mapsUrl: event.church?.mapsUrl ?? "",
    image: event.church?.image ?? "/images/church-placeholder.jpg",
    time: event.ceremony?.time ?? event.ceremonyTimeLabel,
    description:
      event.church?.description ??
      "With grateful hearts, we would be honored if you would join us.",
  };

  const reception: VenueData = {
    key: "reception",
    eyebrow: "The Celebration",
    name: event.reception?.name ?? "Reception Venue to Be Announced",
    address: formatAddress(event.reception?.addressLines),
    mapsUrl: event.reception?.mapsUrl ?? "",
    image: event.reception?.image ?? "/images/venue-placeholder.jpg",
    time: event.reception?.time ?? event.receptionTimeLabel,
    description:
      event.reception?.description ??
      "Your presence, guidance, and love would mean more to our family.",
  };

  const scrollToReception = () => {
    const target =
      receptionRef.current ?? document.getElementById("reception-section");
    if (!target) return;

    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="location-guide"
      aria-labelledby="location-guide-title"
      className="relative scroll-mt-8 overflow-hidden bg-[color:var(--color-ivory)] py-24 sm:py-28 lg:py-32"
    >
      <SectionAmbience variant="aqua" />

      <Container className="relative">
        <SectionHeading
          id="location-guide-title"
          monogram={invitation.baby.monogram}
          eyebrow="Location Guide"
          title="Plan Your Visit"
          description="Everything you need to find the ceremony and reception."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-10 sm:mt-16">
          <Reveal>
            <VenueCard venue={church} />
          </Reveal>

          {/* Animated transition between the church and reception */}
          <div className="flex flex-col items-center justify-center">
            <button
              type="button"
              onClick={scrollToReception}
              aria-label="Scroll to reception venue"
              className="group flex flex-col items-center gap-3 rounded-2xl px-6 py-3 transition-opacity duration-300 hover:opacity-95"
            >
              <span
                aria-hidden="true"
                className="h-6 w-px bg-gradient-to-b from-transparent via-sage/35 to-sage/70"
              />
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold-deep transition-colors duration-300 group-hover:text-sage-deep">
                Continue to the Celebration
              </span>
              <span className="relative flex size-11 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-sage/15 blur-md transition-colors duration-300 group-hover:bg-sage/25"
                />
                <motion.span
                  animate={reducedMotion ? { y: 0 } : { y: [0, 8, 0] }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 1.4,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                        }
                  }
                  className="relative flex size-11 items-center justify-center rounded-full border border-gold/30 bg-paper/90 text-gold-deep shadow-soft backdrop-blur-md transition-colors duration-300 group-hover:border-gold group-hover:bg-paper"
                >
                  <ArrowDown
                    className="size-4.5 transition-transform duration-300 group-hover:translate-y-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </motion.span>
              </span>
              <span
                aria-hidden="true"
                className="h-6 w-px bg-gradient-to-b from-sage/70 via-sage/35 to-transparent"
              />
            </button>
          </div>

          <Reveal>
            <article
              ref={receptionRef}
              id="reception-section"
              className="scroll-mt-12 sm:scroll-mt-16"
            >
              <VenueCard venue={reception} />
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function VenueCard({ venue }: { venue: VenueData }) {
  return (
    <article className="glass-card group overflow-hidden rounded-[2rem] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={venue.image}
          alt={venue.name}
          fill
          sizes="(max-width: 768px) 92vw, 48rem"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#072434]/75 via-[#072434]/10 to-transparent"
        />
        <p className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-[0.54rem] font-semibold uppercase tracking-[0.26em] text-white backdrop-blur-md">
          <MapPin aria-hidden="true" className="size-3" />
          {venue.eyebrow}
        </p>
      </div>

      <div className="p-6 sm:p-8">
        <h3 className="font-display text-[1.75rem] leading-[1.15] text-ink text-balance sm:text-[2rem]">
          {venue.name}
        </h3>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/30 bg-sage-soft/55 px-3.5 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-sage-deep">
            <Clock aria-hidden="true" className="size-3.5" />
            {venue.time}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-paper/70 px-3.5 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-muted">
            <MapPin aria-hidden="true" className="size-3.5 text-gold-deep" />
            {venue.address}
          </span>
        </div>

        {venue.description ? (
          <p className="mt-4 text-[0.9rem] leading-7 text-muted">
            {venue.description}
          </p>
        ) : null}

        {venue.mapsUrl ? (
          <div className="mt-6">
            <Link
              href={venue.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm group/dir"
            >
              <Navigation
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover/dir:-translate-y-0.5 group-hover/dir:translate-x-0.5"
                strokeWidth={1.8}
              />
              <span>Get Directions</span>
            </Link>
          </div>
        ) : (
          <p className="mt-5 text-[0.78rem] leading-relaxed text-muted">
            Directions will be shared soon.
          </p>
        )}

        <OrnamentDivider align="left" className="my-6" />
      </div>
    </article>
  );
}
