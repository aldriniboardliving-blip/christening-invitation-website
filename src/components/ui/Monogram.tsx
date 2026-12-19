import { cn } from "@/lib/utils";

interface MonogramProps {
  letters: string;
  className?: string;
  /** `glass` renders a translucent badge for photographs and dark surfaces. */
  variant?: "light" | "glass";
}

/** A luminous circular monogram used as an editorial signature mark. */
export function Monogram({ letters, className, variant = "light" }: MonogramProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-grid place-items-center rounded-full font-display tracking-[0.1em]",
        variant === "light"
          ? "border border-sage/45 bg-[linear-gradient(150deg,rgba(255,255,255,.97)_0%,rgba(217,243,245,.9)_55%,rgba(219,234,254,.78)_100%)] text-gold-deep shadow-[0_12px_26px_-16px_rgba(7,45,67,.5),inset_0_0_0_3px_rgba(255,255,255,.72)]"
          : "border border-white/35 bg-white/10 text-white shadow-none backdrop-blur-md",
        className,
      )}
    >
      {letters}
    </span>
  );
}
