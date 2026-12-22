import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { ACCEPTED_IMAGE_MIME_TYPES } from "./image-editor/image-validation";
import { getWebTool, WEB_TOOLS } from "./web-tools";

interface Manifest {
  id: string;
  start_url: string;
  scope?: string;
  icons: { src: string; sizes: string; purpose: string }[];
  file_handlers?: { action: string; accept: Record<string, string[]> }[];
}

const publicFile = (url: string) => path.join(process.cwd(), "public", url);
const readManifest = (url: string): Manifest =>
  JSON.parse(readFileSync(publicFile(url), "utf8"));

/** Reads the pixel size from a PNG header. */
function pngSize(url: string): string {
  const png = readFileSync(publicFile(url));
  return `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
}

describe("installable web tools", () => {
  it("resolves the tool for a pathname", () => {
    expect(getWebTool("/pdf")?.name).toBe("PDF Tools");
    expect(getWebTool("/image-editor/")?.name).toBe("Image Editor");
    expect(getWebTool("/pdf-guide")).toBeUndefined();
    expect(getWebTool("/")).toBeUndefined();
  });

  it.each(["/manifest.json", ...WEB_TOOLS.map((tool) => tool.manifest)])(
    "%s declares the icons Chromium requires at their real size",
    (url) => {
      const { icons } = readManifest(url);
      const anySizes = icons
        .filter((icon) => icon.purpose === "any")
        .map((icon) => icon.sizes);
      expect(anySizes).toEqual(["192x192", "512x512"]);
      for (const icon of icons) {
        expect(existsSync(publicFile(icon.src))).toBe(true);
        expect(pngSize(icon.src)).toBe(icon.sizes);
      }
    }
  );

  it.each(WEB_TOOLS)("$name installs as its own app", (tool) => {
    const manifest = readManifest(tool.manifest);
    expect(manifest.id).toBe(tool.path);
    expect(manifest.start_url).toBe(tool.path);
    expect(manifest.scope).toBe(tool.path);
    expect(manifest.file_handlers?.[0]?.action).toBe(tool.path);
  });

  it("registers the Image Editor for exactly the types it can open", () => {
    const [handler] =
      readManifest("/image-editor.webmanifest").file_handlers ?? [];
    expect(Object.keys(handler?.accept ?? {})).toEqual([
      ...ACCEPTED_IMAGE_MIME_TYPES,
    ]);
  });
});
