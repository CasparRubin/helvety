import type { Metadata } from "next";
import Link from "next/link";

import {
  LegalHeader,
  LegalPageShell,
  LegalSection,
} from "@/components/legal/legal-document";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  COMPANY,
  CONTACT_EMAIL,
  POWER_PLATFORM_CONFIGURATOR,
  SERVICE_AREA,
} from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${COMPANY.name}. How we handle your data under Swiss nDSG.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPageShell>
      <LegalHeader
        title="Privacy Policy"
        lastReviewed="December 24, 2026"
        subtitle="Based on the Swiss Federal Act on Data Protection (nDSG / FADP)"
      />

      <section className="text-muted-foreground space-y-3 text-sm leading-relaxed">
        <p>
          {COMPANY.name} (&quot;we,&quot; &quot;us,&quot; or &quot;the
          Company&quot;) explains how we handle information when you use
          helvety.com and related Helvety products (&quot;the Services&quot;).
          The Services are intended for customers in {SERVICE_AREA.offered}.
          They are not offered in {SERVICE_AREA.notOffered}.
        </p>
        <p>
          helvety.com public browser tools and Solutions pages do not require a
          Helvety account. We do not use third-party analytics, advertising
          trackers, or cross-site profiling.
        </p>
      </section>

      <LegalSection id="controller" title="1. Data Controller">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {COMPANY.name} (Caspar Camille Rubin), Holeestrasse 116, 4054 Basel,
          Switzerland. UID {COMPANY.uid}. Email:{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:text-foreground underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="services" title="2. Services and Local Processing">
        <ul className="text-muted-foreground list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li>
            <strong className="text-foreground">PDF Tools (/pdf):</strong> All
            merging, reordering, rotating, extracting, and image conversion runs
            locally inside your browser. Files are never uploaded to our
            servers.
          </li>
          <li>
            <strong className="text-foreground">
              Image Editor (/image-editor):
            </strong>{" "}
            All annotations, blur, crop, resize, and exports run locally inside
            your browser. Images are never uploaded to our servers.
          </li>
          <li>
            <strong className="text-foreground">Solutions (/solutions):</strong>{" "}
            Catalog browsing and download links work without registration.
          </li>
          <li>
            <strong className="text-foreground">
              Power Platform Configurator:
            </strong>{" "}
            {POWER_PLATFORM_CONFIGURATOR.publicSummary}{" "}
            {POWER_PLATFORM_CONFIGURATOR.solutionCardSuffix} Preferences are
            saved in browser extension storage and may sync through your browser
            account; nothing is sent to Helvety servers.
          </li>
          <li>
            <strong className="text-foreground">SPO Explorer:</strong> Runs
            inside your Microsoft 365 tenant under Microsoft&apos;s hosting and
            your organization&apos;s policies.
          </li>
          <li>
            <strong className="text-foreground">Screen Tools:</strong> Desktop
            app where screenshots, screen videos and their sound, Live Draw, and
            editor content stay on your device. A screen video includes the
            sound your computer plays unless you turn that off, and your
            microphone only if you turn it on. The microphone is used only while
            you record. On Windows, the app checks key presses on your device to
            recognize its keyboard shortcuts, and never saves or sends them. It
            connects to GitHub to check for and download app updates. Automatic
            checks can be turned off. If you install it from the Microsoft
            Store, Microsoft delivers the updates instead.
          </li>
          <li>
            <strong className="text-foreground">Maguna:</strong> Desktop app
            where model inference, prompts, conversations, attached images,
            recordings and their transcripts, generated images and speech, voice
            reference clips, and scoped project files stay on your device. It
            connects to Hugging Face when you download models, and to GitHub to
            download its local engines and check for engine and app updates.
            Automatic app update checks can be turned off. Commands you approve
            in Code mode run with your user permissions and can use the network
            themselves.
          </li>
        </ul>
        <p className="text-muted-foreground text-sm leading-relaxed">
          <strong className="text-foreground">AI model training:</strong> We
          never use files opened in PDF Tools, Image Editor, Screen Tools, or
          Maguna to train AI models. Those files remain strictly on your device.
        </p>
      </LegalSection>

      <LegalSection id="subprocessors" title="3. Infrastructure & Distribution">
        <div className="border-border overflow-hidden rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Hosting / CDN</TableCell>
                <TableCell className="text-muted-foreground whitespace-normal">
                  Serves helvety.com and static assets (Vercel). Standard
                  hosting logs (IP address, request timestamps) are processed
                  for delivery and security.
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">GitHub Releases</TableCell>
                <TableCell className="text-muted-foreground whitespace-normal">
                  Public source repositories, SPO Explorer (.sppkg), Screen
                  Tools installers, and Maguna installers.
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Microsoft Store</TableCell>
                <TableCell className="text-muted-foreground whitespace-normal">
                  Distribution and updates of the Microsoft Store version of
                  Screen Tools by Microsoft. Microsoft collects data about
                  installs, usage, and crashes under its{" "}
                  <a
                    href="https://www.microsoft.com/privacy/privacystatement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground underline"
                  >
                    Privacy Statement
                  </a>{" "}
                  and gives us reports about them.
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Chrome Web Store</TableCell>
                <TableCell className="text-muted-foreground whitespace-normal">
                  Distribution of Power Platform Configurator by Google.
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </LegalSection>

      <LegalSection id="cookies" title="4. Cookies and Local Storage">
        <p className="text-muted-foreground text-sm leading-relaxed">
          We do not set advertising or analytics cookies. Only functional
          browser preferences are saved in <code>localStorage</code> on your
          device:
        </p>
        <div className="border-border overflow-hidden rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Key</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>Duration</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-mono text-xs">theme</TableCell>
                <TableCell className="text-muted-foreground">
                  Remember light or dark theme preference
                </TableCell>
                <TableCell className="text-muted-foreground">
                  Until cleared
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          If you install PDF Tools or Image Editor as an app, your browser also
          stores the tool&apos;s own program files on your device so it can open
          offline. Files you open in the tools are never stored there.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="5. Your Rights & Contact">
        <p className="text-muted-foreground text-sm leading-relaxed">
          Under the Swiss nDSG you may request access, correction, or deletion
          of personal data we hold, wherever you live, by emailing{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:text-foreground underline"
          >
            {CONTACT_EMAIL}
          </a>
          . See also our{" "}
          <Link href="/terms" className="hover:text-foreground underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/impressum" className="hover:text-foreground underline">
            Impressum
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
