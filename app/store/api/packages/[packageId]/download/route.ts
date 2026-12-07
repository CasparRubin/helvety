import { NextResponse } from "next/server";

const PACKAGE_URLS: Record<string, string> = {
  "spo-explorer":
    "https://github.com/Helvety-by-Rubin/SharePoint-Online-Explorer/releases/latest/download/helvety-spo-explorer.sppkg",
};

/**
 * Compatibility redirect for public package download links.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ packageId: string }> }
) {
  const { packageId } = await context.params;
  const target = PACKAGE_URLS[packageId];

  if (!target) {
    return NextResponse.json({ error: "Package not found" }, { status: 404 });
  }

  return NextResponse.redirect(target, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
