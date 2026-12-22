import type { Metadata } from "next";

import { HelvetyImageEditor } from "@/components/image-editor/helvety-image-editor";
import { IMAGE_FILE_SIZE_LIMIT_COPY } from "@/lib/config";
import { getProductBySlug } from "@/lib/products";
import {
  buildPageMetadata,
  buildWebToolJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

const IMAGE_EDITOR_DESCRIPTION = `Annotate PNG, JPEG, and WebP images directly in your browser with text, arrows, borders, highlights, blur, crop, and resize (${IMAGE_FILE_SIZE_LIMIT_COPY}). Edits stay on your device.`;

export const metadata: Metadata = buildPageMetadata({
  title: "Image Editor",
  description: IMAGE_EDITOR_DESCRIPTION,
  path: "/image-editor",
  manifest: "/image-editor.webmanifest",
});

export default function ImageEditorPage() {
  const product = getProductBySlug("helvety-image-editor");
  const jsonLd = serializeJsonLd(
    buildWebToolJsonLd({
      name: "Image Editor",
      path: "/image-editor",
      description: IMAGE_EDITOR_DESCRIPTION,
      featureList: product?.features ?? [],
    })
  );

  return (
    <div className="flex h-[calc(100svh-3.5rem)] flex-col overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <h1 className="sr-only">Image Editor</h1>
      <HelvetyImageEditor />
    </div>
  );
}
