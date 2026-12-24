import Link from "next/link";

import { HelvetyLogo } from "@/components/brand/helvety-mark";
import { SwissDivider } from "@/components/ui/swiss-divider";
import {
  COMPANY,
  CONTACT_EMAIL,
  GITHUB_ORG_URL,
  HELVETY_REPO_URL,
} from "@/lib/config";
import { PRODUCTS } from "@/lib/products";

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <SwissDivider direction="rtl" delayMs={1200} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center transition-opacity hover:opacity-85"
              aria-label={COMPANY.shortName}
            >
              <HelvetyLogo className="border-border/60 h-7 w-auto rounded-[4px] border" />
            </Link>
            <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
              {COMPANY.description}.
            </p>
            <div className="text-muted-foreground flex items-center gap-2 text-xs">
              <span
                className="bg-swiss-red inline-block size-2 rounded-full"
                aria-hidden="true"
              />
              <span>{COMPANY.closingLine}</span>
            </div>
          </div>

          {/* Solutions */}
          <div className="space-y-3 md:col-span-3">
            <h2 className="text-foreground text-xs font-medium tracking-wider uppercase">
              Solutions
            </h2>
            <ul className="space-y-2 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/solutions/${product.slug}`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Open Source */}
          <div className="space-y-3 md:col-span-2">
            <h2 className="text-foreground text-xs font-medium tracking-wider uppercase">
              Open Source
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={GITHUB_ORG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  GitHub Organization
                </a>
              </li>
              <li>
                <a
                  href={HELVETY_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Web Source ({COMPANY.licenseShort})
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3 md:col-span-2">
            <h2 className="text-foreground text-xs font-medium tracking-wider uppercase">
              Company
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/impressum"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-border text-muted-foreground mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center">
          <p>{COMPANY.copyright}</p>
          <p className="font-mono text-[11px] tracking-tight">
            {COMPANY.valuesTagline} · UID {COMPANY.uid} · D-U-N-S {COMPANY.duns}
          </p>
        </div>
      </div>
    </footer>
  );
}
