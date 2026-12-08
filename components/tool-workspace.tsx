"use client";

/**
 * Shared layout for the browser tools (PDF Tools, Image Editor).
 *
 * Every tool renders the same shell so switching between them never shifts
 * spacing, borders, or typography:
 *
 *   <ToolWorkspace>              row below the command bar (drag-and-drop target)
 *     <ToolCanvas>               scrollable canvas
 *       <ToolDropZone />         empty state (dashed border, upload copy)
 *     </ToolCanvas>
 *     <ToolSidebar>              right-hand panel (desktop) + Sheet (mobile)
 *       <ToolPanelSection />     uppercase heading, optional meta, content
 *       <ToolPanelSeparator />
 *     </ToolSidebar>
 *   </ToolWorkspace>
 *
 * Change layout here, never in a single tool.
 */

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { UploadIcon } from "lucide-react";
import * as React from "react";

/** Copy shared by every tool's empty state. */
export const TOOL_PRIVACY_COPY =
  "Processed locally in your browser. No server upload. No account.";

/* -------------------------------------------------------------------------- */
/* Workspace row                                                              */
/* -------------------------------------------------------------------------- */

/** Drag-and-drop handlers, as returned by `useDragDrop`. */
interface ToolDropHandlers {
  readonly onDragEnter?: React.DragEventHandler<HTMLDivElement>;
  readonly onDragOver?: React.DragEventHandler<HTMLDivElement>;
  readonly onDragLeave?: React.DragEventHandler<HTMLDivElement>;
  readonly onDrop?: React.DragEventHandler<HTMLDivElement>;
}

interface ToolWorkspaceProps extends ToolDropHandlers {
  /** Accessible name of the workspace region, e.g. "PDF Tools workspace". */
  readonly label: string;
  readonly children: React.ReactNode;
}

/** Canvas + sidebar row; fills the height left below the command bar. */
export function ToolWorkspace({
  label,
  children,
  ...dropHandlers
}: ToolWorkspaceProps): React.JSX.Element {
  return (
    <div
      role="region"
      aria-label={label}
      className="mx-auto flex min-h-0 w-full max-w-[2000px] flex-1 flex-col gap-4 overflow-hidden px-4 py-4 sm:px-6 lg:flex-row"
      {...dropHandlers}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Canvas                                                                     */
/* -------------------------------------------------------------------------- */

interface ToolCanvasProps {
  /** Highlights the canvas while files are dragged over the workspace. */
  readonly isDragging?: boolean;
  /** Ref to the scroll container (used for fit-to-view and wheel zoom). */
  readonly ref?: React.Ref<HTMLDivElement>;
  readonly children: React.ReactNode;
}

/** Scrollable canvas with identical padding, border and gutter in every tool. */
export function ToolCanvas({
  isDragging = false,
  ref,
  children,
}: ToolCanvasProps): React.JSX.Element {
  return (
    <div className="relative flex h-full max-h-full min-h-0 min-w-0 flex-1 flex-col">
      <div
        ref={ref}
        className={cn(
          "flex min-h-0 flex-1 flex-col overflow-auto rounded-xl border p-6 transition-colors",
          "[scrollbar-gutter:stable_both-edges]",
          isDragging
            ? "border-primary bg-primary/5"
            : "bg-muted/30 border-border"
        )}
      >
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Empty state                                                                */
/* -------------------------------------------------------------------------- */

interface ToolDropZoneProps {
  /** Id for the screen-reader description (must be unique on the page). */
  readonly descriptionId: string;
  /** Main line, e.g. "Drag and drop an image here". */
  readonly title: string;
  /** What to add, e.g. "your image" or "your files". */
  readonly addTarget: string;
  /** Supported formats and limits, e.g. "PNG, JPEG, or WebP, up to 25 MB". */
  readonly limits: string;
  readonly isDragging?: boolean;
  /** Opens the file picker. */
  readonly onBrowse: () => void;
}

/** Click-or-drop empty state shown inside `ToolCanvas` before any file is loaded. */
export function ToolDropZone({
  descriptionId,
  title,
  addTarget,
  limits,
  isDragging = false,
  onBrowse,
}: ToolDropZoneProps): React.JSX.Element {
  return (
    <section
      role="button"
      tabIndex={0}
      aria-label={`${title}. Click to select a file.`}
      aria-describedby={descriptionId}
      className={cn(
        "relative flex min-h-full w-full flex-1 cursor-pointer flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed p-12 text-center transition-colors",
        "focus-visible:ring-ring/50 outline-none focus-visible:ring-3",
        isDragging ? "border-primary bg-primary/5" : "border-border"
      )}
      onClick={onBrowse}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onBrowse();
        }
      }}
    >
      <UploadIcon className="text-muted-foreground size-12" aria-hidden />
      <div className="flex flex-col gap-1">
        <h2 className="text-sm font-medium">{title}</h2>
        <p className="text-muted-foreground text-xs">
          Or click to browse, or use the command bar above to add {addTarget}.
        </p>
      </div>
      <div className="text-muted-foreground flex flex-col gap-1 text-xs">
        <p>{TOOL_PRIVACY_COPY}</p>
        <p>{limits}.</p>
      </div>
      <span id={descriptionId} className="sr-only">
        {title}, click to select a file, or use the command bar above to add{" "}
        {addTarget}. {limits}.
      </span>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Sidebar                                                                    */
/* -------------------------------------------------------------------------- */

interface ToolPanelProps {
  readonly className?: string;
  readonly children: React.ReactNode;
}

/** Card that holds the sidebar sections (used on desktop and in the mobile sheet). */
export function ToolPanel({
  className,
  children,
}: ToolPanelProps): React.JSX.Element {
  return (
    <div
      className={cn(
        "bg-card border-border flex min-h-0 flex-1 flex-col overflow-y-auto rounded-xl border shadow-xs",
        className
      )}
    >
      {children}
    </div>
  );
}

interface ToolSidebarProps {
  /** Accessible name and mobile sheet title, e.g. "Inspector and Layers". */
  readonly label: string;
  /** Mobile sheet state; the sheet is opened from the command bar. */
  readonly mobileOpen: boolean;
  readonly onMobileOpenChange: (open: boolean) => void;
  /** Sections; rendered once for desktop and once inside the mobile sheet. */
  readonly children: React.ReactNode;
}

/** Fixed-width right panel on `lg+`, slide-over sheet below `lg`. */
export function ToolSidebar({
  label,
  mobileOpen,
  onMobileOpenChange,
  children,
}: ToolSidebarProps): React.JSX.Element {
  return (
    <>
      <aside
        aria-label={label}
        className="hidden h-full max-h-full w-80 shrink-0 flex-col lg:flex"
      >
        <ToolPanel>{children}</ToolPanel>
      </aside>

      <Sheet open={mobileOpen} onOpenChange={onMobileOpenChange}>
        <SheetContent side="right" className="w-80 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>{label}</SheetTitle>
          </SheetHeader>
          <ToolPanel className="rounded-none border-0 shadow-none">
            {children}
          </ToolPanel>
        </SheetContent>
      </Sheet>
    </>
  );
}

interface ToolPanelSectionProps {
  readonly title: React.ReactNode;
  /** Right-aligned detail next to the heading (count, badge). */
  readonly meta?: React.ReactNode;
  /** Let the section take the remaining panel height (e.g. lists). */
  readonly grow?: boolean;
  readonly children?: React.ReactNode;
}

/** Sidebar section with the shared uppercase heading. */
export function ToolPanelSection({
  title,
  meta,
  grow = false,
  children,
}: ToolPanelSectionProps): React.JSX.Element {
  return (
    <section
      className={cn("flex flex-col gap-3 p-4", grow && "min-h-0 flex-1")}
    >
      <div className="flex min-h-5 items-center justify-between gap-2">
        <h2 className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
          {title}
        </h2>
        {meta}
      </div>
      {children}
    </section>
  );
}

/** Hairline between sidebar sections. */
export function ToolPanelSeparator(): React.JSX.Element {
  return <div role="separator" className="bg-border h-px w-full shrink-0" />;
}

/** Numeric/neutral meta shown next to a section heading. */
export function ToolPanelCount({
  children,
}: {
  readonly children: React.ReactNode;
}): React.JSX.Element {
  return (
    <span className="text-muted-foreground font-mono text-[11px] tabular-nums">
      {children}
    </span>
  );
}

/** Placeholder line shown before a file is loaded. */
export function ToolPanelHint({
  children,
}: {
  readonly children: React.ReactNode;
}): React.JSX.Element {
  return <p className="text-muted-foreground text-xs">{children}</p>;
}

/** Dashed empty-list notice (file loaded, but nothing in the list yet). */
export function ToolPanelEmpty({
  children,
}: {
  readonly children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div className="border-border/70 text-muted-foreground rounded-lg border border-dashed px-3 py-5 text-center text-xs">
      {children}
    </div>
  );
}

/** Bordered key/value box (dimensions, statistics, file sizes). */
export function ToolStatList({
  children,
}: {
  readonly children: React.ReactNode;
}): React.JSX.Element {
  return (
    <dl className="border-border/60 bg-muted/40 flex flex-col gap-1.5 rounded-lg border px-3 py-2.5 text-xs">
      {children}
    </dl>
  );
}

/** One row of a `ToolStatList`. */
export function ToolStatRow({
  label,
  value,
  valueClassName,
}: {
  readonly label: React.ReactNode;
  readonly value: React.ReactNode;
  readonly valueClassName?: string;
}): React.JSX.Element {
  return (
    <div className="flex items-center justify-between gap-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={cn("font-mono font-medium tabular-nums", valueClassName)}>
        {value}
      </dd>
    </div>
  );
}
