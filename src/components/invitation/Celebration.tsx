"use client";

import Image from "next/image";
import { CalendarPlus, Clock, MapPin, Navigation } from "lucide-react";
import type { InvitationConfig } from "@/types/invitation";
import { Container } from "@/components/ui/Container";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAmbience } from "@/components/ui/Ambience";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CelebrationProps {
  invitation: InvitationConfig;
}

interface VenueDetail {
  key: "ceremony" | "reception";
  eyebrow: string;
  name: string;
  image: string;
  time: string;
  address: string;
  description: string;
  mapsUrl: string;
}

function formatAddress(addressLines: readonly string[] | undefined) {
  if (!addressLines || addressLines.length === 0) return "Address to Be Announced";
  return addressLines.join(" · ");
}

function toICalStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

export function Celebration({ invitation }: CelebrationProps) {
  const { event } = invitation;

  const ceremonyTime = event.ceremony?.time ?? event.ceremonyTimeLabel;
  const receptionTime = event.reception?.time ?? event.receptionTimeLabel;

  const venues: VenueDetail[] = [
    {
      key: "ceremony",
      eyebrow: "The Holy Ceremony",
      name: event.church?.name ?? "Church Name to Be Announced",
      image: event.church?.image ?? "/images/church-placeholder.jpg",
      time: ceremonyTime,
      address: formatAddress(event.church?.addressLines),
      description:
        event.church?.description ??
        "With grateful hearts, we would be honored if you would join us.",
      mapsUrl: event.church?.mapsUrl ?? "",
    },
    {
      key: "reception",
      eyebrow: "The Celebration",
      name: event.reception?.name ?? "Reception Venue to Be Announced",
      image: event.reception?.image ?? "/images/venue-placeholder.jpg",
      time: receptionTime,
      address: formatAddress(event.reception?.addressLines),
      description:
        event.reception?.description ??
        "Your presence, guidance, and love would mean more to our family.",
      mapsUrl: event.reception?.mapsUrl ?? "",
    },
  ];

  function handleAddToCalendar() {
    const location = `${event.church?.name ?? ""}${
      event.church?.mapsUrl ? ` - ${event.church.mapsUrl}` : ""
    }`;
    const startDate = new Date(event.startsAt);
    const endDate = event.endsAt
      ? new Date(event.endsAt)
      : new Date(startDate.getTime() + 3 * 60 * 60 * 1000);
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Adreil Christening//EN",
      "CALSCALE:PUBLIC",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:adreil-christening-${Date.now()}`,
      `DTSTAMP:${toICalStamp(new Date())}`,
      `DTSTART:${toICalStamp(startDate)}`,
      `DTEND:${toICalStamp(endDate)}`,
      `SUMMARY:${event.calendarTitle}`,
      `DESCRIPTION:${event.calendarDescription}`,
      `LOCATION:${location}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "christening.ics";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section
      id="celebration"
      aria-labelledby="celebration-title"
      className="relative scroll-mt-8 overflow-hidden border-y border-white/60 bg-[linear-gradient(180deg,#ffffff_0%,var(--color-ivory)_42%,var(--color-ivory-deep)_100%)] py-24 sm:py-28 lg:py-32"
    >
      <SectionAmbience variant="aqua" />

      <Container className="relative">
        <SectionHeading
          id="celebration-title"
          monogram={invitation.baby.monogram}
          eyebrow="Save the Date"
          title="The Celebration"
          description="Two cherished gatherings, one blessed day. We would be delighted to have you join us for the Holy Ceremony and the reception that follows."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 lg:gap-8">
          {venues.map((venue, index) => (
            <Reveal key={venue.key} delay={0.08 * index} className="h-full">
              <article className="glass-card group flex h-full flex-col overflow-hidden rounded-[2rem] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={venue.image}
                    alt={venue.name}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 34rem"
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#072434]/75 via-[#072434]/15 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 ring-1 ring-inset ring-white/25"
                  />
                  <p className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-[0.54rem] font-semibold uppercase tracking-[0.26em] text-white shadow-soft backdrop-blur-md">
                    <CalendarPlus aria-hidden="true" className="size-3" />
                    {venue.eyebrow}
                  </p>
                  <h3 className="absolute inset-x-5 bottom-4 font-display text-[1.7rem] leading-[1.08] text-white text-balance sm:text-[1.9rem]">
                    {venue.name}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/30 bg-sage-soft/55 px-3.5 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-sage-deep">
                      <Clock aria-hidden="true" className="size-3.5" />
                      {venue.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-paper/70 px-3.5 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-gold-deep">
                      <MapPin aria-hidden="true" className="size-3.5" />
                      {venue.key === "ceremony" ? "Ceremony" : "Reception"}
                    </span>
                  </div>

                  <p className="mt-4 text-[0.88rem] leading-7 text-muted">
                    {venue.address}
                  </p>

                  <p className="mt-3 text-[0.88rem] leading-7 text-muted">
                    {venue.description}
                  </p>

                  <OrnamentDivider align="left" className="my-6" />

                  <div className="mt-auto">
                    {venue.mapsUrl ? (
                      <a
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
                        Get Directions
                      </a>
                    ) : (
                      <p className="text-[0.78rem] leading-relaxed text-muted">
                        Directions will be shared soon.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-12 flex flex-col items-center gap-4 text-center sm:mt-14">
          <button
            type="button"
            onClick={handleAddToCalendar}
            className="btn btn-primary btn-lg group"
          >
            <CalendarPlus
              aria-hidden="true"
              className="relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.8}
            />
            <span className="relative">Add to Calendar</span>
          </button>
          <p className="text-[0.72rem] uppercase tracking-[0.28em] text-muted">
            Save the moment · 3 January 2027
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
