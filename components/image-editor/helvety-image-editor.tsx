"use client";

import {
  clampOutputDimensions,
  getCanvasExportLimitsCached,
} from "@/lib/canvas-export-limits";
import { TOAST_DURATIONS } from "@/lib/constants";
import { downloadBlob } from "@/lib/file-download";
import { useDragDrop } from "@/hooks/use-drag-drop";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { toast } from "@/components/ui/sonner";
import { UploadIcon } from "lucide-react";
import * as React from "react";

import { EditorCanvas } from "@/components/image-editor/editor/editor-canvas";
import { ImageEditorCommandBar } from "@/components/image-editor/image-editor-command-bar";
import { ImageEditorInspectorPanel } from "@/components/image-editor/image-editor-inspector-panel";
import { useEditorKeyboard } from "@/hooks/image-editor/use-editor-keyboard";
import { useEditorState } from "@/hooks/image-editor/use-editor-state";
import { useResizePreview } from "@/hooks/image-editor/use-resize-preview";
import { useSourceImage } from "@/hooks/image-editor/use-source-image";
import { useStageFit } from "@/hooks/image-editor/use-stage-fit";
import { getDefaultToolSizes } from "@/lib/image-editor/default-tool-sizes";
import {
  DEFAULT_BLUR_RADIUS,
  DEFAULT_CORNER_RADIUS,
  DEFAULT_DIM_OPACITY,
  DEFAULT_STROKE,
} from "@/lib/image-editor/editor-types";
import {
  createDownloadName,
  createResizedDownloadName,
  imageValidationMessage,
  validateImageFile,
} from "@/lib/image-editor/image-validation";
import { clampUserZoom, USER_ZOOM_STEP } from "@/lib/image-editor/stage-zoom";

import type {
  CropRect,
  EditorElement,
  ExportFormat,
} from "@/lib/image-editor/editor-types";

/** Filename limits for downloaded images. */
const EXPORT_FILENAME_LIMITS = {
  maxLength: 120,
  defaultName: "image-edited.png",
} as const;

/** Filename limits for resized images. */
const RESIZED_FILENAME_LIMITS = {
  maxLength: 120,
  defaultName: "image-resized.jpg",
} as const;

/** Main image editor workspace. */
export function HelvetyImageEditor(): React.JSX.Element {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const canvasContainerRef = React.useRef<HTMLDivElement>(null);
  const { source, loadFile } = useSourceImage();
  const {
    state,
    canUndo,
    canRedo,
    undo,
    redo,
    dispatch,
    setTool,
    select,
    setCrop,
    resetAnnotations,
    clearHistory,
  } = useEditorState();
  const [isExporting, setIsExporting] = React.useState(false);
  const [inspectorOpen, setInspectorOpen] = React.useState(false);
  const [pendingCrop, setPendingCrop] = React.useState<CropRect | null>(null);
  const [userZoom, setUserZoom] = React.useState(1);
  const [toolColor, setToolColor] = React.useState(DEFAULT_STROKE);
  const [toolStrokeWidth, setToolStrokeWidth] = React.useState(5);
  const [toolBlurRadius, setToolBlurRadius] =
    React.useState(DEFAULT_BLUR_RADIUS);
  const [toolDimOpacity, setToolDimOpacity] =
    React.useState(DEFAULT_DIM_OPACITY);
  const [toolCornerRadius, setToolCornerRadius] = React.useState(
    DEFAULT_CORNER_RADIUS
  );

  const handleToolDimOpacityChange = React.useCallback(
    (dimOpacity: number) => {
      setToolDimOpacity(dimOpacity);
      if (state.activeTool === "highlight") {
        dispatch({ type: "SYNC_HIGHLIGHT_DIM", dimOpacity });
      }
    },
    [dispatch, state.activeTool]
  );

  const logicalWidth = source ? (state.crop?.width ?? source.naturalWidth) : 0;
  const logicalHeight = source
    ? (state.crop?.height ?? source.naturalHeight)
    : 0;
  const fitScale = useStageFit(canvasContainerRef, logicalWidth, logicalHeight);
  const displayScale = fitScale * userZoom;

  const resetCanvasView = React.useCallback(() => {
    setUserZoom(1);
    const container = canvasContainerRef.current;
    if (container) {
      container.scrollTop = 0;
      container.scrollLeft = 0;
    }
  }, []);

  const openFilePicker = React.useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFiles = React.useCallback(
    async (files: FileList | File[]) => {
      const file = files[0];
      if (!file) return;

      const validation = validateImageFile(file);
      if (!validation.ok && validation.error) {
        toast.error(imageValidationMessage(validation.error), {
          duration: TOAST_DURATIONS.ERROR,
        });
        return;
      }

      try {
        await loadFile(file);
        clearHistory();
        setPendingCrop(null);
        setUserZoom(1);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        toast.error("Could not load that image.", {
          duration: TOAST_DURATIONS.ERROR,
        });
      }
    },
    [clearHistory, loadFile]
  );

  const dragDrop = useDragDrop();

  const handleDropWithFiles = React.useCallback(
    (files: FileList) => {
      void handleFiles(files);
    },
    [handleFiles]
  );

  const handleReplaceImage = React.useCallback(() => {
    openFilePicker();
  }, [openFilePicker]);

  const resizePreview = useResizePreview({
    enabled: Boolean(source) && state.activeTool === "resize",
    sourceImage: source?.image ?? null,
    naturalWidth: source?.naturalWidth ?? 0,
    naturalHeight: source?.naturalHeight ?? 0,
    state,
  });

  const handleExport = React.useCallback(
    async (format: ExportFormat) => {
      if (!source) return;
      setIsExporting(true);
      try {
        const limits = await getCanvasExportLimitsCached();
        const targetWidth = state.crop?.width ?? source.naturalWidth;
        const targetHeight = state.crop?.height ?? source.naturalHeight;
        const clamped = clampOutputDimensions(
          targetWidth,
          targetHeight,
          limits
        );
        if (clamped.clamped) {
          toast.info("Output size limited by your browser.", {
            duration: TOAST_DURATIONS.INFO,
          });
        }

        const { exportEditedImage } =
          await import("@/lib/image-editor/export-image");
        const blob = await exportEditedImage(source.image, state, format, {
          maxWidth: clamped.width,
          maxHeight: clamped.height,
        });
        downloadBlob(
          blob,
          createDownloadName(source.file.name, format),
          EXPORT_FILENAME_LIMITS
        );
        toast.success("Image exported.", {
          duration: TOAST_DURATIONS.SUCCESS,
        });
      } catch {
        toast.error("Export failed.", { duration: TOAST_DURATIONS.ERROR });
      } finally {
        setIsExporting(false);
      }
    },
    [source, state]
  );

  const handleDownloadResized = React.useCallback(() => {
    if (!source || !resizePreview.resultBlob) return;
    downloadBlob(
      resizePreview.resultBlob,
      createResizedDownloadName(source.file.name),
      RESIZED_FILENAME_LIMITS
    );
    toast.success("Resized image downloaded.", {
      duration: TOAST_DURATIONS.SUCCESS,
    });
  }, [source, resizePreview.resultBlob]);

  const handleApplyCrop = React.useCallback(() => {
    if (!pendingCrop || !source) return;

    // Clamp the draft to the image so crops cannot create blank margins.
    const x = Math.max(0, Math.min(pendingCrop.x, source.naturalWidth - 1));
    const y = Math.max(0, Math.min(pendingCrop.y, source.naturalHeight - 1));
    const width = Math.min(pendingCrop.width, source.naturalWidth - x);
    const height = Math.min(pendingCrop.height, source.naturalHeight - y);
    if (width < 1 || height < 1) return;

    setCrop({ x, y, width, height });
    setTool("select");
    resetCanvasView();
  }, [pendingCrop, resetCanvasView, setCrop, setTool, source]);

  const handleClearAnnotations = React.useCallback(() => {
    resetAnnotations();
    setPendingCrop(null);
  }, [resetAnnotations]);

  const handleUpdateElement = React.useCallback(
    (id: string, patch: Partial<EditorElement>) => {
      dispatch({ type: "UPDATE_ELEMENT", id, patch });
      const dimOpacity = (patch as { dimOpacity?: number }).dimOpacity;
      if (dimOpacity !== undefined) {
        setToolDimOpacity(dimOpacity);
      }
    },
    [dispatch]
  );

  const handleResetCrop = React.useCallback(() => {
    setCrop(null);
    setPendingCrop(null);
  }, [setCrop]);

  const handleZoomIn = React.useCallback(() => {
    setUserZoom((current) => clampUserZoom(current + USER_ZOOM_STEP));
  }, []);

  const handleZoomOut = React.useCallback(() => {
    setUserZoom((current) => clampUserZoom(current - USER_ZOOM_STEP));
  }, []);

  const handleDuplicateSelected = React.useCallback(() => {
    if (state.selectedId) {
      dispatch({ type: "DUPLICATE_ELEMENT", id: state.selectedId });
    }
  }, [dispatch, state.selectedId]);

  const handleNudgeSelected = React.useCallback(
    (dx: number, dy: number) => {
      if (state.selectedId) {
        dispatch({ type: "NUDGE_ELEMENT", id: state.selectedId, dx, dy });
      }
    },
    [dispatch, state.selectedId]
  );

  useEditorKeyboard({
    enabled: Boolean(source),
    onDelete: () => {
      if (state.selectedId) {
        dispatch({ type: "DELETE_ELEMENT", id: state.selectedId });
      }
    },
    onEscape: () => {
      if (state.selectedId) {
        select(null);
        return;
      }
      if (state.activeTool !== "select") {
        setTool("select");
      }
    },
    onUndo: undo,
    onRedo: redo,
    onDuplicate: handleDuplicateSelected,
    onFitToView: resetCanvasView,
    onSelectTool: setTool,
    onNudge: handleNudgeSelected,
  });

  React.useEffect(() => {
    if (!source) return;
    const defaults = getDefaultToolSizes(
      source.naturalWidth,
      source.naturalHeight
    );
    setToolStrokeWidth(defaults.strokeWidth);
  }, [source]);

  React.useEffect(() => {
    if (state.activeTool === "crop" && source && !pendingCrop) {
      setPendingCrop(
        state.crop ?? {
          x: 0,
          y: 0,
          width: source.naturalWidth,
          height: source.naturalHeight,
        }
      );
    }
  }, [state.activeTool, state.crop, source, pendingCrop]);

  React.useEffect(() => {
    if (!source) return;
    requestAnimationFrame(() => {
      resetCanvasView();
    });
  }, [source, logicalWidth, logicalHeight, resetCanvasView]);

  React.useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container || !source) return;

    const handleWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      setUserZoom((current) =>
        clampUserZoom(
          current + (event.deltaY < 0 ? USER_ZOOM_STEP : -USER_ZOOM_STEP)
        )
      );
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [source]);

  const resizeProps =
    state.activeTool === "resize"
      ? {
          currentBytes: resizePreview.currentBytes,
          targetBytes: resizePreview.targetBytes,
          resultBytes: resizePreview.resultBytes,
          resultWidth: resizePreview.resultWidth,
          resultHeight: resizePreview.resultHeight,
          isBusy:
            resizePreview.isBuildingComposite || resizePreview.isCompressing,
          canDownload: Boolean(resizePreview.resultBlob),
          error: resizePreview.error,
          onTargetBytesChange: resizePreview.setTargetBytes,
          onDownload: handleDownloadResized,
        }
      : null;

  const inspectorProps = {
    hasImage: Boolean(source),
    imageWidth: source?.naturalWidth ?? 0,
    imageHeight: source?.naturalHeight ?? 0,
    activeTool: state.activeTool,
    elements: state.elements,
    selectedId: state.selectedId,
    crop: state.crop,
    pendingCrop,
    userZoom,
    toolColor,
    toolStrokeWidth,
    toolBlurRadius,
    toolDimOpacity,
    toolCornerRadius,
    onSetUserZoom: (zoom: number) => setUserZoom(clampUserZoom(zoom)),
    onFitToView: resetCanvasView,
    onToolColorChange: setToolColor,
    onToolStrokeWidthChange: setToolStrokeWidth,
    onToolBlurRadiusChange: setToolBlurRadius,
    onToolDimOpacityChange: handleToolDimOpacityChange,
    onToolCornerRadiusChange: setToolCornerRadius,
    onSelect: select,
    onUpdate: handleUpdateElement,
    onToggleVisibility: (id: string) =>
      dispatch({ type: "TOGGLE_VISIBILITY", id }),
    onDuplicate: (id: string) => dispatch({ type: "DUPLICATE_ELEMENT", id }),
    onDelete: (id: string) => dispatch({ type: "DELETE_ELEMENT", id }),
    onReorder: (id: string, direction: "up" | "down") =>
      dispatch({ type: "REORDER_ELEMENT", id, direction }),
    onApplyCrop: handleApplyCrop,
    onResetCrop: handleResetCrop,
    resize: resizeProps,
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        aria-label="Upload image"
        aria-describedby="image-editor-drop-description"
        onChange={(event) => {
          const files = event.target.files;
          if (files) void handleFiles(files);
          event.target.value = "";
        }}
      />

      <ImageEditorCommandBar
        hasImage={Boolean(source)}
        activeTool={state.activeTool}
        hasCrop={Boolean(state.crop)}
        canUndo={canUndo}
        canRedo={canRedo}
        isExporting={isExporting}
        userZoom={userZoom}
        onOpenImage={openFilePicker}
        onReplaceImage={handleReplaceImage}
        onSetTool={setTool}
        onUndo={undo}
        onRedo={redo}
        onExport={(format) => void handleExport(format)}
        onClear={handleClearAnnotations}
        onOpenInspector={() => setInspectorOpen(true)}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitToView={resetCanvasView}
      />

      <div
        className={cn(
          "mx-auto min-h-0 w-full max-w-[2000px] flex-1 overflow-hidden",
          "flex flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row"
        )}
        onDragEnter={dragDrop.handleDragEnter}
        onDragOver={dragDrop.handleDragOver}
        onDragLeave={dragDrop.handleDragLeave}
        onDrop={(event) => dragDrop.handleDrop(event, handleDropWithFiles)}
        role="region"
        aria-label="Image editor workspace"
      >
        <div
          className={cn(
            "flex min-w-0 flex-1 flex-col",
            "h-full max-h-full min-h-0",
            "relative"
          )}
        >
          <div
            ref={canvasContainerRef}
            className={cn(
              "bg-muted/30 border-border/50 flex min-h-0 flex-1 [scrollbar-gutter:stable] flex-col overflow-auto rounded-xl border p-6",
              dragDrop.isDragging && "border-primary bg-primary/5"
            )}
          >
            {source ? (
              <div className="flex min-h-full items-center justify-center">
                <EditorCanvas
                  sourceImage={source.image}
                  imageWidth={source.naturalWidth}
                  imageHeight={source.naturalHeight}
                  state={state}
                  dispatch={dispatch}
                  displayScale={displayScale}
                  toolColor={toolColor}
                  toolStrokeWidth={toolStrokeWidth}
                  toolBlurRadius={toolBlurRadius}
                  toolDimOpacity={toolDimOpacity}
                  toolCornerRadius={toolCornerRadius}
                  pendingCrop={pendingCrop}
                  onCropDraftChange={setPendingCrop}
                />
              </div>
            ) : (
              <section
                className={cn(
                  "relative min-h-full w-full rounded-lg transition-colors",
                  dragDrop.isDragging
                    ? "border-primary bg-primary/5 border-2 border-dashed"
                    : "border-border cursor-pointer border-2 border-dashed"
                )}
                role="button"
                tabIndex={0}
                aria-label="File drop zone. Click to select an image."
                aria-live="polite"
                aria-describedby="image-editor-drop-description"
                onClick={openFilePicker}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openFilePicker();
                  }
                }}
              >
                <span id="image-editor-drop-description" className="sr-only">
                  Drag and drop an image here, click to select a file, or use
                  the command bar above to add your image. PNG, JPEG, or WebP up
                  to 25 MB.
                </span>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-12 text-center">
                  <UploadIcon
                    className="text-muted-foreground h-12 w-12"
                    aria-hidden="true"
                  />
                  <div>
                    <p
                      className="text-sm font-medium"
                      role="heading"
                      aria-level={2}
                    >
                      Drag and drop an image here
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      Or use the command bar above to add your image
                    </p>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    Processed locally in your browser. No server upload. No
                    account.
                  </p>
                  <p className="text-muted-foreground text-xs">
                    PNG, JPEG, or WebP up to 25 MB.
                  </p>
                </div>
              </section>
            )}
          </div>
        </div>

        <aside
          aria-label="Image editor inspector and layers"
          className="hidden shrink-0 lg:block"
        >
          <ImageEditorInspectorPanel {...inspectorProps} className="h-full" />
        </aside>
      </div>

      <Sheet open={inspectorOpen} onOpenChange={setInspectorOpen}>
        <SheetContent side="right" className="w-80 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Inspector and Layers</SheetTitle>
          </SheetHeader>
          <ImageEditorInspectorPanel {...inspectorProps} className="w-full" />
        </SheetContent>
      </Sheet>
    </div>
  );
}
