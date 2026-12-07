import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  FileText,
  ImageIcon,
  Lock,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { HelvetyLogo } from "@/components/brand/helvety-mark";
import { ProductPreview } from "@/components/store/product-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { COMPANY, GITHUB_ORG_URL } from "@/lib/config";
import { PRODUCTS } from "@/lib/products";

const PRINCIPLES = [
  {
    icon: Lock,
    title: "Private by architecture",
    description:
      "Browser tools run entirely on your device. No accounts, no file uploads, and no third-party analytics or tracking.",
  },
  {
    icon: Sparkles,
    title: "Simple & focused",
    description:
      "Purpose-built utilities for real daily workflows—PDFs, screenshots, annotations, and Microsoft 365—without clutter or bloat.",
  },
  {
    icon: Code2,
    title: "Open source (AGPL-3.0)",
    description:
      "Every public Helvety product is published on GitHub under AGPL-3.0-or-later. Inspect the code, verify privacy, or self-host.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="border-border relative overflow-hidden border-b">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <HelvetyLogo className="border-border/60 h-9 w-auto rounded-md border shadow-2xs sm:h-10" />
              <div className="bg-muted/60 border-border inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
                <span
                  className="bg-swiss-red inline-block size-1.5 rounded-full"
                  aria-hidden="true"
                />
                <span>Made in {COMPANY.country}</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground">
                  Open Source ({COMPANY.licenseShort})
                </span>
              </div>
            </div>

            <h1 className="text-foreground text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Private, simple, clean software.
            </h1>

            <p className="text-muted-foreground max-w-2xl text-base leading-relaxed sm:text-lg">
              {COMPANY.description}. Open-source desktop apps, browser tools,
              and Microsoft 365 extensions—{COMPANY.closingLine.toLowerCase()}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="/store/products" />}
              >
                Explore Products
                <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<Link href="/pdf" />}
              >
                <FileText className="size-4" />
                Open PDF Toolkit
              </Button>
              <Button
                size="lg"
                variant="ghost"
                nativeButton={false}
                render={
                  <a
                    href={GITHUB_ORG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                GitHub
                <ArrowUpRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Overview */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
              Product Suite
            </p>
            <h2 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl">
              Built for everyday work
            </h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href="/store/products" />}
          >
            View all products
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <Card
              key={product.id}
              className="group hover:border-foreground/25 flex flex-col overflow-hidden py-0 transition-colors"
            >
              <Link
                href={`/store/products/${product.slug}`}
                className="block focus:outline-none"
                tabIndex={-1}
              >
                <ProductPreview productId={product.id} />
              </Link>

              <CardHeader className="pt-5 pb-2">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <Badge variant="secondary" className="font-normal">
                    {product.categoryLabel}
                  </Badge>
                  <span className="text-muted-foreground font-mono text-[11px]">
                    {product.runsOn}
                  </span>
                </div>
                <CardTitle className="text-base">
                  <Link
                    href={`/store/products/${product.slug}`}
                    className="hover:underline"
                  >
                    {product.name}
                  </Link>
                </CardTitle>
                <CardDescription className="line-clamp-2 pt-1 leading-relaxed">
                  {product.shortDescription}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1" />

              <CardFooter className="border-border flex items-center justify-between gap-2 border-t py-3.5">
                <Button
                  size="sm"
                  variant="default"
                  nativeButton={false}
                  render={
                    product.primaryAction.external ? (
                      <a
                        href={product.primaryAction.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    ) : (
                      <Link href={product.primaryAction.href} />
                    )
                  }
                >
                  {product.primaryAction.label}
                  {product.primaryAction.external ? (
                    <ArrowUpRight className="size-3.5" />
                  ) : (
                    <ArrowRight className="size-3.5" />
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  nativeButton={false}
                  render={<Link href={`/store/products/${product.slug}`} />}
                >
                  Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Swiss Engineering Principles */}
      <section className="border-border bg-muted/30 border-y">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mb-10 max-w-xl space-y-1.5">
            <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
              Philosophy
            </p>
            <h2 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl">
              {COMPANY.valuesTagline}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-card border-border rounded-xl border p-6 shadow-2xs"
                >
                  <div className="bg-muted mb-4 flex size-9 items-center justify-center rounded-lg">
                    <Icon className="text-foreground size-4" />
                  </div>
                  <h3 className="text-foreground mb-2 text-base font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Instant Browser Tools Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="bg-card border-border flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 shadow-xs md:flex-row md:items-center lg:p-10">
          <div className="max-w-xl space-y-2">
            <h2 className="text-foreground text-xl font-semibold tracking-tight sm:text-2xl">
              Use our browser tools instantly
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Merge PDFs or annotate screenshots directly in your browser. Zero
              sign-up, zero server uploads—everything runs locally on your
              device.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button nativeButton={false} render={<Link href="/pdf" />}>
              <FileText className="size-4" />
              Helvety PDF
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/image-editor" />}
            >
              <ImageIcon className="size-4" />
              Image Editor
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
