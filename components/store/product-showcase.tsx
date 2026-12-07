"use client";

import {
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  Cpu,
  Crop,
  Eye,
  EyeOff,
  FileText,
  FolderSearch,
  Globe,
  Highlighter,
  Layers,
  Lock,
  LockOpen,
  Monitor,
  MousePointer2,
  Pencil,
  RotateCw,
  Scaling,
  Sliders,
  Sparkles,
  Square,
  Star,
  Type,
  WandSparkles,
} from "lucide-react";
import * as React from "react";

import type { ProductId } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Interactive, code-driven miniature demos for each Helvety product detail page.
 * Built directly from each tool's real controls, shortcuts, and UI conventions.
 */
export function ProductShowcase({
  productId,
  className,
}: {
  productId: ProductId;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-muted/35 relative flex min-h-[300px] w-full flex-col justify-center overflow-hidden p-4 sm:aspect-[16/10] sm:p-6",
        className
      )}
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 0.75px, transparent 0.75px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[500px]">
        {productId === "helvety-screen-tools" && <ScreenToolsShowcase />}
        {productId === "maguna" && <MagunaShowcase />}
        {productId === "helvety-image-editor" && <ImageEditorShowcase />}
        {productId === "helvety-pdf" && <PdfShowcase />}
        {productId === "helvety-power-platform-configurator" && (
          <PowerPlatformShowcase />
        )}
        {productId === "helvety-spo-explorer" && <SpoExplorerShowcase />}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Screen Tools                                                            */
/* -------------------------------------------------------------------------- */

const CAPTURE_TARGETS = [
  {
    id: "window",
    label: "Editor Window",
    dims: "1280 × 720",
    inset: "inset-3",
  },
  {
    id: "region",
    label: "Custom Region",
    dims: "640 × 360",
    inset: "top-6 right-10 bottom-6 left-10",
  },
  {
    id: "full",
    label: "Full Display",
    dims: "2560 × 1440",
    inset: "inset-1",
  },
] as const;

const DRAW_COLORS = [
  { name: "Magenta", value: "#FF0066" },
  { name: "Blue", value: "#2563EB" },
  { name: "Emerald", value: "#10B981" },
] as const;

function ScreenToolsShowcase() {
  const [mode, setMode] = React.useState<"capture" | "livedraw" | "editor">(
    "capture"
  );
  const [targetIdx, setTargetIdx] = React.useState(0);
  const [strokeColor, setStrokeColor] = React.useState<string>("#FF0066");
  const [blurOn, setBlurOn] = React.useState(true);

  const target = CAPTURE_TARGETS[targetIdx] ?? CAPTURE_TARGETS[0];

  return (
    <div className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
      {/* Top bar */}
      <div className="border-border bg-muted/40 flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
        <div className="flex items-center gap-1.5">
          <Monitor className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-xs font-medium">
            Screen Tools
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Screen Tools mode"
          className="bg-background border-border flex items-center rounded-md border p-0.5 text-[11px]"
        >
          {(
            [
              { id: "capture", label: "Capture" },
              { id: "livedraw", label: "Live Draw" },
              { id: "editor", label: "PNG Editor" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => setMode(tab.id)}
              className={cn(
                "rounded px-2 py-0.5 font-medium transition-colors",
                mode === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stage */}
      <div className="p-3.5">
        {mode === "capture" && (
          <div className="space-y-2.5">
            <div className="bg-muted/40 border-border relative h-36 overflow-hidden rounded-lg border">
              {/* Mock desktop content */}
              <div className="grid h-full grid-cols-12 gap-2 p-3 opacity-70">
                <div className="bg-background border-border col-span-4 rounded border p-2">
                  <div className="bg-foreground/15 mb-1.5 h-1.5 w-3/4 rounded-full" />
                  <div className="bg-foreground/10 mb-1 h-1 w-full rounded-full" />
                  <div className="bg-foreground/10 h-1 w-2/3 rounded-full" />
                </div>
                <div className="bg-background border-border col-span-8 rounded border p-2">
                  <div className="bg-foreground/15 mb-2 h-2 w-1/2 rounded-full" />
                  <div className="bg-muted/70 h-14 rounded" />
                </div>
              </div>

              {/* Snap selection frame */}
              <div
                className={cn(
                  "border-foreground bg-background/15 absolute rounded border border-dashed transition-all duration-300",
                  target.inset
                )}
              >
                <span className="border-foreground absolute -top-1 -left-1 size-2 border-t-2 border-l-2" />
                <span className="border-foreground absolute -top-1 -right-1 size-2 border-t-2 border-r-2" />
                <span className="border-foreground absolute -bottom-1 -left-1 size-2 border-b-2 border-l-2" />
                <span className="border-foreground absolute -right-1 -bottom-1 size-2 border-r-2 border-b-2" />

                <span className="bg-foreground text-background absolute top-1.5 right-1.5 rounded px-1.5 py-0.5 font-mono text-[10px]">
                  {target.dims}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {CAPTURE_TARGETS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTargetIdx(idx)}
                    aria-pressed={targetIdx === idx}
                    className={cn(
                      "rounded-md border px-2 py-0.5 text-[11px] transition-colors",
                      targetIdx === idx
                        ? "border-foreground/40 bg-muted text-foreground font-medium"
                        : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <span className="text-muted-foreground font-mono text-[10px]">
                Frozen overlay · Snap
              </span>
            </div>
          </div>
        )}

        {mode === "livedraw" && (
          <div className="space-y-2.5">
            <div className="bg-muted/35 border-border relative flex h-36 items-center justify-center overflow-hidden rounded-lg border">
              <div className="grid w-full grid-cols-3 gap-2 px-4 opacity-50">
                <div className="bg-background border-border h-20 rounded border" />
                <div className="bg-background border-border h-20 rounded border" />
                <div className="bg-background border-border h-20 rounded border" />
              </div>

              <svg
                viewBox="0 0 320 120"
                className="pointer-events-none absolute inset-0 size-full"
                fill="none"
              >
                <path
                  d="M 42 86 C 84 22, 134 94, 184 38 S 254 70, 282 28"
                  stroke={strokeColor}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="animate-preview-draw"
                />
                <rect
                  x="116"
                  y="24"
                  width="88"
                  height="68"
                  rx="8"
                  stroke={strokeColor}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  opacity="0.7"
                />
              </svg>

              <div className="bg-background/95 border-border absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border px-3 py-1 shadow-xs">
                <Pencil className="size-3" style={{ color: strokeColor }} />
                <Square className="text-muted-foreground size-3" />
                <Sparkles className="text-muted-foreground size-3" />
                <span className="bg-border h-3 w-px" />
                <div className="flex items-center gap-1">
                  {DRAW_COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setStrokeColor(c.value)}
                      aria-label={`Select ${c.name} stroke`}
                      aria-pressed={strokeColor === c.value}
                      className={cn(
                        "size-3 rounded-full transition-transform",
                        strokeColor === c.value &&
                          "ring-foreground scale-110 ring-1 ring-offset-1"
                      )}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px]">
              <span className="text-muted-foreground">
                Transparent fullscreen overlay on your live desktop
              </span>
              <span className="text-foreground font-mono text-[10px]">
                Esc to clear
              </span>
            </div>
          </div>
        )}

        {mode === "editor" && (
          <div className="space-y-2.5">
            <div className="bg-muted/35 border-border relative flex h-36 items-center justify-between gap-3 overflow-hidden rounded-lg border p-3">
              <div className="bg-background border-border relative flex h-full flex-1 flex-col justify-between rounded-md border p-2.5">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-foreground font-medium">
                    capture-2026-04-21.png
                  </span>
                  <span className="text-muted-foreground font-mono">
                    1280 × 720
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-[10px]">
                      Token:
                    </span>
                    <span
                      className={cn(
                        "bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-[10px] transition-all",
                        blurOn && "blur-[3px] select-none"
                      )}
                    >
                      hv_live_94k2x8a1
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded border border-[#FF0066]/70 bg-[#FF0066]/8 px-2 py-1 text-[10px] font-medium">
                    <ArrowUpRight className="size-3 text-[#FF0066]" />
                    <span>Flattened PNG export</span>
                  </div>
                </div>
              </div>

              <div className="flex w-28 flex-col justify-between self-stretch text-[10px]">
                <div className="space-y-1">
                  <div className="text-muted-foreground flex items-center gap-1 font-medium">
                    <Layers className="size-3" />
                    Layers
                  </div>
                  <button
                    type="button"
                    onClick={() => setBlurOn((v) => !v)}
                    aria-pressed={blurOn}
                    className={cn(
                      "border-border flex w-full items-center justify-between rounded border px-2 py-1 transition-colors",
                      blurOn
                        ? "bg-muted text-foreground font-medium"
                        : "text-muted-foreground"
                    )}
                  >
                    <span>Blur mask</span>
                    {blurOn ? (
                      <Eye className="size-3" />
                    ) : (
                      <EyeOff className="size-3" />
                    )}
                  </button>
                  <div className="bg-muted/50 text-foreground flex items-center justify-between rounded px-2 py-1">
                    <span>Highlight</span>
                    <Highlighter className="size-3 text-[#FF0066]" />
                  </div>
                </div>
                <span className="text-muted-foreground font-mono text-[9px]">
                  Local · No upload
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px]">
              <span className="text-muted-foreground">
                Click &ldquo;Blur mask&rdquo; to toggle redaction
              </span>
              <span className="text-foreground font-mono text-[10px]">
                Ctrl+Z / Ctrl+Y
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Image Editor                                                            */
/* -------------------------------------------------------------------------- */

type EditorLayerKey = "arrow" | "highlight" | "blur" | "text";

const EDITOR_TOOLS = [
  { key: "V", label: "Select", icon: MousePointer2 },
  { key: "T", label: "Text", icon: Type },
  { key: "A", label: "Arrow", icon: ArrowUpRight },
  { key: "H", label: "Highlight", icon: Highlighter },
  { key: "U", label: "Blur", icon: WandSparkles },
  { key: "C", label: "Crop", icon: Crop },
  { key: "R", label: "Resize", icon: Scaling },
] as const;

function ImageEditorShowcase() {
  const [layers, setLayers] = React.useState<Record<EditorLayerKey, boolean>>({
    arrow: true,
    highlight: true,
    blur: true,
    text: true,
  });

  const toggleLayer = (key: EditorLayerKey) =>
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
      {/* Toolbar matching real /image-editor shortcuts */}
      <div className="border-border bg-muted/40 flex items-center justify-between gap-2 border-b px-3 py-2">
        <div className="flex items-center gap-1 overflow-x-auto">
          {EDITOR_TOOLS.map((tool, idx) => {
            const Icon = tool.icon;
            const active = idx === 2;
            return (
              <span
                key={tool.key}
                title={`${tool.label} (${tool.key})`}
                className={cn(
                  "inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px]",
                  active
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground"
                )}
              >
                <Icon className="size-3" />
                <span className="hidden font-mono text-[9px] sm:inline">
                  {tool.key}
                </span>
              </span>
            );
          })}
        </div>
        <span className="text-muted-foreground shrink-0 font-mono text-[10px]">
          100%
        </span>
      </div>

      {/* Canvas + Inspector/Layers */}
      <div className="grid grid-cols-12 gap-3 p-3.5">
        {/* Canvas */}
        <div className="bg-muted/45 border-border relative col-span-12 flex h-36 flex-col justify-between overflow-hidden rounded-lg border p-3 sm:col-span-8">
          {/* Spotlight dim overlay when Highlight is enabled */}
          {layers.highlight && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-black/15 transition-opacity dark:bg-black/35"
            />
          )}

          {/* Top mock row with blurrable email */}
          <div className="relative z-10 flex items-center justify-between text-[10px]">
            <span className="text-muted-foreground">Account</span>
            <span
              className={cn(
                "bg-background/90 border-border text-foreground rounded border px-1.5 py-0.5 font-mono text-[10px] transition-all",
                layers.blur && "blur-[3px] select-none"
              )}
            >
              alex@example.ch
            </span>
          </div>

          {/* Highlighted target card + tapered arrow + callout */}
          <div className="relative z-10 flex items-end justify-between gap-2">
            <div
              className={cn(
                "bg-background relative rounded-md border px-2.5 py-2 shadow-xs transition-all",
                layers.highlight
                  ? "border-[#FF0066] ring-2 ring-[#FF0066]/20"
                  : "border-border"
              )}
            >
              <p className="text-foreground text-[11px] font-medium">
                Export PNG / JPEG
              </p>
              <p className="text-muted-foreground font-mono text-[9px]">
                100% local · 25 MB max
              </p>
            </div>

            <div className="flex flex-col items-end gap-1">
              {layers.text && (
                <span className="rounded bg-[#FF0066] px-1.5 py-0.5 text-[10px] font-medium text-white shadow-xs">
                  No upload
                </span>
              )}
              {layers.arrow && (
                <svg
                  viewBox="0 0 64 36"
                  className="h-8 w-14 overflow-visible"
                  fill="none"
                >
                  <path
                    d="M 56 6 C 42 18, 28 24, 8 24 M 8 24 L 18 18 M 8 24 L 17 31"
                    stroke="#FF0066"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Layers panel */}
        <div className="col-span-12 flex flex-col justify-between sm:col-span-4">
          <div className="space-y-1.5">
            <div className="text-muted-foreground flex items-center justify-between text-[10px] font-medium">
              <span className="flex items-center gap-1">
                <Layers className="size-3" />
                Layers
              </span>
              <span className="font-mono text-[9px]">Toggle</span>
            </div>

            {(
              [
                { key: "arrow", label: "Arrow 1" },
                { key: "highlight", label: "Highlight" },
                { key: "blur", label: "Blur email" },
                { key: "text", label: "Text label" },
              ] as const
            ).map((layer) => {
              const visible = layers[layer.key];
              return (
                <button
                  key={layer.key}
                  type="button"
                  onClick={() => toggleLayer(layer.key)}
                  aria-pressed={visible}
                  className={cn(
                    "border-border flex w-full items-center justify-between rounded-md border px-2 py-1 text-[11px] transition-colors",
                    visible
                      ? "bg-muted/70 text-foreground font-medium"
                      : "bg-background text-muted-foreground opacity-65 hover:opacity-100"
                  )}
                >
                  <span>{layer.label}</span>
                  {visible ? (
                    <Eye className="size-3 text-[#FF0066]" />
                  ) : (
                    <EyeOff className="size-3" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. PDF Toolkit                                                             */
/* -------------------------------------------------------------------------- */

interface DemoPdfPage {
  id: number;
  label: string;
  rotation: number;
  lines: number;
}

const INITIAL_PDF_PAGES: DemoPdfPage[] = [
  { id: 1, label: "Cover", rotation: 0, lines: 2 },
  { id: 2, label: "Specs", rotation: 0, lines: 3 },
  { id: 3, label: "Diagram", rotation: 0, lines: 2 },
  { id: 4, label: "Appendix", rotation: 0, lines: 3 },
];

function PdfShowcase() {
  const [pages, setPages] = React.useState<DemoPdfPage[]>(INITIAL_PDF_PAGES);
  const [selectedId, setSelectedId] = React.useState<number>(2);

  const rotatePage = (id: number) => {
    setSelectedId(id);
    setPages((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, rotation: (p.rotation + 90) % 360 } : p
      )
    );
  };

  const swapSelectedRight = () => {
    setPages((prev) => {
      const idx = prev.findIndex((p) => p.id === selectedId);
      if (idx === -1) return prev;
      const nextIdx = (idx + 1) % prev.length;
      const copy = [...prev];
      const current = copy[idx];
      const target = copy[nextIdx];
      if (!current || !target) return prev;
      copy[idx] = target;
      copy[nextIdx] = current;
      return copy;
    });
  };

  return (
    <div className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
      {/* Header */}
      <div className="border-border bg-muted/40 flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
        <div className="flex items-center gap-1.5">
          <FileText className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-xs font-medium">
            merged-document.pdf
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => rotatePage(selectedId)}
            className="bg-background border-border hover:bg-muted inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium transition-colors"
          >
            <RotateCw className="size-3" />
            Rotate 90°
          </button>
          <button
            type="button"
            onClick={swapSelectedRight}
            className="bg-background border-border hover:bg-muted inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium transition-colors"
          >
            <ArrowLeftRight className="size-3" />
            Reorder
          </button>
        </div>
      </div>

      {/* Page thumbnails */}
      <div className="space-y-3 p-3.5">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {pages.map((page, index) => {
            const selected = page.id === selectedId;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => setSelectedId(page.id)}
                aria-pressed={selected}
                className={cn(
                  "border-border bg-muted/35 hover:border-foreground/35 flex flex-col items-center justify-between rounded-lg border p-2.5 text-left transition-all",
                  selected &&
                    "border-foreground/60 bg-muted/75 ring-foreground/15 ring-1"
                )}
              >
                <div className="flex h-16 w-full items-center justify-center">
                  <div
                    className="bg-background border-border flex h-14 w-11 flex-col justify-between rounded-xs border p-1.5 shadow-2xs transition-transform duration-300"
                    style={{ transform: `rotate(${page.rotation}deg)` }}
                  >
                    <div className="space-y-1">
                      <div className="bg-foreground/20 h-1 w-3/4 rounded-full" />
                      <div className="bg-foreground/10 h-1 w-full rounded-full" />
                      {page.lines > 2 && (
                        <div className="bg-foreground/10 h-1 w-2/3 rounded-full" />
                      )}
                    </div>
                    <span className="text-muted-foreground font-mono text-[8px]">
                      {page.label}
                    </span>
                  </div>
                </div>

                <div className="mt-2 flex w-full items-center justify-between text-[10px]">
                  <span className="text-foreground font-mono font-medium">
                    P{index + 1}
                  </span>
                  <span className="text-muted-foreground font-mono text-[9px]">
                    {page.rotation}°
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="text-muted-foreground flex items-center justify-between text-[11px]">
          <span>Click any page to select, rotate, or reorder</span>
          <span className="font-mono text-[10px]">
            {pages.length} pages · Local
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Power Platform Configurator                                             */
/* -------------------------------------------------------------------------- */

function PowerPlatformShowcase() {
  const [tab, setTab] = React.useState<"automate" | "apps">("automate");
  const [designer, setDesigner] = React.useState<"classic" | "new" | "paused">(
    "classic"
  );
  const [hideSurvey, setHideSurvey] = React.useState(true);
  const [revealHidden, setRevealHidden] = React.useState(true);
  const [enableDisabled, setEnableDisabled] = React.useState(true);

  const mockUrl = React.useMemo(() => {
    if (designer === "paused") {
      return "make.powerautomate.com/flows/edit";
    }
    const params: string[] = [];
    params.push(designer === "classic" ? "v3=false" : "v3=true");
    if (hideSurvey) params.push("v3survey=false");
    return `make.powerautomate.com/flows/edit?${params.join("&")}`;
  }, [designer, hideSurvey]);

  return (
    <div className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
      {/* Header tabs */}
      <div className="border-border bg-muted/40 flex items-center justify-between border-b px-3 py-2">
        <div className="flex items-center gap-1.5">
          <Sliders className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-xs font-medium">
            Extension Popup
          </span>
        </div>
        <div
          role="tablist"
          aria-label="Power Platform tab"
          className="bg-background border-border flex rounded-md border p-0.5 text-[11px]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "automate"}
            onClick={() => setTab("automate")}
            className={cn(
              "rounded px-2 py-0.5 font-medium transition-colors",
              tab === "automate"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Power Automate
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "apps"}
            onClick={() => setTab("apps")}
            className={cn(
              "rounded px-2 py-0.5 font-medium transition-colors",
              tab === "apps"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Power Apps
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-3 p-3.5">
        {tab === "automate" ? (
          <>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "classic", label: "Classic Designer" },
                  { id: "new", label: "New Designer" },
                  { id: "paused", label: "Paused" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDesigner(opt.id)}
                  aria-pressed={designer === opt.id}
                  className={cn(
                    "border-border flex items-center justify-center gap-1 rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors",
                    designer === opt.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted/40 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {designer === opt.id && <Check className="size-3" />}
                  <span className="truncate">{opt.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setHideSurvey((v) => !v)}
              aria-pressed={hideSurvey}
              className="border-border bg-muted/35 hover:bg-muted/60 flex w-full items-center justify-between rounded-md border px-3 py-1.5 text-xs transition-colors"
            >
              <span className="text-foreground">Suppress v3survey prompt</span>
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 font-mono text-[10px]",
                  hideSurvey
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {hideSurvey ? "ON" : "OFF"}
              </span>
            </button>

            <div className="bg-muted/50 border-border space-y-1 rounded-md border px-2.5 py-2">
              <span className="text-muted-foreground block text-[10px]">
                Rewritten browser URL
              </span>
              <p className="text-foreground truncate font-mono text-[11px]">
                {mockUrl}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRevealHidden((v) => !v)}
                aria-pressed={revealHidden}
                className={cn(
                  "border-border flex items-center justify-between rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
                  revealHidden
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground"
                )}
              >
                <span>Reveal hidden</span>
                {revealHidden ? (
                  <Eye className="size-3.5 text-[#FF0066]" />
                ) : (
                  <EyeOff className="size-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setEnableDisabled((v) => !v)}
                aria-pressed={enableDisabled}
                className={cn(
                  "border-border flex items-center justify-between rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
                  enableDisabled
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground"
                )}
              >
                <span>Enable locked</span>
                {enableDisabled ? (
                  <LockOpen className="size-3.5 text-[#FF0066]" />
                ) : (
                  <Lock className="size-3.5" />
                )}
              </button>
            </div>

            <div className="bg-muted/40 border-border space-y-1.5 rounded-md border p-2.5 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Account Number</span>
                <span
                  className={cn(
                    "border-border rounded border px-2 py-0.5 font-mono text-[10px] transition-colors",
                    enableDisabled
                      ? "bg-background text-foreground"
                      : "bg-muted text-muted-foreground opacity-60"
                  )}
                >
                  {enableDisabled ? "ACC-4021 (editable)" : "ACC-4021 (locked)"}
                </span>
              </div>
              <div
                className={cn(
                  "flex items-center justify-between rounded px-1.5 py-1 transition-all",
                  revealHidden
                    ? "text-foreground bg-[#FF0066]/8 opacity-100"
                    : "opacity-25"
                )}
              >
                <span className="text-muted-foreground">
                  Internal Sync ID (hidden)
                </span>
                <span className="font-mono text-[10px]">
                  {revealHidden ? "Visible via Xrm" : "Hidden"}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. SPO Explorer                                                            */
/* -------------------------------------------------------------------------- */

const DEMO_SPO_SITES = [
  {
    id: "eng",
    name: "Engineering Hub",
    url: "/sites/engineering",
    initialStar: true,
  },
  {
    id: "fin",
    name: "Finance & Legal",
    url: "/sites/finance-legal",
    initialStar: true,
  },
  {
    id: "ops",
    name: "Operations Portal",
    url: "/sites/operations",
    initialStar: false,
  },
  {
    id: "hr",
    name: "People & Culture",
    url: "/sites/people",
    initialStar: false,
  },
] as const;

function highlightMatch(text: string, query: string) {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.trim().toLowerCase());
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + query.trim().length);
  const after = text.slice(idx + query.trim().length);
  return (
    <>
      {before}
      <mark className="bg-swiss-red/15 text-foreground rounded-xs px-0.5">
        {match}
      </mark>
      {after}
    </>
  );
}

function SpoExplorerShowcase() {
  const [query, setQuery] = React.useState("");
  const [starred, setStarred] = React.useState<Record<string, boolean>>({
    eng: true,
    fin: true,
    ops: false,
    hr: false,
  });

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_SPO_SITES;
    return DEMO_SPO_SITES.filter(
      (s) => s.name.toLowerCase().includes(q) || s.url.toLowerCase().includes(q)
    );
  }, [query]);

  const toggleStar = (id: string) =>
    setStarred((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
      {/* Search header */}
      <div className="border-border bg-muted/40 flex items-center gap-2 border-b px-3 py-2">
        <FolderSearch className="text-muted-foreground size-3.5 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter SharePoint sites (try “eng” or “fin”)…"
          aria-label="Filter demo SharePoint sites"
          className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-xs focus:outline-none"
        />
        <span className="text-muted-foreground shrink-0 font-mono text-[10px]">
          {filtered.length}/{DEMO_SPO_SITES.length}
        </span>
      </div>

      {/* Site rows */}
      <div className="divide-border divide-y px-3 py-1">
        {filtered.length === 0 ? (
          <div className="text-muted-foreground py-6 text-center text-xs">
            No matching sites
          </div>
        ) : (
          filtered.map((site) => {
            const isStarred = Boolean(starred[site.id]);
            return (
              <div
                key={site.id}
                className="flex items-center justify-between gap-2 py-2"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Globe className="text-muted-foreground size-3.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-foreground truncate text-xs font-medium">
                      {highlightMatch(site.name, query)}
                    </p>
                    <p className="text-muted-foreground truncate font-mono text-[10px]">
                      {highlightMatch(site.url, query)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleStar(site.id)}
                  aria-label={
                    isStarred
                      ? `Unpin ${site.name} from favorites`
                      : `Pin ${site.name} to favorites`
                  }
                  aria-pressed={isStarred}
                  className="hover:bg-muted rounded p-1 transition-colors"
                >
                  <Star
                    className={cn(
                      "size-3.5 transition-colors",
                      isStarred
                        ? "fill-foreground text-foreground"
                        : "text-muted-foreground/45"
                    )}
                  />
                </button>
              </div>
            );
          })
        )}
      </div>

      <div className="border-border bg-muted/25 text-muted-foreground flex items-center justify-between border-t px-3 py-1.5 text-[10px]">
        <span>Type to filter or click stars to pin favorites</span>
        <span className="font-mono">
          {Object.values(starred).filter(Boolean).length} pinned
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Maguna                                                                  */
/* -------------------------------------------------------------------------- */

const MAGUNA_PRESETS = [
  {
    id: "chat",
    label: "Chat",
    prompt: "Summarize the release checklist in three bullets.",
    reply:
      "1. Verify local typecheck and Rust tests. 2. Push the v0.1.0 tag. 3. Confirm Windows, macOS, and Linux builds publish cleanly.",
  },
  {
    id: "translate",
    label: "Translate",
    prompt: "Private, simple, clean. Engineered in Switzerland.",
    reply: "Privat, einfach, sauber. Entwickelt in der Schweiz.",
  },
  {
    id: "qa",
    label: "Q&A",
    prompt: "Does Maguna require Python or Docker?",
    reply:
      "No. Maguna manages a standalone llama.cpp (llama-server) sidecar directly on your device.",
  },
  {
    id: "code",
    label: "Code",
    prompt: "Check scoped project root before reading a file.",
    reply:
      "resolve_scoped_path() canonicalizes the path and rejects any traversal outside attached project roots.",
  },
] as const;

const MAGUNA_EFFORTS = [
  { id: "direct", label: "Direct", speed: "58 tok/s", trace: null },
  {
    id: "low",
    label: "Low",
    speed: "44 tok/s",
    trace: "Checked local context and matched the active preset instructions.",
  },
  {
    id: "high",
    label: "High",
    speed: "31 tok/s",
    trace:
      "Evaluated constraints, verified hardware fit, and structured a concise response.",
  },
] as const;

function MagunaShowcase() {
  const [presetId, setPresetId] =
    React.useState<(typeof MAGUNA_PRESETS)[number]["id"]>("chat");
  const [effortId, setEffortId] =
    React.useState<(typeof MAGUNA_EFFORTS)[number]["id"]>("low");

  const activePreset =
    MAGUNA_PRESETS.find((p) => p.id === presetId) ?? MAGUNA_PRESETS[0];
  const activeEffort =
    MAGUNA_EFFORTS.find((e) => e.id === effortId) ?? MAGUNA_EFFORTS[1];

  return (
    <div className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
      {/* Header bar */}
      <div className="border-border flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
        <div className="flex items-center gap-2">
          <Cpu className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-xs font-medium">
            Qwen 3.5 · Q4_K_M
          </span>
        </div>
        <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-mono text-[10px]">
          On-device · {activeEffort.speed}
        </span>
      </div>

      {/* Controls: Presets + Reasoning effort */}
      <div className="border-border bg-muted/20 flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
        <div className="flex flex-wrap items-center gap-1">
          {MAGUNA_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setPresetId(preset.id)}
              aria-pressed={presetId === preset.id}
              className={cn(
                "rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors",
                presetId === preset.id
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {MAGUNA_EFFORTS.map((effort) => (
            <button
              key={effort.id}
              type="button"
              onClick={() => setEffortId(effort.id)}
              aria-pressed={effortId === effort.id}
              className={cn(
                "rounded px-1.5 py-0.5 font-mono text-[10px] transition-colors",
                effortId === effort.id
                  ? "bg-muted text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {effort.label}
            </button>
          ))}
        </div>
      </div>

      {/* Simulated conversation */}
      <div className="space-y-2.5 p-3">
        <div className="bg-muted/50 rounded-lg px-2.5 py-2 text-xs">
          <span className="text-muted-foreground mr-1.5 font-mono text-[10px] uppercase">
            You
          </span>
          <span className="text-foreground">{activePreset.prompt}</span>
        </div>

        {activeEffort.trace && (
          <div className="border-border bg-muted/25 text-muted-foreground flex items-start gap-1.5 rounded-md border border-dashed px-2.5 py-1.5 text-[11px]">
            <Sparkles className="mt-0.5 size-3 shrink-0" />
            <span>{activeEffort.trace}</span>
          </div>
        )}

        <div className="border-border bg-background rounded-lg border px-2.5 py-2 text-xs leading-relaxed">
          <span className="text-muted-foreground mr-1.5 font-mono text-[10px] uppercase">
            Maguna
          </span>
          <span className="text-foreground">{activePreset.reply}</span>
        </div>
      </div>

      <div className="border-border bg-muted/25 text-muted-foreground flex items-center justify-between border-t px-3 py-1.5 text-[10px]">
        <span>Switch presets or reasoning effort</span>
        <span className="font-mono">llama.cpp · local</span>
      </div>
    </div>
  );
}
