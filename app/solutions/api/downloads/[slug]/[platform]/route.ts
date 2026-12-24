import { NextResponse } from "next/server";

import { latestReleaseUrl, resolveLatestDownload } from "@/lib/latest-release";
import { getProductBySlug } from "@/lib/products";

/**
 * Sends the visitor to the installer in the newest GitHub release, so download
 * buttons never need a version. Falls back to the release page.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string; platform: string }> }
) {
  const { slug, platform } = await context.params;
  const product = getProductBySlug(slug);
  const download = product?.downloads?.find(
    (item) => item.platform === platform
  );

  if (!product || !download) {
    return NextResponse.json({ error: "Download not found" }, { status: 404 });
  }

  const url = await resolveLatestDownload(product, download);
  return NextResponse.redirect(url ?? latestReleaseUrl(product), {
    headers: {
      // Shared for a minute, so a new release shows up almost immediately.
      "Cache-Control": url
        ? "public, max-age=0, s-maxage=60"
        : "no-store, max-age=0",
    },
  });
}
