import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
        404
      </p>
      <h1 className="text-foreground text-2xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="text-muted-foreground text-sm">
        The page you requested could not be found on helvety.com.
      </p>
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href="/" />}
        className="mt-2"
      >
        <ArrowLeft className="size-4" />
        Back to Home
      </Button>
    </div>
  );
}
