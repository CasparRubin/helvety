"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  PUBLIC_TOOL_SIDEBAR_PANEL_CLASS,
  PUBLIC_TOOL_SIDEBAR_WIDTH_CLASS,
} from "@/components/ui/public-tool-workspace";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CopyIcon,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  HighlighterIcon,
  Loader2Icon,
  SquareIcon,
  Trash2Icon,
  TypeIcon,
  WandSparklesIcon,
} from "lucide-react";
import * as React from "react";

import { ColorPicker } from "@/components/image-editor/color-picker";
import { STROKE_WIDTH_MIN } from "@/lib/image-editor/default-tool-sizes";
import { elementLabel } from "@/lib/image-editor/editor-reducer";
import { SLIDER_MAX_PX } from "@/lib/image-editor/editor-types";
import { formatFileSize } from "@/lib/image-editor/format-file-size";
import { RESIZE_TARGET_MIN_BYTES } from "@/lib/image-editor/resize-constants";
import {
  formatUserZoomPercent,
  USER_ZOOM_MAX,
  USER_ZOOM_MIN,
} from "@/lib/image-editor/stage-zoom";

import type {
  CropRect,
  EditorElement,
  EditorTool,
} from "@/lib/image-editor/editor-types";

/** Resize preview props passed when the Resize tool is active. */
export interface ResizeToolProperties {
  readonly currentBytes: number | null;
  readonly targetBytes: number;
  readonly resultBytes: number | null;
  readonly resultWidth: number | null;
  readonly resultHeight: number | null;
  readonly isBusy: boolean;
  readonly canDownload: boolean;
  readonly error: string | null;
  readonly onTargetBytesChange: (bytes: number) => void;
  readonly onDownload: () => void;
}

interface ImageEditorInspectorPanelProps {
  readonly hasImage: boolean;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly activeTool: EditorTool;
  readonly elements: EditorElement[];
  readonly selectedId: string | null;
  readonly crop: CropRect | null;
  readonly pendingCrop: CropRect | null;
  readonly userZoom: number;
  readonly toolColor: string;
  readonly toolStrokeWidth: number;
  readonly toolBlurRadius: number;
  readonly toolDimOpacity: number;
  readonly toolCornerRadius: number;
  readonly onSetUserZoom: (zoom: number) => void;
  readonly onFitToView: () => void;
  readonly onToolColorChange: (color: string) => void;
  readonly onToolStrokeWidthChange: (width: number) => void;
  readonly onToolBlurRadiusChange: (radius: number) => void;
  readonly onToolDimOpacityChange: (opacity: number) => void;
  readonly onToolCornerRadiusChange: (radius: number) => void;
  readonly onSelect: (id: string) => void;
  readonly onUpdate: (id: string, patch: Partial<EditorElement>) => void;
  readonly onToggleVisibility: (id: string) => void;
  readonly onDuplicate: (id: string) => void;
  readonly onDelete: (id: string) => void;
  readonly onReorder: (id: string, direction: "up" | "down") => void;
  readonly onApplyCrop: () => void;
  readonly onResetCrop: () => void;
  readonly resize?: ResizeToolProperties | null;
  readonly className?: string;
}

/** Label + slider + numeric input row (preserves precision while staying compact). */
function SliderNumericRow({
  id,
  label,
  value,
  min,
  sliderMax,
  step = 1,
  unit = "px",
  onChange,
}: {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly sliderMax: number;
  readonly step?: number;
  readonly unit?: string;
  readonly onChange: (value: number) => void;
}): React.JSX.Element {
  const sliderValue = Math.min(Math.max(value, min), sliderMax);
  const inputId = `${id}-input`;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <label htmlFor={inputId} className="text-muted-foreground font-medium">
          {label}
        </label>
        <div className="flex items-center gap-1">
          <Input
            id={inputId}
            type="number"
            min={min}
            step={step}
            value={value}
            onChange={(event) => {
              const next = Number(event.target.value);
              if (Number.isFinite(next) && next >= min) {
                onChange(next);
              }
            }}
            className="h-6 w-14 px-1.5 text-right font-mono text-[11px] tabular-nums"
            aria-label={`${label} value`}
          />
          <span className="text-muted-foreground font-mono text-[10px]">
            {unit}
          </span>
        </div>
      </div>
      <Slider
        id={id}
        min={min}
        max={sliderMax}
        step={step}
        value={sliderValue}
        onValueChange={(next) => onChange(next as number)}
        aria-label={label}
      />
    </div>
  );
}

function SliderPercentRow({
  id,
  label,
  valueText,
  min,
  max,
  step,
  value,
  disabled,
  onChange,
}: {
  readonly id: string;
  readonly label: string;
  readonly valueText: string;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly value: number;
  readonly disabled?: boolean;
  readonly onChange: (value: number) => void;
}): React.JSX.Element {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground font-medium">{label}</span>
        <span className="font-mono text-[11px] tabular-nums">{valueText}</span>
      </div>
      <Slider
        id={id}
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onValueChange={(next) => onChange(next as number)}
        aria-label={label}
      />
    </div>
  );
}

function contextHeading(context: EditorTool, isSelection: boolean): string {
  const labels: Record<EditorTool, string> = {
    select: "Canvas",
    text: "Text",
    arrow: "Arrow",
    border: "Border",
    highlight: "Highlight",
    blur: "Blur",
    crop: "Crop",
    resize: "Resize",
  };
  return isSelection ? `${labels[context]} Layer` : labels[context];
}

function elementSwatchColor(element: EditorElement): string | null {
  switch (element.type) {
    case "text":
      return element.fill;
    case "arrow":
    case "border":
      return element.stroke;
    case "highlight":
    case "blur":
      return null;
  }
}

function elementIcon(type: EditorElement["type"]): React.JSX.Element {
  switch (type) {
    case "text":
      return <TypeIcon className="text-muted-foreground size-3.5 shrink-0" />;
    case "arrow":
      return (
        <ArrowUpRightIcon className="text-muted-foreground size-3.5 shrink-0" />
      );
    case "border":
      return <SquareIcon className="text-muted-foreground size-3.5 shrink-0" />;
    case "highlight":
      return (
        <HighlighterIcon className="text-muted-foreground size-3.5 shrink-0" />
      );
    case "blur":
      return (
        <WandSparklesIcon className="text-muted-foreground size-3.5 shrink-0" />
      );
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

/** Unified right Inspector + Layers sidebar matching Helvety Screen Tools. */
export function ImageEditorInspectorPanel({
  hasImage,
  imageWidth,
  imageHeight,
  activeTool,
  elements,
  selectedId,
  crop,
  pendingCrop,
  userZoom,
  toolColor,
  toolStrokeWidth,
  toolBlurRadius,
  toolDimOpacity,
  toolCornerRadius,
  onSetUserZoom,
  onFitToView,
  onToolColorChange,
  onToolStrokeWidthChange,
  onToolBlurRadiusChange,
  onToolDimOpacityChange,
  onToolCornerRadiusChange,
  onSelect,
  onUpdate,
  onToggleVisibility,
  onDuplicate,
  onDelete,
  onReorder,
  onApplyCrop,
  onResetCrop,
  resize = null,
  className,
}: ImageEditorInspectorPanelProps): React.JSX.Element {
  const selected =
    elements.find((element) => element.id === selectedId) ?? null;
  const activeContext: EditorTool =
    activeTool === "select" && selected ? selected.type : activeTool;

  const isSelectionContext = activeTool === "select" && Boolean(selected);

  return (
    <div
      className={cn(
        "flex h-full max-h-full flex-col",
        PUBLIC_TOOL_SIDEBAR_WIDTH_CLASS,
        className
      )}
    >
      <div
        className={cn(
          PUBLIC_TOOL_SIDEBAR_PANEL_CLASS,
          "flex min-h-0 flex-1 flex-col overflow-y-auto p-0"
        )}
      >
        {/* Context Properties Section */}
        <section className="flex flex-col gap-3.5 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              {hasImage
                ? contextHeading(activeContext, isSelectionContext)
                : "Inspector"}
            </h2>
            {hasImage && isSelectionContext ? (
              <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 text-[10px] font-medium">
                Selected
              </span>
            ) : null}
          </div>

          {!hasImage ? (
            <p className="text-muted-foreground text-xs">
              Add an image to inspect tool settings and layers.
            </p>
          ) : null}

          {hasImage && activeContext === "select" ? (
            <div className="flex flex-col gap-3">
              <SliderPercentRow
                id="viewport-zoom"
                label="Viewport zoom"
                valueText={formatUserZoomPercent(userZoom)}
                min={USER_ZOOM_MIN}
                max={USER_ZOOM_MAX}
                step={0.1}
                value={userZoom}
                onChange={onSetUserZoom}
              />
              <Button variant="outline" size="xs" onClick={onFitToView}>
                Fit to view
              </Button>
              <div className="border-border/60 bg-muted/40 text-muted-foreground rounded-lg border px-3 py-2 text-xs">
                <div className="flex justify-between">
                  <span>Source</span>
                  <span className="text-foreground font-mono">
                    {imageWidth} × {imageHeight}
                  </span>
                </div>
                {crop ? (
                  <div className="mt-1 flex justify-between">
                    <span>Crop</span>
                    <span className="font-mono text-[#FF0066]">
                      {crop.width} × {crop.height}
                    </span>
                  </div>
                ) : null}
              </div>
              <p className="text-muted-foreground text-[11px] leading-relaxed">
                Click an annotation to select, use arrow keys to nudge, or press{" "}
                <kbd className="border-border rounded border px-1 py-0.5 font-mono text-[10px]">
                  Ctrl+Z
                </kbd>{" "}
                to undo.
              </p>
            </div>
          ) : null}

          {hasImage && activeContext === "text" ? (
            <div className="flex flex-col gap-3">
              {selected?.type === "text" ? (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="prop-text"
                      className="text-muted-foreground text-xs font-medium"
                    >
                      Text
                    </label>
                    <Input
                      id="prop-text"
                      value={selected.text}
                      onChange={(event) =>
                        onUpdate(selected.id, { text: event.target.value })
                      }
                      className="h-8 text-xs"
                    />
                  </div>
                  <SliderNumericRow
                    id="prop-font-size"
                    label="Font size"
                    value={selected.fontSize}
                    min={8}
                    sliderMax={128}
                    onChange={(fontSize) => onUpdate(selected.id, { fontSize })}
                  />
                  <ColorPicker
                    label="Text color"
                    value={selected.fill}
                    onChange={(fill) => onUpdate(selected.id, { fill })}
                  />
                </>
              ) : (
                <>
                  <ColorPicker
                    label="Text color"
                    value={toolColor}
                    onChange={onToolColorChange}
                  />
                  <p className="text-muted-foreground text-[11px]">
                    Click anywhere on the image to place a text annotation.
                  </p>
                </>
              )}
            </div>
          ) : null}

          {hasImage && activeContext === "arrow" ? (
            <div className="flex flex-col gap-3">
              <ColorPicker
                label="Color"
                value={selected?.type === "arrow" ? selected.stroke : toolColor}
                onChange={(color) => {
                  onToolColorChange(color);
                  if (selected?.type === "arrow") {
                    onUpdate(selected.id, { stroke: color });
                  }
                }}
              />
              <SliderNumericRow
                id="prop-arrow-stroke"
                label="Thickness"
                value={
                  selected?.type === "arrow"
                    ? selected.strokeWidth
                    : toolStrokeWidth
                }
                min={STROKE_WIDTH_MIN}
                sliderMax={SLIDER_MAX_PX}
                onChange={(strokeWidth) => {
                  onToolStrokeWidthChange(strokeWidth);
                  if (selected?.type === "arrow") {
                    onUpdate(selected.id, { strokeWidth });
                  }
                }}
              />
            </div>
          ) : null}

          {hasImage && activeContext === "border" ? (
            <div className="flex flex-col gap-3">
              <ColorPicker
                label="Stroke color"
                value={
                  selected?.type === "border" ? selected.stroke : toolColor
                }
                onChange={(color) => {
                  onToolColorChange(color);
                  if (selected?.type === "border") {
                    onUpdate(selected.id, { stroke: color });
                  }
                }}
              />
              <SliderNumericRow
                id="prop-border-stroke"
                label="Thickness"
                value={
                  selected?.type === "border"
                    ? selected.strokeWidth
                    : toolStrokeWidth
                }
                min={STROKE_WIDTH_MIN}
                sliderMax={SLIDER_MAX_PX}
                onChange={(strokeWidth) => {
                  onToolStrokeWidthChange(strokeWidth);
                  if (selected?.type === "border") {
                    onUpdate(selected.id, { strokeWidth });
                  }
                }}
              />
              <SliderNumericRow
                id="prop-border-radius"
                label="Corner radius"
                value={
                  selected?.type === "border"
                    ? (selected.cornerRadius ?? 0)
                    : toolCornerRadius
                }
                min={0}
                sliderMax={SLIDER_MAX_PX}
                onChange={(cornerRadius) => {
                  onToolCornerRadiusChange(cornerRadius);
                  if (selected?.type === "border") {
                    onUpdate(selected.id, { cornerRadius });
                  }
                }}
              />
              {selected?.type === "border" ? (
                <RectDimensionsInputs
                  width={selected.width}
                  height={selected.height}
                  onChangeWidth={(width) => onUpdate(selected.id, { width })}
                  onChangeHeight={(height) => onUpdate(selected.id, { height })}
                />
              ) : null}
            </div>
          ) : null}

          {hasImage && activeContext === "blur" ? (
            <div className="flex flex-col gap-3">
              <SliderNumericRow
                id="prop-blur-radius"
                label="Blur radius"
                value={
                  selected?.type === "blur"
                    ? selected.blurRadius
                    : toolBlurRadius
                }
                min={1}
                sliderMax={SLIDER_MAX_PX}
                onChange={(blurRadius) => {
                  onToolBlurRadiusChange(blurRadius);
                  if (selected?.type === "blur") {
                    onUpdate(selected.id, { blurRadius });
                  }
                }}
              />
              <SliderNumericRow
                id="prop-blur-corner"
                label="Corner radius"
                value={
                  selected?.type === "blur"
                    ? (selected.cornerRadius ?? 0)
                    : toolCornerRadius
                }
                min={0}
                sliderMax={SLIDER_MAX_PX}
                onChange={(cornerRadius) => {
                  onToolCornerRadiusChange(cornerRadius);
                  if (selected?.type === "blur") {
                    onUpdate(selected.id, { cornerRadius });
                  }
                }}
              />
              {selected?.type === "blur" ? (
                <RectDimensionsInputs
                  width={selected.width}
                  height={selected.height}
                  onChangeWidth={(width) => onUpdate(selected.id, { width })}
                  onChangeHeight={(height) => onUpdate(selected.id, { height })}
                />
              ) : null}
            </div>
          ) : null}

          {hasImage && activeContext === "highlight" ? (
            <div className="flex flex-col gap-3">
              <SliderPercentRow
                id="prop-dim-opacity"
                label="Dim strength"
                valueText={`${Math.round(
                  (selected?.type === "highlight"
                    ? selected.dimOpacity
                    : toolDimOpacity) * 100
                )}%`}
                min={0.1}
                max={0.9}
                step={0.05}
                value={
                  selected?.type === "highlight"
                    ? selected.dimOpacity
                    : toolDimOpacity
                }
                onChange={(dimOpacity) => {
                  onToolDimOpacityChange(dimOpacity);
                  if (selected?.type === "highlight") {
                    onUpdate(selected.id, { dimOpacity });
                  }
                }}
              />
              <SliderNumericRow
                id="prop-highlight-corner"
                label="Corner radius"
                value={
                  selected?.type === "highlight"
                    ? (selected.cornerRadius ?? 0)
                    : toolCornerRadius
                }
                min={0}
                sliderMax={SLIDER_MAX_PX}
                onChange={(cornerRadius) => {
                  onToolCornerRadiusChange(cornerRadius);
                  if (selected?.type === "highlight") {
                    onUpdate(selected.id, { cornerRadius });
                  }
                }}
              />
              {selected?.type === "highlight" ? (
                <RectDimensionsInputs
                  width={selected.width}
                  height={selected.height}
                  onChangeWidth={(width) => onUpdate(selected.id, { width })}
                  onChangeHeight={(height) => onUpdate(selected.id, { height })}
                />
              ) : null}
            </div>
          ) : null}

          {hasImage && activeContext === "crop" ? (
            <div className="flex flex-col gap-3">
              {pendingCrop ? (
                <div className="border-border/60 bg-muted/40 flex flex-col gap-1.5 rounded-lg border p-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Selection</span>
                    <span className="font-mono font-medium">
                      {Math.round(pendingCrop.width)} ×{" "}
                      {Math.round(pendingCrop.height)} px
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Origin</span>
                    <span className="text-muted-foreground font-mono">
                      ({Math.round(pendingCrop.x)}, {Math.round(pendingCrop.y)})
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground text-xs">
                  Drag on the image to define a crop area.
                </p>
              )}
              <div className="grid grid-cols-2 gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  disabled={!pendingCrop}
                  onClick={onApplyCrop}
                >
                  Apply Crop
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onResetCrop}
                >
                  Reset Crop
                </Button>
              </div>
            </div>
          ) : null}

          {hasImage && activeContext === "resize" && resize ? (
            <ResizeInspector resize={resize} />
          ) : null}
        </section>

        <div role="separator" className="bg-border h-px w-full shrink-0" />

        {/* Layers Section */}
        <section className="flex min-h-0 flex-1 flex-col gap-2 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              Layers
            </h2>
            <span className="text-muted-foreground font-mono text-[11px]">
              {elements.length}
            </span>
          </div>

          {!hasImage ? (
            <p className="text-muted-foreground text-xs">
              Add an image to see layers.
            </p>
          ) : elements.length === 0 ? (
            <div className="border-border/70 text-muted-foreground rounded-lg border border-dashed px-3 py-5 text-center text-xs">
              No annotations yet. Pick a tool above and drag on the canvas.
            </div>
          ) : (
            <ul className="flex flex-col gap-1">
              {[...elements].reverse().map((element, reverseIndex) => {
                const index = elements.length - 1 - reverseIndex;
                const isSelected = selectedId === element.id;
                const isVisible = element.visible !== false;
                const swatch = elementSwatchColor(element);
                return (
                  <li key={element.id}>
                    <div
                      data-active={isSelected}
                      className={cn(
                        "group flex items-center gap-1 rounded-lg border px-1.5 py-1 transition-colors",
                        isSelected
                          ? "border-border bg-muted/90"
                          : "hover:bg-muted/50 border-transparent",
                        !isVisible && "opacity-50"
                      )}
                    >
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={isVisible ? "Hide layer" : "Show layer"}
                        title={isVisible ? "Hide layer" : "Show layer"}
                        onClick={() => onToggleVisibility(element.id)}
                      >
                        {isVisible ? (
                          <EyeIcon className="text-muted-foreground size-3.5" />
                        ) : (
                          <EyeOffIcon className="text-muted-foreground size-3.5" />
                        )}
                      </Button>

                      <button
                        type="button"
                        className="flex min-w-0 flex-1 items-center gap-2 text-left text-xs"
                        onClick={() => onSelect(element.id)}
                      >
                        {swatch ? (
                          <span
                            className="border-border size-2.5 shrink-0 rounded-full border"
                            style={{ backgroundColor: swatch }}
                          />
                        ) : (
                          elementIcon(element.type)
                        )}
                        <span className="truncate font-medium">
                          {elementLabel(element)}
                        </span>
                      </button>

                      <div className="flex shrink-0 items-center gap-0.5 opacity-70 transition-opacity group-hover:opacity-100">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          aria-label="Move layer up"
                          disabled={index >= elements.length - 1}
                          onClick={() => onReorder(element.id, "up")}
                        >
                          <ChevronUpIcon className="size-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          aria-label="Move layer down"
                          disabled={index <= 0}
                          onClick={() => onReorder(element.id, "down")}
                        >
                          <ChevronDownIcon className="size-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          aria-label="Duplicate layer"
                          title="Duplicate (Ctrl+D)"
                          onClick={() => onDuplicate(element.id)}
                        >
                          <CopyIcon className="size-3" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          aria-label="Delete layer"
                          title="Delete (Del)"
                          onClick={() => onDelete(element.id)}
                        >
                          <Trash2Icon className="size-3.5" />
                        </Button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function RectDimensionsInputs({
  width,
  height,
  onChangeWidth,
  onChangeHeight,
}: {
  readonly width: number;
  readonly height: number;
  readonly onChangeWidth: (width: number) => void;
  readonly onChangeHeight: (height: number) => void;
}): React.JSX.Element {
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="flex items-center gap-1.5">
        <label
          htmlFor="prop-width"
          className="text-muted-foreground shrink-0 text-xs font-medium"
        >
          W
        </label>
        <Input
          id="prop-width"
          type="number"
          min={4}
          value={Math.round(width)}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (Number.isFinite(next)) {
              onChangeWidth(Math.max(4, next));
            }
          }}
          className="h-7 px-2 font-mono text-xs tabular-nums"
        />
      </div>
      <div className="flex items-center gap-1.5">
        <label
          htmlFor="prop-height"
          className="text-muted-foreground shrink-0 text-xs font-medium"
        >
          H
        </label>
        <Input
          id="prop-height"
          type="number"
          min={4}
          value={Math.round(height)}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (Number.isFinite(next)) {
              onChangeHeight(Math.max(4, next));
            }
          }}
          className="h-7 px-2 font-mono text-xs tabular-nums"
        />
      </div>
    </div>
  );
}

function ResizeInspector({
  resize,
}: {
  readonly resize: ResizeToolProperties;
}): React.JSX.Element {
  const sliderMax = Math.max(1, resize.currentBytes ?? RESIZE_TARGET_MIN_BYTES);
  const sliderMin = Math.min(RESIZE_TARGET_MIN_BYTES, sliderMax);
  const sliderValue = Math.min(
    Math.max(resize.targetBytes, sliderMin),
    sliderMax
  );
  const dimensionsLabel =
    resize.resultWidth !== null && resize.resultHeight !== null
      ? `${resize.resultWidth} × ${resize.resultHeight} px`
      : null;

  return (
    <div className="flex flex-col gap-3">
      <SliderPercentRow
        id="resize-target-size"
        label="Max file size"
        valueText={formatFileSize(sliderValue)}
        min={sliderMin}
        max={sliderMax}
        step={Math.max(1024, Math.floor((sliderMax - sliderMin) / 100))}
        value={sliderValue}
        disabled={resize.currentBytes === null}
        onChange={resize.onTargetBytesChange}
      />

      <div className="border-border/60 bg-muted/40 flex flex-col gap-1.5 rounded-lg border p-2.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Current</span>
          <span className="font-mono">
            {resize.currentBytes !== null
              ? formatFileSize(resize.currentBytes)
              : "…"}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Estimated</span>
          <span className="font-mono font-medium">
            {resize.resultBytes !== null
              ? formatFileSize(resize.resultBytes)
              : resize.isBusy
                ? "Measuring…"
                : "—"}
          </span>
        </div>
        {dimensionsLabel ? (
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Output</span>
            <span className="text-muted-foreground font-mono">
              {dimensionsLabel}
            </span>
          </div>
        ) : null}
      </div>

      {resize.error ? (
        <p className="text-destructive text-xs">{resize.error}</p>
      ) : null}

      <Button
        type="button"
        size="sm"
        className="w-full"
        disabled={!resize.canDownload || resize.isBusy}
        onClick={resize.onDownload}
        aria-label={
          resize.isBusy
            ? "Download resized image (processing)"
            : "Download resized image"
        }
      >
        {resize.isBusy ? (
          <Loader2Icon className="size-3.5 animate-spin" />
        ) : (
          <DownloadIcon className="size-3.5" />
        )}
        Download resized
      </Button>
    </div>
  );
}
