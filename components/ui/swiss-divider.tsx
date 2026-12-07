import { cn } from "@/lib/utils";

/**
 * Razor-thin 1px hairline separator with a subtle GPU-composited light pulse
 * gliding silently across the line. Supports soft edge fade-out.
 */
export function SwissDivider({
  className,
  direction = "ltr",
  accent = false,
  fade = false,
  delayMs = 0,
}: {
  className?: string;
  direction?: "ltr" | "rtl";
  accent?: boolean;
  fade?: boolean;
  delayMs?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-border/75 relative h-px w-full overflow-hidden",
        fade &&
          "[mask-image:linear-gradient(to_right,transparent_0%,black_14%,black_86%,transparent_100%)]",
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex items-center",
          direction === "ltr"
            ? "animate-swiss-beam-ltr justify-end"
            : "animate-swiss-beam-rtl justify-start"
        )}
        style={{
          animationDelay: delayMs ? `${delayMs}ms` : undefined,
        }}
      >
        <div
          className="h-px w-48 sm:w-72"
          style={{
            background: accent
              ? direction === "ltr"
                ? "linear-gradient(90deg, transparent 0%, color-mix(in oklab, var(--foreground) 30%, transparent) 55%, var(--swiss-red) 92%, transparent 100%)"
                : "linear-gradient(270deg, transparent 0%, color-mix(in oklab, var(--foreground) 30%, transparent) 55%, var(--swiss-red) 92%, transparent 100%)"
              : direction === "ltr"
                ? "linear-gradient(90deg, transparent 0%, color-mix(in oklab, var(--foreground) 35%, transparent) 65%, color-mix(in oklab, var(--foreground) 80%, transparent) 92%, transparent 100%)"
                : "linear-gradient(270deg, transparent 0%, color-mix(in oklab, var(--foreground) 35%, transparent) 65%, color-mix(in oklab, var(--foreground) 80%, transparent) 92%, transparent 100%)",
          }}
        />
      </div>
    </div>
  );
}
