import type { Metadata } from "next";

import { HelvetyImageEditor } from "@/components/image-editor/helvety-image-editor";
import { IMAGE_FILE_SIZE_LIMIT_COPY, SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Helvety Image Editor",
  description: `Annotate PNG, JPEG, and WebP images directly in your browser with text, arrows, borders, highlights, blur, crop, and resize (${IMAGE_FILE_SIZE_LIMIT_COPY}). Edits stay on your device.`,
  alternates: {
    canonical: `${SITE_URL}/image-editor`,
  },
};

export default function ImageEditorPage() {
  return (
    <div className="flex h-[calc(100svh-3.5rem)] flex-col overflow-hidden">
      <HelvetyImageEditor />
    </div>
  );
}
