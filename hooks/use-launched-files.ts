"use client";

import * as React from "react";

import { toast } from "@/components/ui/sonner";
import { TOAST_DURATIONS } from "@/lib/constants";

/**
 * Receives files opened from the operating system ("Open with") when the tool
 * is installed. The accepted types are the manifest's `file_handlers`.
 */
export function useLaunchedFiles(onFiles: (files: File[]) => void): void {
  const handleFiles = React.useEffectEvent(onFiles);

  React.useEffect(() => {
    window.launchQueue?.setConsumer(({ files: handles }) => {
      if (handles.length === 0) return;
      Promise.all(handles.map((handle) => handle.getFile())).then(
        (files) => handleFiles(files),
        () =>
          toast.error("Could not open that file.", {
            duration: TOAST_DURATIONS.ERROR,
          })
      );
    });
  }, []);
}
