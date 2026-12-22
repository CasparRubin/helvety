"use client";

import { useDragDrop } from "@/hooks/use-drag-drop";
import { useLaunchedFiles } from "@/hooks/use-launched-files";
import { PDF_WORKSPACE_LIMITS_COPY } from "@/lib/config";
import {
  ToolCanvas,
  ToolDropZone,
  ToolSidebar,
  ToolWorkspace,
} from "@/components/tool-workspace";
import * as React from "react";

import { PdfCommandBar } from "@/components/pdf/pdf-command-bar";
import { PdfOverviewPanel } from "@/components/pdf/pdf-overview-panel";
import { PdfPageGrid } from "@/components/pdf/pdf-page-grid";
import { useColumns } from "@/hooks/pdf/use-columns";
import { useErrorHandler } from "@/hooks/pdf/use-error-handler";
import { useImageBitmapMemory } from "@/hooks/pdf/use-imagebitmap-memory";
import { usePdfFiles } from "@/hooks/pdf/use-pdf-files";
import { usePdfPageState } from "@/hooks/pdf/use-pdf-page-state";
import { usePdfProcessing } from "@/hooks/pdf/use-pdf-processing";

/**
 * Main PDF Tools component.
 *
 * Provides an interface for managing PDF files and images:
 * - Upload and validate files (PDFs and images)
 * - Reorder, delete, and rotate pages
 * - Extract individual pages
 * - Merge all pages into a single PDF
 *
 * For supported PDF/image operations, file content processing happens client-side.
 * Available at no cost (up to 100MB per file, 20 open files, 200 pages per file) and no login required.
 *
 * @returns The PDF Tools workspace
 */
export function HelvetyPdf(): React.JSX.Element {
  // Custom hooks
  const [columns, handleColumnsChange] = useColumns();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // PDF files management
  const {
    pdfFiles,
    unifiedPages,
    pageOrder,
    setPageOrder,
    validateAndAddFiles: validateAndAddFilesBase,
    removeFile,
    clearAll: clearAllFiles,
    getCachedPdf,
  } = usePdfFiles();

  // Error handling
  const errorHandler = useErrorHandler();

  // Page state management (deletions, rotations, statistics)
  const pageState = usePdfPageState(pageOrder);

  // PDF processing
  const pdfProcessing = usePdfProcessing({
    pdfFiles,
    unifiedPages,
    pageOrder,
    deletedPages: pageState.deletedPages,
    pageRotations: pageState.pageRotations,
    getCachedPdf,
    onError: errorHandler.setError,
  });

  const isProcessing = pdfProcessing.isProcessing;

  // Drag and drop
  const dragDrop = useDragDrop();

  // ImageBitmap memory monitoring and cleanup
  useImageBitmapMemory();

  // Extract stable error setter to avoid unnecessary re-renders
  const setError = errorHandler.setError;

  // File input handler
  const handleFileInput = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      const files: FileList | null = e.target.files;
      if (files && files.length > 0) {
        void validateAndAddFilesBase(files, setError);
      }
      // Reset input so same file can be selected again
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    [validateAndAddFilesBase, setError]
  );

  // Wrapper for drag drop file handling
  const handleDropWithFiles = React.useCallback(
    (files: FileList): void => {
      void validateAndAddFilesBase(files, setError);
    },
    [validateAndAddFilesBase, setError]
  );

  // Files opened from the operating system in the installed app
  useLaunchedFiles((files) => void validateAndAddFilesBase(files, setError));

  // File removal with state cleanup
  const handleRemoveFile = React.useCallback(
    (fileId: string): void => {
      removeFile(fileId);
      // Reset all page-related state when files change
      pageState.resetAll(setError);
    },
    [removeFile, pageState, setError]
  );

  // Clear all with state cleanup
  const handleClearAll = React.useCallback((): void => {
    clearAllFiles();
    pageState.resetAll(setError);
  }, [clearAllFiles, pageState, setError]);

  // Page deletion toggle (wrapped for consistency)
  const handleToggleDelete = React.useCallback(
    (unifiedPageNumber: number): void => {
      pageState.toggleDelete(unifiedPageNumber, pageOrder.length, setError);
    },
    [pageState, pageOrder.length, setError]
  );

  // Page rotation (wrapped for consistency)
  const handleRotatePage = React.useCallback(
    (unifiedPageNumber: number, angle: number): void => {
      pageState.rotatePage(unifiedPageNumber, angle, setError);
    },
    [pageState, setError]
  );

  // Reset rotation (wrapped for consistency)
  const handleResetRotation = React.useCallback(
    (unifiedPageNumber: number): void => {
      pageState.resetRotation(unifiedPageNumber, setError);
    },
    [pageState, setError]
  );

  const openFilePicker = React.useCallback((): void => {
    fileInputRef.current?.click();
  }, []);

  const [panelOpen, setPanelOpen] = React.useState(false);
  const hasFiles = pdfFiles.length > 0;

  return (
    <div className="flex h-full min-h-0 flex-col">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,image/*"
        multiple
        onChange={handleFileInput}
        className="hidden"
        aria-label="Upload PDF files or images"
      />

      <PdfCommandBar
        fileCount={pdfFiles.length}
        onAddFiles={openFilePicker}
        onDownload={pdfProcessing.downloadMerged}
        onClearAll={handleClearAll}
        onOpenPanel={() => setPanelOpen(true)}
        isProcessing={isProcessing}
      />

      <ToolWorkspace
        label="PDF Tools workspace"
        onDragEnter={dragDrop.handleDragEnter}
        onDragOver={dragDrop.handleDragOver}
        onDragLeave={dragDrop.handleDragLeave}
        onDrop={(e) => dragDrop.handleDrop(e, handleDropWithFiles)}
      >
        <ToolCanvas isDragging={dragDrop.isDragging}>
          {hasFiles && unifiedPages.length > 0 ? (
            <PdfPageGrid
              pdfFiles={pdfFiles}
              unifiedPages={unifiedPages}
              pageOrder={pageOrder}
              deletedPages={pageState.deletedPages}
              pageRotations={pageState.pageRotations}
              onReorder={setPageOrder}
              onToggleDelete={handleToggleDelete}
              onRotate={handleRotatePage}
              onResetRotation={handleResetRotation}
              onExtract={pdfProcessing.extractPage}
              isProcessing={isProcessing}
              columns={columns}
            />
          ) : (
            <ToolDropZone
              descriptionId="pdf-drop-description"
              title="Drag and drop PDFs or images here"
              addTarget="your files"
              limits={`PDFs and images, ${PDF_WORKSPACE_LIMITS_COPY}`}
              isDragging={dragDrop.isDragging}
              onBrowse={openFilePicker}
            />
          )}
        </ToolCanvas>

        <ToolSidebar
          label="Overview and Files"
          mobileOpen={panelOpen}
          onMobileOpenChange={setPanelOpen}
        >
          <PdfOverviewPanel
            pdfFiles={pdfFiles}
            totalPages={pageOrder.length}
            deletedCount={pageState.deletedCount}
            rotatedCount={pageState.rotatedCount}
            onRemoveFile={handleRemoveFile}
            columns={columns}
            onColumnsChange={handleColumnsChange}
          />
        </ToolSidebar>
      </ToolWorkspace>
    </div>
  );
}
