"use client";

import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
        Error
      </p>
      <h1 className="text-foreground text-2xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="text-muted-foreground text-sm">
        An unexpected error occurred while rendering this page.
      </p>
      <Button onClick={reset} variant="outline" className="mt-2">
        <RotateCcw className="size-4" />
        Try again
      </Button>
    </div>
  );
}
