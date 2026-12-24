import type { Product, ProductDownload } from "@/lib/products";

const TIMEOUT_MS = 5000;

/** GitHub page of the newest release, which lists every file. */
export function latestReleaseUrl(product: Pick<Product, "githubUrl">): string {
  return `${product.githubUrl}/releases/latest`;
}

/**
 * Direct URL of a download in the newest GitHub release, or null when GitHub
 * cannot be reached or the release has no such file.
 *
 * Reads the redirect of the public release page instead of the GitHub API,
 * whose anonymous rate limit is shared by everyone on the same host.
 */
export async function resolveLatestDownload(
  product: Pick<Product, "githubUrl">,
  download: Pick<ProductDownload, "file">
): Promise<string | null> {
  try {
    const release = await head(latestReleaseUrl(product));
    const tag = release.headers
      .get("location")
      ?.match(/\/releases\/tag\/(v?(\d[\w.-]*))$/);
    if (!tag?.[1] || !tag[2]) return null;

    const file = download.file.replace("{version}", tag[2]);
    const url = `${product.githubUrl}/releases/download/${tag[1]}/${file}`;
    const asset = await head(url);
    return asset.status < 400 ? url : null;
  } catch {
    return null;
  }
}

function head(url: string): Promise<Response> {
  return fetch(url, {
    method: "HEAD",
    redirect: "manual",
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}
