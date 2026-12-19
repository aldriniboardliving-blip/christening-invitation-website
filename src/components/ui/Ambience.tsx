import { cn } from "@/lib/utils";
import { LeafMark } from "@/components/ui/Ornament";

interface SectionAmbienceProps {
  /** Which luminous washes to favour. */
  variant?: "aqua" | "blue" | "duo";
  /** Concentric arch halo descending from the top of the section. */
  arches?: boolean;
  /** Flowing water lines along the bottom edge. */
  waves?: boolean;
  /** Floating star marks. */
  sparkles?: boolean;
  className?: string;
}

/**
 * Shared, purely decorative backdrop: soft aqua/blue glows, a halo of
 * concentric arches, flowing water lines, and drifting stars.
 */
export function SectionAmbience({
  variant = "duo",
  arches = true,
  waves = true,
  sparkles = true,
  className,
}: SectionAmbienceProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-0",
          variant === "aqua"
            ? "wash-sage"
            : variant === "blue"
              ? "wash-gold"
              : "wash-luminous",
        )}
      />

      {/* Luminous orbs */}
      <div className="absolute -top-40 left-1/2 size-[32rem] -translate-x-1/2 animate-glow rounded-full bg-sage/12 blur-3xl" />
      <div className="absolute right-[-9rem] top-1/3 size-[24rem] animate-glow rounded-full bg-gold/12 blur-3xl [animation-delay:2s]" />
      <div className="absolute bottom-[-10rem] left-[-8rem] size-[26rem] animate-float-slow rounded-full bg-sage/12 blur-3xl" />

      {/* Halo arches */}
      {arches ? (
        <>
          <div className="absolute left-1/2 top-0 h-[30rem] w-[21rem] -translate-x-1/2 rounded-t-[16rem] border border-gold/15 sm:h-[38rem] sm:w-[27rem]" />
          <div className="absolute left-1/2 top-0 h-[27rem] w-[18rem] -translate-x-1/2 rounded-t-[15rem] border border-sage/25 sm:h-[34rem] sm:w-[23.5rem]" />
          <div className="absolute left-1/2 top-3 h-[23rem] w-[14.5rem] -translate-x-1/2 rounded-t-[14rem] border border-white/55 sm:h-[29rem] sm:w-[19rem]" />
        </>
      ) : null}

      {/* Gradient horizon line */}
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent sm:inset-x-20" />

      {/* Flowing water lines */}
      {waves ? (
        <svg
          className="absolute inset-x-0 bottom-0 h-24 w-full text-sage/30 sm:h-32"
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
      ) : null}

      {/* Drifting stars */}
      {sparkles ? (
        <>
          <LeafMark className="absolute left-[9%] top-[16%] size-4 animate-drift text-gold/40" />
          <LeafMark className="absolute right-[11%] top-[42%] size-3.5 animate-drift-slow text-sage/45 [animation-delay:2s]" />
          <LeafMark className="absolute bottom-[18%] left-[16%] size-3 animate-float text-gold/30 [animation-delay:3.4s]" />
          <span className="absolute right-[22%] top-[20%] size-1 rounded-full bg-gold/40" />
          <span className="absolute bottom-[26%] left-[28%] size-1.5 rounded-full bg-sage/40" />
        </>
      ) : null}
    </div>
  );
}
