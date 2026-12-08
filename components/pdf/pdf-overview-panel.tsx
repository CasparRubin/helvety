"use client";

import {
  ToolPanelCount,
  ToolPanelHint,
  ToolPanelSection,
  ToolPanelSeparator,
  ToolStatList,
  ToolStatRow,
} from "@/components/tool-workspace";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { Trash2Icon } from "lucide-react";
import * as React from "react";

import { BREAKPOINTS, COLUMNS } from "@/lib/pdf/constants";
import { addOklchAlpha } from "@/lib/pdf/pdf-colors";

import type { PdfFile } from "@/lib/pdf/types";

/** Props for the PdfOverviewPanel component */
interface PdfOverviewPanelProps {
  readonly pdfFiles: ReadonlyArray<PdfFile>;
  readonly totalPages: number;
  readonly deletedCount: number;
  readonly rotatedCount: number;
  readonly onRemoveFile: (fileId: string) => void;
  readonly columns?: number;
  readonly onColumnsChange?: (columns: number) => void;
}

/**
 * PDF sidebar sections (overview + files), rendered inside `ToolSidebar`.
 * Actions (add files, download, clear all) are handled by the command bar.
 */
function PdfOverviewPanelComponent({
  pdfFiles,
  totalPages,
  deletedCount,
  rotatedCount,
  onRemoveFile,
  columns,
  onColumnsChange,
}: PdfOverviewPanelProps): React.JSX.Element {
  const [showColumnSelector, setShowColumnSelector] = React.useState(false);
  const hasFiles = pdfFiles.length > 0;

  // Detect screen width for column selector visibility
  React.useEffect(() => {
    const checkScreenWidth = (): void => {
      setShowColumnSelector(window.innerWidth >= BREAKPOINTS.MULTI_COLUMN);
    };

    // Check on mount
    checkScreenWidth();

    // Listen for resize events
    window.addEventListener("resize", checkScreenWidth);
    return () => window.removeEventListener("resize", checkScreenWidth);
  }, []);

  return (
    <>
      <ToolPanelSection title="Overview">
        {!hasFiles ? (
          <ToolPanelHint>
            Add PDFs or images to see page statistics and display options.
          </ToolPanelHint>
        ) : (
          <>
            <ToolStatList>
              <ToolStatRow label="Pages" value={totalPages} />
              <ToolStatRow label="Files" value={pdfFiles.length} />
              {deletedCount > 0 ? (
                <ToolStatRow
                  label="Deleted"
                  value={deletedCount}
                  valueClassName="text-destructive"
                />
              ) : null}
              {rotatedCount > 0 ? (
                <ToolStatRow label="Rotated" value={rotatedCount} />
              ) : null}
            </ToolStatList>

            {showColumnSelector && columns !== undefined && onColumnsChange ? (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="column-selector"
                  className="text-muted-foreground text-xs font-medium"
                >
                  Pages per row
                </label>
                <NativeSelect
                  id="column-selector"
                  value={columns}
                  onChange={(event) => {
                    const parsed = Number.parseInt(event.target.value, 10);
                    onColumnsChange(
                      Number.isNaN(parsed) ? COLUMNS.DEFAULT_LARGE : parsed
                    );
                  }}
                >
                  {Array.from(
                    { length: COLUMNS.MAX - COLUMNS.MIN + 1 },
                    (_, index) => {
                      const value = COLUMNS.MIN + index;
                      return (
                        <option key={value} value={value}>
                          {value} {value === 1 ? "page" : "pages"}
                        </option>
                      );
                    }
                  )}
                </NativeSelect>
              </div>
            ) : null}
          </>
        )}
      </ToolPanelSection>

      <ToolPanelSeparator />

      <ToolPanelSection
        title="Files"
        meta={<ToolPanelCount>{pdfFiles.length}</ToolPanelCount>}
        grow
      >
        {!hasFiles ? (
          <ToolPanelHint>Add PDFs or images to see files.</ToolPanelHint>
        ) : (
          <ul className="flex flex-col gap-1">
            {pdfFiles.map((file) => (
              <li key={file.id}>
                <div
                  className="group border-border flex items-center gap-2 rounded-lg border px-2 py-1.5"
                  style={{
                    backgroundColor: addOklchAlpha(file.color, 0.15),
                  }}
                >
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: file.color }}
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="truncate font-medium" title={file.file.name}>
                      {file.file.name}
                    </p>
                    <p className="text-muted-foreground">
                      {file.pageCount} {file.pageCount === 1 ? "page" : "pages"}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    className="shrink-0 opacity-70 transition-opacity group-hover:opacity-100"
                    onClick={() => onRemoveFile(file.id)}
                    aria-label={`Remove ${file.file.name}`}
                    title="Remove file"
                  >
                    <Trash2Icon className="size-3.5" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </ToolPanelSection>
    </>
  );
}

// Memoize with default shallow comparison to avoid stale renders from custom comparators.
export const PdfOverviewPanel = React.memo(PdfOverviewPanelComponent);
