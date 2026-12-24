import { PlatformIcon } from "@/components/solutions/platform-icons";
import { Button } from "@/components/ui/button";
import { latestReleaseUrl } from "@/lib/latest-release";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

/** One button per operating system; each downloads the newest release. */
export function DownloadButtons({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  if (!product.downloads) return null;
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {product.downloads.map((download) => (
          <Button
            key={download.platform}
            size="lg"
            className="px-4"
            nativeButton={false}
            render={
              // A plain link: next/link would prefetch the download.
              <a
                href={`/solutions/api/downloads/${product.slug}/${download.platform}`}
                rel="nofollow"
              />
            }
          >
            <PlatformIcon id={download.platform} className="size-4" />
            Download for {download.label}
          </Button>
        ))}
      </div>
      <p className="text-muted-foreground text-sm">
        Always the latest version. {product.downloadNote}{" "}
        <a
          href={latestReleaseUrl(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground underline underline-offset-4"
        >
          Release notes and other files
        </a>
      </p>
    </div>
  );
}
