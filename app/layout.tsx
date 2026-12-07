import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNavbar } from "@/components/layout/site-navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { COMPANY, SITE_URL } from "@/lib/config";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.shortName} — ${COMPANY.description}`,
    template: `%s | ${COMPANY.shortName}`,
  },
  description: `${COMPANY.description}. ${COMPANY.closingLine} ${COMPANY.valuesTagline}.`,
  openGraph: {
    type: "website",
    siteName: COMPANY.shortName,
    url: SITE_URL,
    title: `${COMPANY.shortName} — Swiss Open-Source Software`,
    description: `${COMPANY.description}. ${COMPANY.closingLine}`,
  },
  twitter: {
    card: "summary",
    title: `${COMPANY.shortName} — Swiss Open-Source Software`,
    description: `${COMPANY.description}. ${COMPANY.closingLine}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground flex min-h-svh flex-col font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <SiteNavbar />
            <main className="flex flex-1 flex-col">{children}</main>
            <SiteFooter />
            <Toaster position="bottom-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
