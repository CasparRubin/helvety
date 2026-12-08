"use client";

/**
 * PDF command bar: pinned below the navbar for the PDF app.
 * Mirrors the Image Editor command bar layout: add/replace on the left,
 * primary download on the right, then panel toggle (below lg) and clear.
 */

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
import {
  DownloadIcon,
  EllipsisVerticalIcon,
  Loader2Icon,
  PanelRightIcon,
  Trash2Icon,
  UploadIcon,
} from "lucide-react";
import * as React from "react";

/** Props for the PdfCommandBar component. */
interface PdfCommandBarProps {
  /** Number of loaded PDF files */
  readonly fileCount: number;
  /** Callback to open the file picker */
  readonly onAddFiles: () => void;
  /** Callback to download the merged PDF */
  readonly onDownload: () => void;
  /** Callback to clear all files */
  readonly onClearAll: () => void;
  /** Opens the sidebar sheet below the lg breakpoint */
  readonly onOpenPanel: () => void;
  /** Whether a PDF processing operation is in progress */
  readonly isProcessing: boolean;
}

/** Renders the PDF command bar. */
export function PdfCommandBar({
  fileCount,
  onAddFiles,
  onDownload,
  onClearAll,
  onOpenPanel,
  isProcessing,
}: PdfCommandBarProps): React.JSX.Element {
  const hasFiles = fileCount > 0;
  const addButtonLabel = hasFiles ? "Add More" : "Add Files";
  const [showClearDialog, setShowClearDialog] = React.useState(false);

  return (
    <CommandBar>
      <Button
        type="button"
        size="sm"
        variant={hasFiles ? "outline" : "default"}
        className="shrink-0"
        onClick={onAddFiles}
        disabled={isProcessing}
        aria-label={addButtonLabel}
      >
        <UploadIcon className="size-3.5 shrink-0" data-icon="inline-start" />
        <span className="sr-only min-[400px]:not-sr-only">
          {addButtonLabel}
        </span>
      </Button>

      <CommandBarSpacer />

      {hasFiles ? (
        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            type="button"
            size="sm"
            onClick={onDownload}
            disabled={isProcessing}
            aria-label={
              isProcessing ? "Download PDF (processing)" : "Download PDF"
            }
          >
            {isProcessing ? (
              <Loader2Icon
                className="size-3.5 animate-spin"
                data-icon="inline-start"
              />
            ) : (
              <DownloadIcon className="size-3.5" data-icon="inline-start" />
            )}
            <span className="sr-only min-[400px]:not-sr-only">
              {isProcessing ? "Processing…" : "Download PDF"}
            </span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="lg:hidden"
            onClick={onOpenPanel}
            aria-label="Overview & Files"
            title="Overview & Files"
          >
            <PanelRightIcon className="size-4" />
          </Button>

          <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
            <AlertDialogTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  disabled={isProcessing}
                  className="text-muted-foreground hover:text-destructive hidden md:inline-flex"
                  aria-label="Clear all files"
                  title="Clear all files"
                />
              }
            >
              <Trash2Icon className="size-4" />
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear All Files?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will remove all files and pages from the canvas. This
                  action is permanent and cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => {
                    onClearAll();
                    setShowClearDialog(false);
                  }}
                >
                  Clear All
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
                disabled={isProcessing}
                onClick={() => setShowClearDialog(true)}
                variant="destructive"
              >
                <Trash2Icon className="mr-2 size-4" />
                <span>Clear All</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : null}
    </CommandBar>
  );
}
