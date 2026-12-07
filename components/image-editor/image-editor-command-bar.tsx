"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { CommandBar, CommandBarSpacer } from "@/components/ui/command-bar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  CropIcon,
  DownloadIcon,
  EllipsisVerticalIcon,
  HighlighterIcon,
  Loader2Icon,
  Maximize2Icon,
  MinusIcon,
  MousePointer2Icon,
  PanelRightIcon,
  PlusIcon,
  Redo2Icon,
  ScalingIcon,
  SlidersHorizontalIcon,
  SquareIcon,
  Trash2Icon,
  TypeIcon,
  Undo2Icon,
  UploadIcon,
  WandSparklesIcon,
} from "lucide-react";
import * as React from "react";

import {
  formatUserZoomPercent,
  USER_ZOOM_MAX,
  USER_ZOOM_MIN,
} from "@/lib/image-editor/stage-zoom";

import type { EditorTool, ExportFormat } from "@/lib/image-editor/editor-types";

/** Props for {@link ImageEditorCommandBar}. */
interface ImageEditorCommandBarProps {
  readonly hasImage: boolean;
  readonly activeTool: EditorTool;
  readonly hasCrop: boolean;
  readonly canUndo: boolean;
  readonly canRedo: boolean;
  readonly isExporting: boolean;
  readonly userZoom: number;
  readonly onOpenImage: () => void;
  readonly onReplaceImage: () => void;
  readonly onSetTool: (tool: EditorTool) => void;
  readonly onUndo: () => void;
  readonly onRedo: () => void;
  readonly onExport: (format: ExportFormat) => void;
  readonly onClear: () => void;
  readonly onOpenInspector: () => void;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
  readonly onFitToView: () => void;
}

interface ToolDefinition {
  readonly tool: EditorTool;
  readonly label: string;
  readonly shortcut: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly group: "draw" | "transform";
}

const TOOL_BUTTONS: readonly ToolDefinition[] = [
  {
    tool: "select",
    label: "Select",
    shortcut: "V",
    icon: MousePointer2Icon,
    group: "draw",
  },
  {
    tool: "text",
    label: "Text",
    shortcut: "T",
    icon: TypeIcon,
    group: "draw",
  },
  {
    tool: "arrow",
    label: "Arrow",
    shortcut: "A",
    icon: ArrowUpRightIcon,
    group: "draw",
  },
  {
    tool: "border",
    label: "Border",
    shortcut: "B",
    icon: SquareIcon,
    group: "draw",
  },
  {
    tool: "highlight",
    label: "Highlight",
    shortcut: "H",
    icon: HighlighterIcon,
    group: "draw",
  },
  {
    tool: "blur",
    label: "Blur",
    shortcut: "U",
    icon: WandSparklesIcon,
    group: "draw",
  },
  {
    tool: "crop",
    label: "Crop",
    shortcut: "C",
    icon: CropIcon,
    group: "transform",
  },
  {
    tool: "resize",
    label: "Resize",
    shortcut: "R",
    icon: ScalingIcon,
    group: "transform",
  },
];

/** Compact grouped zoom pill matching Screen Tools. */
function ZoomPill({
  userZoom,
  onZoomIn,
  onZoomOut,
  onFitToView,
  className,
}: {
  readonly userZoom: number;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
  readonly onFitToView: () => void;
  readonly className?: string;
}): React.JSX.Element {
  return (
    <div
      className={`border-border/80 bg-background/60 items-center gap-0.5 rounded-lg border p-0.5 ${className ?? "flex"}`}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        onClick={onZoomOut}
        disabled={userZoom <= USER_ZOOM_MIN}
        aria-label="Zoom out"
        title="Zoom out (Ctrl + Scroll)"
      >
        <MinusIcon className="size-3.5" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="xs"
        onClick={onFitToView}
        className="min-w-12 font-mono text-xs tabular-nums"
        title="Fit to view (Ctrl+0)"
      >
        {formatUserZoomPercent(userZoom)}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        onClick={onZoomIn}
        disabled={userZoom >= USER_ZOOM_MAX}
        aria-label="Zoom in"
        title="Zoom in (Ctrl + Scroll)"
      >
        <PlusIcon className="size-3.5" />
      </Button>
    </div>
  );
}

/** Main command bar: image picker, draw/transform tools, zoom, undo/redo, export, clear. */
export function ImageEditorCommandBar({
  hasImage,
  activeTool,
  hasCrop,
  canUndo,
  canRedo,
  isExporting,
  userZoom,
  onOpenImage,
  onReplaceImage,
  onSetTool,
  onUndo,
  onRedo,
  onExport,
  onClear,
  onOpenInspector,
  onZoomIn,
  onZoomOut,
  onFitToView,
}: ImageEditorCommandBarProps): React.JSX.Element {
  const [showClearDialog, setShowClearDialog] = React.useState(false);
  const addButtonLabel = hasImage ? "Replace" : "Add Image";
  const drawTools = TOOL_BUTTONS.filter((item) => item.group === "draw");
  const transformTools = TOOL_BUTTONS.filter(
    (item) => item.group === "transform"
  );

  return (
    <CommandBar>
      <Button
        type="button"
        size="sm"
        variant={hasImage ? "outline" : "default"}
        className="shrink-0"
        onClick={hasImage ? onReplaceImage : onOpenImage}
        aria-label={hasImage ? "Replace image" : "Add Image"}
      >
        <UploadIcon className="size-3.5 shrink-0" data-icon="inline-start" />
        <span className="sr-only min-[400px]:not-sr-only">
          {addButtonLabel}
        </span>
      </Button>

      {hasImage ? (
        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
          <div
            role="separator"
            aria-orientation="vertical"
            className="bg-border mx-1 h-5 w-px shrink-0"
          />

          <div className="flex items-center gap-0.5">
            {drawTools.map((item) => {
              const ToolIcon = item.icon;
              const active = activeTool === item.tool;
              return (
                <Button
                  key={item.tool}
                  type="button"
                  size="sm"
                  variant={active ? "secondary" : "ghost"}
                  aria-pressed={active}
                  title={`${item.label} (${item.shortcut})`}
                  className={
                    active
                      ? "bg-primary/15 text-foreground ring-border hover:bg-primary/20 shrink-0 ring-1"
                      : "text-muted-foreground hover:text-foreground shrink-0"
                  }
                  onClick={() => onSetTool(item.tool)}
                >
                  <ToolIcon className="size-3.5" data-icon="inline-start" />
                  <span className="sr-only xl:not-sr-only">{item.label}</span>
                </Button>
              );
            })}
          </div>

          <div
            role="separator"
            aria-orientation="vertical"
            className="bg-border mx-1 h-5 w-px shrink-0"
          />

          <div className="flex items-center gap-0.5">
            {transformTools.map((item) => {
              const ToolIcon = item.icon;
              const active = activeTool === item.tool;
              const showDot = item.tool === "crop" && hasCrop;
              return (
                <Button
                  key={item.tool}
                  type="button"
                  size="sm"
                  variant={active ? "secondary" : "ghost"}
                  aria-pressed={active}
                  title={`${item.label} (${item.shortcut})`}
                  className={
                    active
                      ? "bg-primary/15 text-foreground ring-border hover:bg-primary/20 relative shrink-0 ring-1"
                      : "text-muted-foreground hover:text-foreground relative shrink-0"
                  }
                  onClick={() => onSetTool(item.tool)}
                >
                  <ToolIcon className="size-3.5" data-icon="inline-start" />
                  <span className="sr-only xl:not-sr-only">{item.label}</span>
                  {showDot ? (
                    <span className="ml-1 inline-block size-1.5 rounded-full bg-[#FF0066]" />
                  ) : null}
                </Button>
              );
            })}
          </div>
        </div>
      ) : (
        <CommandBarSpacer />
      )}

      {hasImage ? (
        <div className="flex shrink-0 items-center gap-1.5">
          <ZoomPill
            userZoom={userZoom}
            onZoomIn={onZoomIn}
            onZoomOut={onZoomOut}
            onFitToView={onFitToView}
            className="hidden md:flex"
          />

          <div
            role="separator"
            aria-orientation="vertical"
            className="bg-border mx-0.5 hidden h-5 w-px shrink-0 md:block"
          />

          <div className="flex items-center gap-0.5">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Undo"
              title="Undo (Ctrl+Z)"
              disabled={!canUndo}
              onClick={onUndo}
            >
              <Undo2Icon className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Redo"
              title="Redo (Ctrl+Y / Ctrl+Shift+Z)"
              disabled={!canRedo}
              onClick={onRedo}
            >
              <Redo2Icon className="size-4" />
            </Button>
          </div>

          <div
            role="separator"
            aria-orientation="vertical"
            className="bg-border mx-0.5 hidden h-5 w-px shrink-0 md:block"
          />

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  size="sm"
                  disabled={isExporting}
                  aria-label={
                    isExporting ? "Export image (processing)" : "Export image"
                  }
                />
              }
            >
              {isExporting ? (
                <Loader2Icon className="size-3.5 animate-spin" />
              ) : (
                <DownloadIcon className="size-3.5" />
              )}
              <span className="sr-only min-[400px]:not-sr-only">
                {isExporting ? "Processing..." : "Export"}
              </span>
              <ChevronDownIcon className="size-3.5 opacity-70" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onExport("png")}>
                Export PNG
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onExport("jpeg")}>
                Export JPEG
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="lg:hidden"
            onClick={onOpenInspector}
            aria-label="Inspector & Layers"
            title="Inspector & Layers"
          >
            <PanelRightIcon className="size-4" />
          </Button>

          <Popover>
            <PopoverTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="md:hidden"
                  aria-label="View settings"
                />
              }
            >
              <SlidersHorizontalIcon className="size-4" />
            </PopoverTrigger>
            <PopoverContent align="end" className="w-60 space-y-3">
              <div className="space-y-2">
                <Label>Zoom</Label>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={onZoomOut}
                    disabled={userZoom <= USER_ZOOM_MIN}
                    aria-label="Zoom out"
                  >
                    <MinusIcon className="size-4" />
                  </Button>
                  <span className="text-muted-foreground flex-1 text-center font-mono text-xs tabular-nums">
                    {formatUserZoomPercent(userZoom)}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={onZoomIn}
                    disabled={userZoom >= USER_ZOOM_MAX}
                    aria-label="Zoom in"
                  >
                    <PlusIcon className="size-4" />
                  </Button>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={onFitToView}
                  aria-label="Fit to view"
                >
                  <Maximize2Icon className="size-3.5" />
                  Fit to view
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
            <AlertDialogTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="text-muted-foreground hover:text-destructive hidden md:inline-flex"
                  aria-label="Clear annotations"
                  title="Clear all annotations"
                />
              }
            >
              <Trash2Icon className="size-4" />
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear Annotations?</AlertDialogTitle>
                <AlertDialogDescription>
                  This removes all layers and crop settings. The image stays
                  loaded (you can undo with Ctrl+Z).
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => {
                    onClear();
                    setShowClearDialog(false);
                  }}
                >
                  Clear Annotations
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="md:hidden"
                />
              }
            >
              <EllipsisVerticalIcon className="size-4" />
              <span className="sr-only">More actions</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => setShowClearDialog(true)}
                variant="destructive"
              >
                <Trash2Icon className="mr-2 size-4" />
                <span>Clear Annotations</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : null}
    </CommandBar>
  );
}
