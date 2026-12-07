import type * as React from "react";

export function LegalPageShell({ children }: { children: React.ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-3xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      {children}
    </article>
  );
}

export function LegalHeader({
  title,
  lastReviewed,
  subtitle,
}: {
  title: string;
  lastReviewed: string;
  subtitle?: React.ReactNode;
}) {
  return (
    <header className="border-border space-y-2 border-b pb-6">
      <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
        Legal · Last reviewed {lastReviewed}
      </p>
      <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="text-muted-foreground text-sm leading-relaxed">
          {subtitle}
        </p>
      )}
    </header>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 space-y-3">
      <h2 className="text-foreground text-xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function LegalCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-card border-border space-y-4 rounded-xl border p-6 text-sm shadow-2xs">
      {children}
    </div>
  );
}
