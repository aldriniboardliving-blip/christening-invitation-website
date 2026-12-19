import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function Eyebrow({ children, align = "center", className }: EyebrowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-gold-deep",
        align === "center" && "justify-center",
        className,
      )}
    >
      {align === "center" ? <Rule side="left" /> : null}
      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] sm:text-[0.66rem]">
        {children}
      </span>
      <Rule side="right" />
    </div>
  );
}

function Rule({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "h-px w-8 sm:w-10",
        side === "left"
          ? "bg-gradient-to-r from-transparent to-sage/70"
          : "bg-gradient-to-l from-transparent to-gold/60",
      )}
    />
  );
}
