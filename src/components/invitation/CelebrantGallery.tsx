"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Play,
  Pause,
  ArrowRight,
  Sparkles,
  Heart,
  Calendar,
  MapPin,
} from "lucide-react";
import type { InvitationConfig } from "@/types/invitation";
import type { Recipient } from "@/types/recipient";
import { getGodparentRoleLabel } from "@/lib/recipients";
import { formatEventDate } from "@/lib/date";
import { silk } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Monogram } from "@/components/ui/Monogram";
import { OrnamentDivider, LeafMark } from "@/components/ui/Ornament";
import { SectionAmbience } from "@/components/ui/Ambience";

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  image: string;
  width: number;
  height: number;
  quote?: string;
}

export const defaultCelebrantGallery: GalleryItem[] = [
  {
    id: "photo-1",
    title: "A Little Blessing",
    subtitle: "Welcome to the world, Adreil Eiden",
    description:
      "From the very first moment, you filled our hearts with a love we never knew existed. You are our answered prayer, our little blessing, and the beginning of a lifetime of grace.",
    tag: "Milestone",
    image: "/images/denden-1.jpg",
    width: 1200,
    height: 1500,
    quote: "“Every good and perfect gift is from above.” — James 1:17",
  },
  {
    id: "photo-2",
    title: "Gentle Slumber",
    subtitle: "Peaceful moments & quiet grace",
    description:
      "Wrapped in warmth and quiet wonder. In your peaceful rest lies a beauty so gentle and a reminder of God's tender care watching over your every breath.",
    tag: "Quiet Moments",
    image: "/images/denden-2.png",
    width: 1200,
    height: 1500,
    quote: "“He gives his beloved sleep.” — Psalm 127:2",
  },
  {
    id: "photo-3",
    title: "Purest Smile",
    subtitle: "A light that brightens every day",
    description:
      "A single sweet smile that instantly brightens our entire world. Your innocence and laughter bring joy to every member of our family.",
    tag: "Sweet Joy",
    image: "/images/denden-5.jpeg",
    width: 1200,
    height: 1500,
    quote: "“A baby’s smile is a bit of starlight brought down from heaven.”",
  },
  {
    id: "photo-4",
    title: "Tiny Miracles",
    subtitle: "Growing each day in love",
    description:
      "Every tiny stretch, curious glance, and soft sigh is a miracle we hold close to our hearts. Watching you grow is our greatest privilege and joy.",
    tag: "Growing Grace",
    image: "/images/denden-4.jpg",
    width: 1200,
    height: 1500,
    quote:
      "“For this child I prayed, and the Lord has granted my petition.” — 1 Samuel 1:27",
  },
  {
    id: "photo-5",
    title: "Held in Endless Love",
    subtitle: "Surrounded by family and godparents",
    description:
      "Guided by parents who adore you, and blessed by godparents and family who promise to walk beside you in faith and love all the days of your life.",
    tag: "Family & Faith",
    image: "/images/denden-3.png",
    width: 1200,
    height: 1500,
    quote: "“Love never fails, and faith lights every path you will walk.”",
  },
  {
    id: "photo-6",
    title: "Ready for Holy Baptism",
    subtitle: "Welcomed into the Christian faith",
    description:
      "With joyful hearts, we eagerly await the sacred day when you will receive the sacrament of Holy Baptism and be welcomed into the loving arms of Christ's church.",
    tag: "The Christening",
    image: "/images/denden-6.png",
    width: 1200,
    height: 1500,
    quote:
      "“Let the little children come to me, for the kingdom of heaven belongs to such as these.” — Matthew 19:14",
  },
  {
    id: "photo-7",
    title: "First Light",
    subtitle: "Early morning blessings",
    description:
      "The first golden hours of Adreil's life, where quiet sunrise moments became lifelong memories of gentle wonder.",
    tag: "Milestone",
    image: "/images/denden-7.jpg",
    width: 1200,
    height: 1500,
    quote: "“She will bring forth a Son, and you shall call His name Jesus.” — Matthew 1:21",
  },
  {
    id: "photo-8",
    title: "Family Circle",
    subtitle: "Surrounded by love",
    description:
      "A tender gathering of family and godparents, holding Adreil as they pledge to walk beside him in faith and love.",
    tag: "Family & Faith",
    image: "/images/denden-8.jpg",
    width: 1200,
    height: 1500,
  },
];

interface CelebrantGalleryProps {
  invitation: InvitationConfig;
  recipient?: Recipient | null;
  invitationUrl?: string;
  onSeeInvitation?: () => void;
  items?: GalleryItem[];
}

export function CelebrantGallery({
  invitation,
  recipient = null,
  invitationUrl,
  onSeeInvitation,
  items = defaultCelebrantGallery,
}: CelebrantGalleryProps) {
  const targetInvitationUrl =
    invitationUrl ||
    (recipient ? `/invitation/${recipient.slug}/` : "/invitation/");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeItem = items[currentIndex];

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const goToIndex = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Autoplay functionality
  useEffect(() => {
    if (!isPlaying || isLightboxOpen) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      goToNext();
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, isLightboxOpen, goToNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        goToNext();
      } else if (e.key === "ArrowLeft") {
        goToPrev();
      } else if (e.key === "Escape" && isLightboxOpen) {
        setIsLightboxOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev, isLightboxOpen]);

  // Keep the page behind the lightbox still while it is open
  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: reducedMotion ? 0 : dir > 0 ? 80 : -80,
      opacity: 0,
      scale: reducedMotion ? 1 : 0.96,
      filter: reducedMotion ? "blur(0px)" : "blur(8px)",
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: reducedMotion ? 0.2 : 0.65,
        ease: silk,
      },
    },
    exit: (dir: number) => ({
      x: reducedMotion ? 0 : dir > 0 ? -80 : 80,
      opacity: 0,
      scale: reducedMotion ? 1 : 0.96,
      filter: reducedMotion ? "blur(0px)" : "blur(8px)",
      transition: {
        duration: reducedMotion ? 0.2 : 0.45,
        ease: silk,
      },
    }),
  };

  return (
    <section
      id="celebrant-gallery"
      aria-labelledby="gallery-title"
      className="relative min-h-screen overflow-hidden bg-[color:var(--color-ivory)] py-14 sm:py-20 lg:py-24"
    >
      <SectionAmbience variant="duo" />

      <Container className="relative z-10">
        {/* Gallery Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: silk }}
          className="mx-auto max-w-3xl text-center"
        >
          <Monogram
            letters={invitation.baby.monogram}
            className="mx-auto size-14 text-xl"
          />

          <Eyebrow className="mt-6">Memories of Grace · Little Blessing</Eyebrow>

          <h1
            id="gallery-title"
            tabIndex={-1}
            className="mt-4 font-display text-[clamp(2.75rem,7vw,4.2rem)] leading-[1.02] tracking-[-0.02em] text-ink text-balance outline-none"
          >
            {invitation.baby.firstName}&apos;s{" "}
            <span className="text-gradient italic">Gallery</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[0.9rem] leading-7 text-muted sm:text-[0.98rem]">
            A cherished glimpse into the smiles, quiet blessings, and tender
            milestones of our beloved son as we prepare to welcome him into the
            Christian faith.
          </p>

          <OrnamentDivider className="my-6" />

          {recipient ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-sage/35 bg-paper/80 px-4 py-2 text-[0.54rem] font-medium uppercase tracking-[0.24em] text-gold-deep shadow-soft backdrop-blur-md">
              <LeafMark className="size-3.5 text-sage" />
              Prepared for {getGodparentRoleLabel(recipient.role)}{" "}
              {recipient.name}
            </div>
          ) : null}

          {/* Quick link button to invitation */}
          <div className="mt-6 flex justify-center">
            <Link
              href={targetInvitationUrl}
              onClick={(e) => {
                if (onSeeInvitation) {
                  e.preventDefault();
                  onSeeInvitation();
                }
              }}
              className="btn btn-secondary btn-sm group"
            >
              <span className="relative">
                {recipient
                  ? "Skip to see Your Invitation"
                  : "Skip to see the Invitation"}
              </span>
              <ArrowRight
                aria-hidden="true"
                className="relative size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        </motion.div>

        {/* Featured Interactive Showcase */}
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Main Visual Display */}
          <div className="relative mx-auto w-full max-w-[24rem] sm:max-w-[28rem] lg:max-w-none">
            {/* Arched Decorative Frames */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rotate-[1.5deg] rounded-t-[16rem] rounded-b-[2.5rem] border border-gold/30 sm:-inset-5"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-2 -rotate-[1deg] rounded-t-[15.5rem] rounded-b-[2.2rem] border border-sage/40"
            />
            <div
              aria-hidden="true"
              className="absolute inset-4 animate-glow rounded-t-[15rem] rounded-b-[2rem] bg-sage/20 blur-2xl"
            />

            {/* Photo Container */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[15rem] rounded-b-[2rem] border border-white/80 bg-ivory-deep shadow-lift">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={activeItem.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag={reducedMotion ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -40) {
                      goToNext();
                    } else if (info.offset.x > 40) {
                      goToPrev();
                    }
                  }}
                  className="relative h-full w-full cursor-grab active:cursor-grabbing"
                >
                  <Image
                    src={activeItem.image}
                    alt={activeItem.title}
                    fill
                    priority={currentIndex === 0}
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 60vw, 32rem"
                    className="object-cover object-[50%_35%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.05]"
                  />

                  {/* Gradient vignettes */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#072434]/80 via-[#072434]/10 to-transparent opacity-95"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-t-[15rem] rounded-b-[2rem] ring-1 ring-inset ring-white/25"
                  />

                  {/* Floating Top Badge */}
                  <div className="absolute left-6 top-7 z-20 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#072434]/35 px-3 py-1.5 text-[0.5rem] font-medium uppercase tracking-[0.24em] text-white/90 backdrop-blur-md">
                      <Sparkles className="size-2.5 text-sage-soft" />
                      {activeItem.tag}
                    </span>
                  </div>

                  {/* Expand Lightbox Button */}
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    aria-label="View photo in fullscreen"
                    className="absolute right-6 top-7 z-20 grid size-9 place-items-center rounded-full border border-white/30 bg-[#072434]/35 text-white/90 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-gold hover:text-white"
                  >
                    <Maximize2 className="size-3.5" strokeWidth={1.8} />
                  </button>

                  {/* Bottom Caption Overlay */}
                  <div className="absolute inset-x-0 bottom-0 z-20 p-6 text-white sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[0.54rem] font-medium uppercase tracking-[0.3em] text-sage-soft">
                          Photo {currentIndex + 1} of {items.length}
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-normal leading-tight text-white sm:text-3xl">
                          {activeItem.title}
                        </h2>
                      </div>
                      <Monogram
                        letters={invitation.baby.monogram}
                        variant="glass"
                        className="size-9 text-xs"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Autoplay progress line */}
              {isPlaying && !isLightboxOpen && !reducedMotion ? (
                <motion.span
                  key={`progress-${activeItem.id}`}
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5.5, ease: "linear" }}
                  className="absolute inset-x-0 bottom-0 z-30 h-[3px] origin-left bg-[linear-gradient(90deg,#3EC6C9_0%,#2F80ED_100%)]"
                />
              ) : null}

              {/* Prev / Next floating overlay controls */}
              <div className="absolute inset-y-0 left-3 z-30 flex items-center">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous photo"
                  className="grid size-10 place-items-center rounded-full border border-white/35 bg-[#072434]/35 text-white/90 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-gold hover:text-white"
                >
                  <ChevronLeft className="size-4.5" strokeWidth={2} />
                </button>
              </div>

              <div className="absolute inset-y-0 right-3 z-30 flex items-center">
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next photo"
                  className="grid size-10 place-items-center rounded-full border border-white/35 bg-[#072434]/35 text-white/90 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-gold hover:text-white"
                >
                  <ChevronRight className="size-4.5" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Description & Controls Side */}
          <div className="flex flex-col justify-center text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, filter: "blur(4px)" }}
                transition={{ duration: 0.5, ease: silk }}
                className="space-y-5"
              >
                {/* Tag & Counter */}
                <div className="flex items-center justify-center gap-3 lg:justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-paper/80 px-3.5 py-1.5 text-[0.54rem] font-medium uppercase tracking-[0.24em] text-gold-deep shadow-soft backdrop-blur-md">
                    <Heart className="size-3 fill-gold text-gold" />
                    {activeItem.tag}
                  </span>
                  <span className="text-[0.56rem] font-medium uppercase tracking-[0.22em] text-muted">
                    Moment {currentIndex + 1} of {items.length}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h2 className="font-display text-3xl leading-[1.05] text-ink sm:text-4xl lg:text-[3rem]">
                    {activeItem.title}
                  </h2>
                  <p className="mt-2 font-display text-lg italic text-sage-deep sm:text-xl">
                    {activeItem.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-[0.92rem] leading-7 text-ink/80 sm:text-[0.98rem]">
                  {activeItem.description}
                </p>

                {/* Quote Card */}
                {activeItem.quote ? (
                  <div className="glass-card rounded-[1.5rem] px-5 py-4 font-display text-[0.98rem] italic leading-relaxed text-sage-deep sm:text-[1.05rem]">
                    {activeItem.quote}
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>

            {/* Slideshow & Navigation Toolbar */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              {/* Previous button */}
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous photo"
                className="inline-flex size-11 items-center justify-center rounded-full border border-gold/25 bg-paper/85 text-gold-deep shadow-soft backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-white hover:shadow-lift"
              >
                <ChevronLeft className="size-5" strokeWidth={1.8} />
              </button>

              {/* Autoplay Play/Pause */}
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-[0.58rem] font-medium uppercase tracking-[0.22em] shadow-soft backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift",
                  isPlaying
                    ? "border-sage/40 bg-sage-soft/65 text-sage-deep"
                    : "border-gold/25 bg-paper/85 text-gold-deep hover:border-gold hover:bg-gold hover:text-white",
                )}
              >
                {isPlaying ? (
                  <>
                    <Pause className="size-3.5 fill-current" />
                    <span>Autoplay On</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3.5 fill-current" />
                    <span>Autoplay Paused</span>
                  </>
                )}
              </button>

              {/* Next button */}
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next photo"
                className="inline-flex size-11 items-center justify-center rounded-full border border-gold/25 bg-paper/85 text-gold-deep shadow-soft backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-white hover:shadow-lift"
              >
                <ChevronRight className="size-5" strokeWidth={1.8} />
              </button>
            </div>

            {/* Slide Dots */}
            <div className="mt-6 flex items-center justify-center gap-2 lg:justify-start">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={idx === currentIndex}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    idx === currentIndex
                      ? "w-8 bg-[linear-gradient(90deg,#3EC6C9_0%,#2F80ED_100%)] shadow-sm"
                      : "w-2 bg-sage/30 hover:bg-sage/55",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Thumbnail Selector Strip */}
        <div className="mt-14 sm:mt-18">
          <p className="text-center font-display text-lg italic text-sage-deep">
            Moments with {invitation.baby.firstName}
          </p>

          <div className="scrollbar-none mt-5 flex gap-3 overflow-x-auto px-1 pb-4 pt-2 sm:justify-center">
            {items.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={`thumb-${item.id}`}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`View photo ${idx + 1}: ${item.title}`}
                  aria-current={isActive}
                  className={cn(
                    "group relative flex shrink-0 items-center gap-3 rounded-[1.4rem] border p-2 text-left backdrop-blur-md transition-all duration-300",
                    isActive
                      ? "scale-[1.02] border-gold bg-paper/95 shadow-lift ring-2 ring-gold/30"
                      : "border-gold/15 bg-paper/55 opacity-75 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-paper/85 hover:opacity-100",
                  )}
                >
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-[1rem] border border-white/70 bg-ivory-deep">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover object-[50%_35%] transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="hidden pr-3 sm:block">
                    <p className="text-[0.5rem] font-medium uppercase tracking-[0.2em] text-muted">
                      Photo {idx + 1}
                    </p>
                    <p className="line-clamp-1 font-display text-sm font-normal text-ink">
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Call to Action Section: "See Invitation" */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, ease: silk }}
          className="mx-auto mt-16 max-w-2xl text-center sm:mt-20"
        >
          <div className="glass-card relative overflow-hidden rounded-[2.5rem] p-8 shadow-lift sm:p-12">
            {/* Background flourish inside CTA */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 wash-luminous opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-sage/15 blur-3xl"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
            />

            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-paper/85 px-4 py-1.5 text-[0.54rem] font-medium uppercase tracking-[0.28em] text-gold-deep shadow-soft backdrop-blur-md">
                <Sparkles className="size-3 text-gold" />
                The Holy Ceremony &amp; Reception
              </span>

              <h2 className="font-display text-3xl text-ink text-balance sm:text-4xl">
                You Are Warmly Invited
              </h2>

              <p className="mx-auto max-w-lg text-[0.9rem] leading-7 text-muted">
                Join our family as we celebrate the Holy Christening of{" "}
                {invitation.baby.firstName}. View complete ceremony timings,
                church directions, reception details, and gift guide.
              </p>

              {/* Event Quick Details */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-2 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-sage-deep">
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-gold-deep" />
                  {formatEventDate(
                    invitation.event.startsAt,
                    invitation.event.timeZone,
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-gold/60"
                />
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-gold-deep" />
                  {invitation.event.church.name}
                </span>
              </div>

              {/* Big "See Invitation" Button */}
              <div className="pt-4">
                <Link
                  href={targetInvitationUrl}
                  onClick={(e) => {
                    if (onSeeInvitation) {
                      e.preventDefault();
                      onSeeInvitation();
                    }
                  }}
                  className="btn btn-primary btn-lg group"
                >
                  <span className="relative">
                    {recipient ? "Continue to Your Invitation" : "See Invitation"}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="relative size-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.9}
                  />
                </Link>
              </div>

              <p className="text-[0.56rem] font-medium uppercase tracking-[0.28em] text-muted">
                {recipient
                  ? `Proceed to your personalized godparent invitation for ${getGodparentRoleLabel(recipient.role)} ${recipient.name}`
                  : "Tap to view full invitation & RSVP details"}
              </p>
            </div>
          </div>
        </motion.div>
      </Container>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo Lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: silk }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setIsLightboxOpen(false);
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-abyss/90 p-4 backdrop-blur-xl sm:p-8"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-50 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-white hover:text-ink sm:right-6 sm:top-6"
            >
              <X className="size-5" />
            </button>

            {/* Left Nav */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-50 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-gold hover:text-white sm:left-6"
            >
              <ChevronLeft className="size-6" />
            </button>

            {/* Right Nav */}
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-50 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-gold hover:text-white sm:right-6"
            >
              <ChevronRight className="size-6" />
            </button>

            {/* Lightbox Content */}
            <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeItem.id}
                  initial={{
                    opacity: 0,
                    y: reducedMotion ? 0 : 16,
                    scale: reducedMotion ? 1 : 0.97,
                  }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: reducedMotion ? 0 : -12,
                    scale: reducedMotion ? 1 : 0.98,
                  }}
                  transition={{ duration: reducedMotion ? 0.15 : 0.4, ease: silk }}
                  className="flex max-h-[90vh] w-full flex-col items-center"
                >
                  <div className="relative aspect-[4/5] max-h-[62vh] w-full max-w-lg overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 shadow-2xl">
                    <Image
                      src={activeItem.image}
                      alt={activeItem.title}
                      fill
                      sizes="(max-width: 1024px) 90vw, 32rem"
                      className="object-contain"
                    />
                  </div>

                  {/* Caption in lightbox */}
                  <div className="mt-5 text-center text-white">
                    <p className="text-[0.58rem] font-medium uppercase tracking-[0.26em] text-sage-soft">
                      {activeItem.tag} · Photo {currentIndex + 1} of{" "}
                      {items.length}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.7rem] leading-tight text-white sm:text-3xl">
                      {activeItem.title}
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-[0.8rem] leading-relaxed text-white/70">
                      {activeItem.description}
                    </p>

                    <div className="mt-5">
                      <Link
                        href={targetInvitationUrl}
                        onClick={(e) => {
                          setIsLightboxOpen(false);
                          if (onSeeInvitation) {
                            e.preventDefault();
                            onSeeInvitation();
                          }
                        }}
                        className="btn btn-primary btn-sm group"
                      >
                        <span className="relative">
                          {recipient
                            ? "Continue to Your Invitation"
                            : "See Invitation"}
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="relative size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
