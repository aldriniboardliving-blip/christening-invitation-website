import { cn } from "@/lib/utils";

export interface LeafMarkProps {
  className?: string;
  mirrored?: boolean;
}

/** A four-point luminous star used as the site's signature mark. */
export function LeafMark({ className, mirrored = false }: LeafMarkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={cn(className, mirrored && "-scale-x-100")}
    >
      <path
        d="M12 2.5C12.7 7.8 16.2 11.3 21.5 12C16.2 12.7 12.7 16.2 12 21.5C11.3 16.2 7.8 12.7 2.5 12C7.8 11.3 11.3 7.8 12 2.5Z"
        fill="currentColor"
        fillOpacity=".16"
        stroke="currentColor"
        strokeWidth=".9"
        strokeLinejoin="round"
      />
      <circle cx="19.5" cy="5" r="1" fill="currentColor" fillOpacity=".6" />
    </svg>
  );
}

export function OrnamentDivider({
  className,
  align = "center",
}: {
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center gap-3",
        align === "center" ? "justify-center" : "justify-start",
        className,
      )}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent via-sage/60 to-sage/30 sm:w-16" />
      <span className="size-1.5 rotate-45 border border-gold/50 bg-gold/15" />
      <LeafMark className="size-5 text-gold" />
      <span className="size-1.5 rotate-45 border border-gold/50 bg-gold/15" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent via-gold/55 to-gold/25 sm:w-16" />
    </div>
  );
}
