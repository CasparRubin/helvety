import type { Metadata } from "next";

import { ProductCatalog } from "@/components/store/product-catalog";
import { COMPANY, SITE_URL } from "@/lib/config";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description: `Open-source desktop apps, browser tools, and Microsoft 365 extensions by ${COMPANY.name}. ${COMPANY.closingLine}`,
  alternates: {
    canonical: `${SITE_URL}/store/products`,
  },
};

export default function StoreProductsPage() {
  const products = getAllProducts();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10 max-w-2xl space-y-2">
        <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
          Helvety Store
        </p>
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          Products
        </h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Free, open-source software built in Switzerland. Every browser tool
          runs locally on your device, and every repository is published on
          GitHub under {COMPANY.licenseShort}.
        </p>
      </div>

      <ProductCatalog products={products} />
    </div>
  );
}
