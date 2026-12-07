import type { Metadata } from "next";

import { HelvetyPdf } from "@/components/pdf/helvety-pdf";
import { PDF_WORKSPACE_LIMITS_COPY, SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Helvety PDF",
  description: `Reorder, merge, rotate, extract, or add images to a PDF directly in your browser (${PDF_WORKSPACE_LIMITS_COPY}). Files stay on your device.`,
  alternates: {
    canonical: `${SITE_URL}/pdf`,
  },
};

export default function PdfPage() {
  return (
    <div className="flex h-[calc(100svh-3.5rem)] flex-col overflow-hidden">
      <HelvetyPdf />
    </div>
  );
}
