import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  LegalCard,
  LegalHeader,
  LegalPageShell,
  LegalSection,
} from "@/components/legal/legal-document";
import {
  COMPANY,
  CONTACT_EMAIL,
  POWER_PLATFORM_CONFIGURATOR,
  SERVICE_AREA,
} from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Impressum",
  description: `Impressum / Legal Notice for ${COMPANY.name}.`,
  path: "/impressum",
});

export default function ImpressumPage() {
  return (
    <LegalPageShell>
      <LegalHeader
        title="Impressum"
        lastReviewed="December 24, 2026"
        subtitle="Impressum gemäss Art. 3 Abs. 1 lit. s UWG / Legal Notice pursuant to the Swiss Unfair Competition Act"
      />

      <LegalSection title="Company Information">
        <LegalCard>
          <div>
            <p className="text-foreground font-medium">{COMPANY.name}</p>
            <p className="text-muted-foreground">
              {COMPANY.legalForm} (Sole Proprietorship)
            </p>
          </div>

          <div>
            <p className="text-foreground mb-1 font-medium">Owner</p>
            <p className="text-muted-foreground">
              <a
                href="https://casparrubin.ch"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground inline-flex items-center gap-1 underline transition-colors"
              >
                Caspar Camille Rubin
                <ExternalLink className="size-3" />
              </a>
            </p>
          </div>

          <div>
            <p className="text-foreground mb-1 font-medium">Address</p>
            <p className="text-muted-foreground">Holeestrasse 116</p>
            <p className="text-muted-foreground">4054 Basel</p>
            <p className="text-muted-foreground">{COMPANY.country}</p>
          </div>

          <div>
            <p className="text-foreground mb-1 font-medium">Contact</p>
            <p className="text-muted-foreground">
              Email:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hover:text-foreground underline transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="text-muted-foreground">
              Phone:{" "}
              <a
                href="tel:+41798700208"
                className="hover:text-foreground underline transition-colors"
              >
                +41 79 870 02 08
              </a>
            </p>
          </div>

          <div>
            <p className="text-foreground mb-1 font-medium">Registration</p>
            <p className="text-muted-foreground">
              Registered in the Commercial Register of Basel-Stadt
            </p>
            <p className="text-muted-foreground">
              Firmennummer (UID): {COMPANY.uid}
            </p>
            <p className="text-muted-foreground">
              Referenznummer: {COMPANY.referenceNumber}
            </p>
            <p className="text-muted-foreground">
              D-U-N-S Number: {COMPANY.duns}
            </p>
          </div>

          <div>
            <p className="text-foreground mb-1 font-medium">
              Responsible for Content
            </p>
            <p className="text-muted-foreground">
              Caspar Camille Rubin (Verantwortlich für den Inhalt)
            </p>
          </div>
        </LegalCard>
      </LegalSection>

      <LegalSection title="Business Activity">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {COMPANY.name} designs and ships software products and web
          applications across Microsoft 365 integrations, browser utilities, and
          desktop tooling. Public tools and all Helvety Solutions are currently
          free of charge. The helvety.com repository and separately distributed
          Helvety product repositories are licensed under the{" "}
          {COMPANY.licenseLegalName}. Always check the repository LICENSE file.
          Development is based in {COMPANY.country}. The Services are intended
          for customers in {SERVICE_AREA.offered}. They are not offered in{" "}
          {SERVICE_AREA.notOffered}.
        </p>
        <ul className="text-muted-foreground list-disc space-y-1.5 pl-5 text-sm">
          <li>
            <strong className="text-foreground">Solutions</strong>: public
            catalog of Helvety products with download and install links.
          </li>
          <li>
            <strong className="text-foreground">PDF Tools</strong>: in-browser
            PDF tools for local workflows.
          </li>
          <li>
            <strong className="text-foreground">Image Editor</strong>:
            browser-based image annotation with on-device processing.
          </li>
          <li>
            <strong className="text-foreground">Screen Tools</strong>:
            cross-platform desktop capture, Live Draw overlay, Live Cursor,
            gallery, and PNG editor.
          </li>
          <li>
            <strong className="text-foreground">Maguna</strong>: cross-platform
            desktop harness for running open-weight chat, code, image, and
            speech models locally.
          </li>
          <li>
            <strong className="text-foreground">SPO Explorer</strong>:
            SharePoint Framework navigation for sites you can access.
          </li>
          <li>
            <strong className="text-foreground">
              Power Platform Configurator
            </strong>
            : {POWER_PLATFORM_CONFIGURATOR.publicSummary}
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="abuse" title="Abuse Reporting">
        <p className="text-muted-foreground text-sm leading-relaxed">
          To report suspected illegal activity or submit a valid Swiss legal
          request, contact{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:text-foreground underline transition-colors"
          >
            {CONTACT_EMAIL}
          </a>
          . helvety.com public tools do not require accounts, so we hold no user
          profiles or local file contents.
        </p>
      </LegalSection>

      <LegalSection title="Data Protection & Terms">
        <p className="text-muted-foreground text-sm leading-relaxed">
          For data protection inquiries under the Swiss Federal Act on Data
          Protection (nDSG), contact{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:text-foreground underline transition-colors"
          >
            {CONTACT_EMAIL}
          </a>
          . See our{" "}
          <Link href="/privacy" className="hover:text-foreground underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="hover:text-foreground underline">
            Terms of Service
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Applicable Law and Jurisdiction">
        <p className="text-muted-foreground text-sm leading-relaxed">
          This Impressum is governed by Swiss law. Exclusive place of
          jurisdiction is Basel-Stadt, Switzerland, except where mandatory law
          provides otherwise.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
