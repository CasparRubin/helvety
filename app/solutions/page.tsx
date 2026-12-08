import type { Metadata } from "next";

import { ProductCatalog } from "@/components/solutions/product-catalog";
import { SwissDivider } from "@/components/ui/swiss-divider";
import { COMPANY } from "@/lib/config";
import { getAllProducts } from "@/lib/products";
import {
  buildPageMetadata,
  buildProductCatalogJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Solutions",
  description: `Open-source desktop apps, browser tools, and extensions by ${COMPANY.name}. ${COMPANY.closingLine}`,
  path: "/solutions",
});

export default function SolutionsPage() {
  const products = getAllProducts();
  const catalogJsonLd = serializeJsonLd(buildProductCatalogJsonLd(products));

  return (
    <div className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: catalogJsonLd }}
      />
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="bg-swiss-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_85%_at_20%_30%,#000_30%,transparent_100%)]"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl space-y-2">
            <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
              Free &amp; open source
            </p>
            <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
              Solutions
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed">
              Free, open-source software built in Switzerland. Every browser
              tool runs locally on your device, and every repository is
              published on GitHub under {COMPANY.licenseShort}.
            </p>
          </div>
        </div>
      </section>

      <SwissDivider accent />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <ProductCatalog products={products} />
      </div>
    </div>
  );
}
