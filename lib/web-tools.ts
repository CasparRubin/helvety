/** Browser tools that can be installed as their own app. */
export const WEB_TOOLS = [
  { path: "/pdf", name: "PDF Tools", manifest: "/pdf.webmanifest" },
  {
    path: "/image-editor",
    name: "Image Editor",
    manifest: "/image-editor.webmanifest",
  },
] as const;

export type WebTool = (typeof WEB_TOOLS)[number];

/** Returns the tool that owns a pathname, if any. */
export function getWebTool(pathname: string): WebTool | undefined {
  return WEB_TOOLS.find(
    ({ path }) => pathname === path || pathname.startsWith(`${path}/`)
  );
}
