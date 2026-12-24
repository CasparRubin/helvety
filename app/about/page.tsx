import { ArrowRight, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { GitHubIcon } from "@/components/brand/helvety-mark";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  COMPANY,
  COMPANY_VALUES,
  CONTACT_EMAIL,
  GITHUB_ORG_URL,
} from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description: `${COMPANY.name} builds free, open-source desktop apps, browser tools, and extensions in ${COMPANY.country}.`,
  path: "/about",
});

const FACTS = [
  { label: "Company", value: COMPANY.name },
  { label: "Legal form", value: COMPANY.legalForm },
  { label: "Country", value: COMPANY.country },
  { label: "Firmennummer (UID)", value: COMPANY.uid },
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-16 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-20">
      <header className="max-w-3xl space-y-6">
        <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
          About
        </p>
        <h1 className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          Software that stays out of your way.
        </h1>
        <p className="text-muted-foreground text-base leading-relaxed sm:text-lg">
          {COMPANY.name} is a software company based in {COMPANY.country}. We
          build desktop apps, browser tools, and extensions for Microsoft 365
          and everyday work. All of them are free and open source.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button
            size="lg"
            className="px-4"
            nativeButton={false}
            render={<Link href="/solutions" />}
          >
            See our Solutions
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-4"
            nativeButton={false}
            render={
              <a
                href={GITHUB_ORG_URL}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <GitHubIcon className="size-4" />
            Source on GitHub
          </Button>
        </div>
      </header>

      <section aria-labelledby="values-heading" className="space-y-6">
        <h2
          id="values-heading"
          className="text-foreground text-2xl font-semibold tracking-tight"
        >
          What we value
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {COMPANY_VALUES.map((value) => (
            <Card key={value.label}>
              <CardHeader>
                <CardTitle>{value.label}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {value.detail}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="company-heading" className="space-y-6">
        <h2
          id="company-heading"
          className="text-foreground text-2xl font-semibold tracking-tight"
        >
          Company and contact
        </h2>
        <Card>
          <CardContent className="space-y-8">
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FACTS.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <dt className="text-muted-foreground text-xs">
                    {fact.label}
                  </dt>
                  <dd className="text-foreground text-sm font-medium">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="border-border flex flex-wrap gap-3 border-t pt-6">
              <Button
                variant="outline"
                nativeButton={false}
                render={<a href={`mailto:${CONTACT_EMAIL}`} />}
              >
                <Mail className="size-4" />
                {CONTACT_EMAIL}
              </Button>
              <Button
                variant="ghost"
                nativeButton={false}
                render={<Link href="/impressum" />}
              >
                Full details in the Impressum
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
