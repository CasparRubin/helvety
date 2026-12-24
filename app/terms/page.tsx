import type { Metadata } from "next";
import Link from "next/link";

import {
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
  title: "Terms of Service",
  description: `Terms of Service for ${COMPANY.name} products and web applications.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPageShell>
      <LegalHeader title="Terms of Service" lastReviewed="December 24, 2026" />

      <LegalSection id="acceptance" title="1. Acceptance">
        <p className="text-muted-foreground text-sm leading-relaxed">
          By using helvety.com or any Helvety product that links to these Terms
          (&quot;the Services&quot;), you agree to these Terms and our{" "}
          <Link href="/privacy" className="hover:text-foreground underline">
            Privacy Policy
          </Link>
          . {COMPANY.name} is the provider. Section 3 lists the countries where
          the Services are offered.
        </p>
      </LegalSection>

      <LegalSection id="products" title="2. Products">
        <ul className="text-muted-foreground list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li>
            <strong className="text-foreground">
              PDF Tools &amp; Image Editor:
            </strong>{" "}
            Browser tools on helvety.com that process files locally on your
            device without login.
          </li>
          <li>
            <strong className="text-foreground">Solutions:</strong> Public
            product catalog and download links.
          </li>
          <li>
            <strong className="text-foreground">
              Power Platform Configurator:
            </strong>{" "}
            {POWER_PLATFORM_CONFIGURATOR.publicSummary} Distributed via the
            Chrome Web Store.
          </li>
          <li>
            <strong className="text-foreground">SPO Explorer:</strong>{" "}
            SharePoint Framework package for Microsoft 365.
          </li>
          <li>
            <strong className="text-foreground">Screen Tools:</strong> Desktop
            application for screenshots, screen videos, Live Draw, Live Cursor,
            and PNG editing.
          </li>
          <li>
            <strong className="text-foreground">Maguna:</strong> Desktop
            application for running open-weight chat, code, image, and speech
            models locally on your device.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="eligibility" title="3. Geographic Eligibility">
        <p className="text-muted-foreground text-sm leading-relaxed">
          The Services are intended for customers in {SERVICE_AREA.offered}. We
          do not offer the Services to persons or entities located in{" "}
          {SERVICE_AREA.notOffered}. That a public URL can be reached from
          another country is not an offer there. You must be at least 16 years
          old to use the Services.
        </p>
      </LegalSection>

      <LegalSection id="local-tools" title="4. Your Content & Local Tools">
        <p className="text-muted-foreground text-sm leading-relaxed">
          You remain solely responsible for files you open in PDF Tools, Image
          Editor, Screen Tools, or Maguna. Keep backups of important files.
          Local browser tools can lose unsaved work if the tab closes.
        </p>
      </LegalSection>

      <LegalSection id="ip" title="5. Open Source & Trademarks">
        <p className="text-muted-foreground text-sm leading-relaxed">
          Helvety branding and product names are trademarks of {COMPANY.name}.
          Public Helvety source repositories are licensed under the{" "}
          {COMPANY.licenseLegalName}. Always check the repository LICENSE file
          for the exact terms of each project.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="6. Disclaimers & Liability">
        <p className="text-muted-foreground text-sm leading-relaxed">
          The Services are provided &quot;as is&quot; and &quot;as
          available&quot; without warranties of any kind to the fullest extent
          permitted by Swiss law. To the fullest extent permitted by law,{" "}
          {COMPANY.name} and Caspar Camille Rubin are not liable for indirect,
          incidental, or consequential damages arising from use of the Services.
          Nothing in these Terms excludes liability or consumer rights that
          cannot be limited under the mandatory law that applies to you.
        </p>
      </LegalSection>

      <LegalSection id="governing" title="7. Governing Law & Contact">
        <p className="text-muted-foreground text-sm leading-relaxed">
          These Terms are governed by Swiss law. Exclusive jurisdiction is
          Basel-Stadt, Switzerland, except where mandatory law provides
          otherwise. Questions:{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:text-foreground underline"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          or see our{" "}
          <Link href="/impressum" className="hover:text-foreground underline">
            Impressum
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
