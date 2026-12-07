/**
 * Subtle animated Swiss drafting grid for the homepage hero.
 * Pulses are aligned to the exact 56px grid tracks and masked by the same
 * soft radial falloff so they stay whisper-quiet behind the typography.
 */
export function HeroGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Whisper-soft ambient glow */}
      <div className="bg-swiss-hero-glow absolute inset-0" />

      {/* Masked 56px grid + subtle travelling track pulses */}
      <div className="bg-swiss-grid absolute inset-0 [mask-image:radial-gradient(ellipse_65%_75%_at_28%_35%,#000_15%,transparent_85%)]">
        {/* Horizontal track pulse @ y = 112px (2 * 56px) */}
        <div
          className="absolute inset-x-0 h-px overflow-hidden"
          style={{ top: "112px" }}
        >
          <div
            className="animate-swiss-beam-ltr flex h-full w-full justify-end"
            style={{ animationDuration: "11s", animationDelay: "0.8s" }}
          >
            <div
              className="h-px w-40"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, color-mix(in oklab, var(--foreground) 25%, transparent) 60%, var(--swiss-red) 92%, transparent 100%)",
              }}
            />
          </div>
        </div>

        {/* Horizontal track pulse @ y = 280px (5 * 56px) */}
        <div
          className="absolute inset-x-0 h-px overflow-hidden"
          style={{ top: "280px" }}
        >
          <div
            className="animate-swiss-beam-rtl flex h-full w-full justify-start"
            style={{ animationDuration: "13s", animationDelay: "4s" }}
          >
            <div
              className="h-px w-48"
              style={{
                background:
                  "linear-gradient(270deg, transparent 0%, color-mix(in oklab, var(--foreground) 22%, transparent) 65%, color-mix(in oklab, var(--foreground) 55%, transparent) 92%, transparent 100%)",
              }}
            />
          </div>
        </div>

        {/* Vertical track pulse @ x = 224px (4 * 56px) */}
        <div
          className="absolute inset-y-0 w-px overflow-hidden"
          style={{ left: "224px" }}
        >
          <div
            className="animate-swiss-beam-ttb flex h-full w-full flex-col justify-end"
            style={{ animationDuration: "10s", animationDelay: "2s" }}
          >
            <div
              className="h-32 w-px"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, color-mix(in oklab, var(--foreground) 22%, transparent) 65%, color-mix(in oklab, var(--foreground) 55%, transparent) 92%, transparent 100%)",
              }}
            />
          </div>
        </div>

        {/* Vertical track pulse @ x = 560px (10 * 56px) */}
        <div
          className="absolute inset-y-0 w-px overflow-hidden"
          style={{ left: "560px" }}
        >
          <div
            className="animate-swiss-beam-ttb flex h-full w-full flex-col justify-end"
            style={{ animationDuration: "12.5s", animationDelay: "5.5s" }}
          >
            <div
              className="h-36 w-px"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, color-mix(in oklab, var(--foreground) 20%, transparent) 60%, var(--swiss-red) 92%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
