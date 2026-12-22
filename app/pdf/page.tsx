import type { Metadata } from "next";

import { HelvetyPdf } from "@/components/pdf/helvety-pdf";
import { PDF_WORKSPACE_LIMITS_COPY } from "@/lib/config";
import { getProductBySlug } from "@/lib/products";
import {
  buildPageMetadata,
  buildWebToolJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

const PDF_DESCRIPTION = `Reorder, merge, rotate, extract, or add images to a PDF directly in your browser (${PDF_WORKSPACE_LIMITS_COPY}). Files stay on your device.`;

export const metadata: Metadata = buildPageMetadata({
  title: "PDF Tools",
  description: PDF_DESCRIPTION,
  path: "/pdf",
  manifest: "/pdf.webmanifest",
});

export default function PdfPage() {
  const product = getProductBySlug("helvety-pdf");
  const jsonLd = serializeJsonLd(
    buildWebToolJsonLd({
      name: "PDF Tools",
      path: "/pdf",
      description: PDF_DESCRIPTION,
      featureList: product?.features ?? [],
    })
  );

  return (
    <div className="flex h-[calc(100svh-3.5rem)] flex-col overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <h1 className="sr-only">PDF Tools</h1>
      <HelvetyPdf />
    </div>
  );
}
