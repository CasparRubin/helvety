import {
  ArrowUpRight,
  Check,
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
  Star,
  Type,
} from "lucide-react";

import type { ProductId } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Clean, product-focused miniature UI schematics for each Helvety product.
 * Replaces generic artist artwork with crisp, theme-aware representations of what each product does.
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
        "bg-muted/40 border-border relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b p-5 select-none",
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

      <div className="relative z-10 w-full max-w-[290px]">
        {productId === "helvety-screen-tools" && <ScreenToolsSchematic />}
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
      <div className="border-foreground/50 bg-muted/40 relative flex h-20 items-center justify-center rounded border border-dashed">
        <div className="border-foreground absolute -top-1 -left-1 size-2 border-t-2 border-l-2" />
        <div className="border-foreground absolute -top-1 -right-1 size-2 border-t-2 border-r-2" />
        <div className="border-foreground absolute -bottom-1 -left-1 size-2 border-b-2 border-l-2" />
        <div className="border-foreground absolute -right-1 -bottom-1 size-2 border-r-2 border-b-2" />
        <div className="bg-background/90 border-border flex items-center gap-2 rounded-md border px-2.5 py-1 shadow-xs">
          <Pencil className="text-swiss-red size-3" />
          <Crop className="text-muted-foreground size-3" />
          <Highlighter className="text-muted-foreground size-3" />
          <Type className="text-muted-foreground size-3" />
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
        <div className="bg-muted/50 border-border relative col-span-8 flex h-20 items-center justify-center rounded border p-2">
          <div className="border-swiss-red/80 bg-swiss-red/5 flex h-10 w-24 items-center justify-center rounded border-2">
            <span className="text-foreground text-[10px] font-medium">
              Highlight
            </span>
          </div>
          <ArrowUpRight className="text-swiss-red absolute top-2 right-2 size-4" />
        </div>
        <div className="col-span-4 flex flex-col gap-1">
          <div className="text-muted-foreground flex items-center gap-1 text-[9px] font-medium">
            <Layers className="size-2.5" />
            Layers
          </div>
          <div className="bg-muted text-foreground rounded px-1.5 py-1 text-[9px] font-medium">
            Arrow 1
          </div>
          <div className="bg-muted/50 text-muted-foreground rounded px-1.5 py-1 text-[9px]">
            Highlight
          </div>
          <div className="bg-muted/50 text-muted-foreground rounded px-1.5 py-1 text-[9px]">
            Blur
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
              page === 2 && "border-foreground/40 bg-muted/70"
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
      <div className="border-border mb-2.5 flex items-center justify-between border-b pb-2">
        <div className="flex items-center gap-1.5">
          <Sliders className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-[11px] font-medium">
            Power Automate
          </span>
        </div>
        <span className="text-muted-foreground text-[10px]">Power Apps</span>
      </div>
      <div className="space-y-2">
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
        <div className="border-border flex items-center justify-between rounded-md border px-2.5 py-1.5">
          <span className="text-muted-foreground text-[10px]">
            Form controls
          </span>
          <span className="text-foreground font-mono text-[9px]">Reveal</span>
        </div>
      </div>
    </div>
  );
}

function SpoExplorerSchematic() {
  return (
    <div className="bg-card border-border rounded-lg border p-3 shadow-sm">
      <div className="bg-muted/50 border-border mb-2 flex items-center gap-1.5 rounded-md border px-2 py-1.5">
        <FolderSearch className="text-muted-foreground size-3" />
        <span className="text-muted-foreground text-[10px]">
          Search SharePoint sites…
        </span>
      </div>
      <div className="space-y-1.5">
        {[
          { name: "Engineering Hub", starred: true },
          { name: "Finance & Legal", starred: true },
          { name: "Operations Portal", starred: false },
        ].map((site) => (
          <div
            key={site.name}
            className="hover:bg-muted/50 flex items-center justify-between rounded px-2 py-1 text-[10px]"
          >
            <div className="flex items-center gap-1.5">
              <Globe className="text-muted-foreground size-3" />
              <span className="text-foreground font-medium">{site.name}</span>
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
