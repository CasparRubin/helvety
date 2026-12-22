"use client";

import { MonitorDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { useInstallApp } from "@/hooks/use-install-app";
import { TOAST_DURATIONS } from "@/lib/constants";
import type { WebTool } from "@/lib/web-tools";

/** Offers to install the current tool; renders nothing where unsupported. */
export function InstallAppButton({ tool }: { readonly tool: WebTool }) {
  const { canInstall, install } = useInstallApp(tool);

  if (!canInstall) return null;

  const handleInstall = async () => {
    try {
      await install();
    } catch (error) {
      // The user closed the dialog.
      if (error instanceof DOMException && error.name === "AbortError") return;
      toast.error(`Could not install ${tool.name}.`, {
        duration: TOAST_DURATIONS.ERROR,
      });
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={() => void handleInstall()}
      aria-label={`Install ${tool.name} as an app`}
      title={`Install ${tool.name} as an app`}
    >
      <MonitorDownIcon className="size-4" />
      <span className="hidden sm:inline">Install app</span>
    </Button>
  );
}
