import {
  Check,
  Cpu,
  Crop,
  FileText,
  FolderSearch,
  Globe,
  Highlighter,
  Layers,
  Monitor,
  Pencil,
  RotateCw,
  Sliders,
  Sparkles,
  Star,
  Type,
  WandSparkles,
} from "lucide-react";

import type { ProductId } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Clean, product-focused miniature UI schematics for each Helvety product.
 * Theme-aware, crisp at any DPI, with subtle CSS/SVG motion that respects prefers-reduced-motion.
 */
export function ProductPreview({
  productId,
  className,
}: {
  productId: ProductId;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "preview-hover-scope bg-muted/40 border-border relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b p-5 select-none",
        className
      )}
      aria-hidden="true"
    >
      {/* Subtle architectural dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 0.75px, transparent 0.75px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 w-full max-w-[296px] transition-transform duration-300 group-hover:-translate-y-0.5">
        {productId === "helvety-screen-tools" && <ScreenToolsSchematic />}
        {productId === "maguna" && <MagunaSchematic />}
        {productId === "helvety-image-editor" && <ImageEditorSchematic />}
        {productId === "helvety-pdf" && <PdfSchematic />}
        {productId === "helvety-power-platform-configurator" && (
          <PowerPlatformSchematic />
        )}
        {productId === "helvety-spo-explorer" && <SpoExplorerSchematic />}
      </div>
    </div>
  );
}

function ScreenToolsSchematic() {
  return (
    <div className="bg-card border-border rounded-lg border p-3 shadow-sm">
      <div className="mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Monitor className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-[11px] font-medium">
            Capture Region
          </span>
        </div>
        <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-mono text-[10px]">
          1280 × 720
        </span>
      </div>
      <div className="bg-muted/30 relative h-20 rounded">
        {/* Animated snapping capture marquee */}
        <div className="border-foreground/55 bg-muted/40 animate-preview-marquee absolute flex items-center justify-center rounded border border-dashed">
          <div className="border-foreground absolute -top-1 -left-1 size-2 border-t-2 border-l-2" />
          <div className="border-foreground absolute -top-1 -right-1 size-2 border-t-2 border-r-2" />
          <div className="border-foreground absolute -bottom-1 -left-1 size-2 border-b-2 border-l-2" />
          <div className="border-foreground absolute -right-1 -bottom-1 size-2 border-r-2 border-b-2" />

          {/* Animated Live Draw freehand stroke */}
          <svg
            viewBox="0 0 180 60"
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
            fill="none"
          >
            <path
              d="M 18 42 C 42 14, 72 48, 102 22 S 146 36, 162 18"
              stroke="#FF0066"
              strokeWidth="2.25"
              strokeLinecap="round"
              className="animate-preview-draw"
            />
          </svg>

          <div className="bg-background/95 border-border relative z-10 flex items-center gap-2 rounded-md border px-2.5 py-1 shadow-xs">
            <Pencil className="size-3 text-[#FF0066]" />
            <Crop className="text-muted-foreground size-3" />
            <Highlighter className="text-muted-foreground size-3" />
            <Type className="text-muted-foreground size-3" />
          </div>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[10px]">
        <span className="text-muted-foreground">Live Draw · PNG Editor</span>
        <span className="text-foreground font-mono">Win · macOS · Linux</span>
      </div>
    </div>
  );
}

function ImageEditorSchematic() {
  return (
    <div className="bg-card border-border rounded-lg border p-3 shadow-sm">
      <div className="border-border mb-2 flex items-center justify-between border-b pb-2">
        <div className="flex items-center gap-1.5">
          <span className="bg-primary text-primary-foreground rounded px-1.5 py-0.5 text-[10px] font-medium">
            Annotate
          </span>
          <span className="text-muted-foreground text-[10px]">Crop</span>
          <span className="text-muted-foreground text-[10px]">Resize</span>
        </div>
        <span className="text-muted-foreground font-mono text-[10px]">
          100%
        </span>
      </div>
      <div className="grid grid-cols-12 gap-2">
        <div className="bg-muted/50 border-border relative col-span-8 flex h-20 flex-col justify-between overflow-hidden rounded border p-2">
          {/* Mock screenshot UI with spotlight highlight + blur + animated SVG arrow */}
          <div className="flex items-center gap-1.5">
            <span className="bg-foreground/15 h-1.5 w-10 rounded-full" />
            <span className="bg-foreground/15 h-1.5 w-6 rounded-full blur-[1.5px]" />
          </div>

          <div className="relative flex items-center justify-between">
            <div className="flex h-8 w-20 items-center justify-center rounded border-[1.5px] border-[#FF0066]/85 bg-[#FF0066]/8">
              <span className="text-foreground text-[9px] font-medium">
                Highlight
              </span>
            </div>
            <svg
              viewBox="0 0 44 36"
              className="size-8 shrink-0 overflow-visible"
              fill="none"
            >
              <path
                d="M 38 6 L 10 24 M 10 24 L 19 24 M 10 24 L 13 15"
                stroke="#FF0066"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-preview-draw"
              />
            </svg>
          </div>
        </div>
        <div className="col-span-4 flex flex-col gap-1">
          <div className="text-muted-foreground flex items-center gap-1 text-[9px] font-medium">
            <Layers className="size-2.5" />
            Layers
          </div>
          <div className="bg-muted text-foreground flex items-center justify-between rounded px-1.5 py-1 text-[9px] font-medium">
            <span>Arrow 1</span>
            <span className="animate-preview-pulse size-1.5 rounded-full bg-[#FF0066]" />
          </div>
          <div className="bg-muted/50 text-muted-foreground flex items-center justify-between rounded px-1.5 py-1 text-[9px]">
            <span>Highlight</span>
            <Highlighter className="size-2.5 opacity-60" />
          </div>
          <div className="bg-muted/50 text-muted-foreground flex items-center justify-between rounded px-1.5 py-1 text-[9px]">
            <span>Blur</span>
            <WandSparkles className="size-2.5 opacity-60" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PdfSchematic() {
  return (
    <div className="bg-card border-border rounded-lg border p-3 shadow-sm">
      <div className="mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <FileText className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-[11px] font-medium">
            merged-document.pdf
          </span>
        </div>
        <span className="text-muted-foreground font-mono text-[10px]">
          3 pages
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((page) => (
          <div
            key={page}
            className={cn(
              "bg-muted/40 border-border flex flex-col justify-between rounded border p-2",
              page === 2 &&
                "border-foreground/45 bg-muted/75 animate-preview-pdf-rotate"
            )}
          >
            <div className="space-y-1">
              <div className="bg-foreground/15 h-1.5 w-3/4 rounded-full" />
              <div className="bg-foreground/10 h-1 w-full rounded-full" />
              <div className="bg-foreground/10 h-1 w-2/3 rounded-full" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-muted-foreground font-mono text-[9px]">
                P{page}
              </span>
              {page === 2 && <RotateCw className="text-foreground size-2.5" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PowerPlatformSchematic() {
  return (
    <div className="bg-card border-border rounded-lg border p-3 shadow-sm">
      <div className="border-border mb-2 flex items-center justify-between border-b pb-2">
        <div className="flex items-center gap-1.5">
          <Sliders className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-[11px] font-medium">
            Power Automate
          </span>
        </div>
        <span className="text-muted-foreground text-[10px]">Power Apps</span>
      </div>
      <div className="space-y-1.5">
        <div className="bg-muted/60 flex items-center justify-between rounded-md px-2.5 py-1.5">
          <span className="text-foreground text-[10px] font-medium">
            Classic Designer
          </span>
          <span className="bg-primary text-primary-foreground flex size-4 items-center justify-center rounded-full">
            <Check className="size-2.5" />
          </span>
        </div>
        <div className="border-border flex items-center justify-between rounded-md border px-2.5 py-1.5">
          <span className="text-muted-foreground text-[10px]">
            v3survey prompt
          </span>
          <span className="text-foreground font-mono text-[9px]">Hide</span>
        </div>
        <div className="bg-muted/40 border-border flex items-center justify-between rounded-md border px-2 py-1 font-mono text-[9px]">
          <span className="text-muted-foreground truncate">
            make.powerautomate.com
          </span>
          <span className="animate-preview-pulse text-swiss-red shrink-0 font-medium">
            ?v3=false
          </span>
        </div>
      </div>
    </div>
  );
}

function MagunaSchematic() {
  return (
    <div className="bg-card border-border rounded-lg border p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Cpu className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-[11px] font-medium">
            Qwen 3.5 · Q4_K_M
          </span>
        </div>
        <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-mono text-[9px]">
          Local · GPU
        </span>
      </div>
      <div className="mb-2 flex items-center gap-1">
        {["Chat", "Translate", "Q&A", "Code"].map((preset, i) => (
          <span
            key={preset}
            className={cn(
              "rounded px-1.5 py-0.5 text-[9px]",
              i === 0
                ? "bg-foreground text-background font-medium"
                : "bg-muted text-muted-foreground"
            )}
          >
            {preset}
          </span>
        ))}
      </div>
      <div className="bg-muted/40 border-border space-y-1.5 rounded-md border p-2 text-[10px]">
        <div className="text-muted-foreground flex items-center gap-1 font-mono text-[9px]">
          <Sparkles className="size-2.5" />
          <span>Reasoning: Low · 42 tok/s</span>
        </div>
        <p className="text-foreground leading-snug">
          Running 100% on-device via managed llama-server.
        </p>
      </div>
    </div>
  );
}

function SpoExplorerSchematic() {
  return (
    <div className="bg-card border-border rounded-lg border p-3 shadow-sm">
      <div className="bg-muted/50 border-border mb-2 flex items-center gap-1.5 rounded-md border px-2 py-1.5">
        <FolderSearch className="text-muted-foreground size-3" />
        <span className="text-foreground text-[10px]">
          eng
          <span className="bg-foreground animate-preview-caret ml-0.5 inline-block h-2.5 w-px align-middle" />
        </span>
        <span className="text-muted-foreground/70 ml-auto font-mono text-[9px]">
          3 sites
        </span>
      </div>
      <div className="space-y-1.5">
        {[
          { prefix: "Eng", rest: "ineering Hub", starred: true },
          { prefix: "", rest: "Finance & Legal", starred: true },
          { prefix: "", rest: "Operations Portal", starred: false },
        ].map((site) => (
          <div
            key={site.prefix + site.rest}
            className="flex items-center justify-between rounded px-2 py-1 text-[10px]"
          >
            <div className="flex items-center gap-1.5">
              <Globe className="text-muted-foreground size-3" />
              <span className="text-foreground font-medium">
                {site.prefix && (
                  <mark className="bg-swiss-red/15 text-foreground rounded-xs px-0.5">
                    {site.prefix}
                  </mark>
                )}
                {site.rest}
              </span>
            </div>
            <Star
              className={cn(
                "size-3",
                site.starred
                  ? "fill-foreground text-foreground"
                  : "text-muted-foreground/40"
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
