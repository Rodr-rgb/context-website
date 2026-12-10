import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, intro, align = "left" }: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "ink" | "paper"; // kept for older callers; every section is light glass now
}) {
  return (
    <div data-animate="fade-up" className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="headline mt-3 text-4xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="border-b border-white/70">
      <div className="container-x py-16 sm:py-24">
        <p className="hero-line eyebrow [--d:0]">{eyebrow}</p>
        <h1 className="hero-line headline mt-4 max-w-4xl text-5xl sm:text-7xl [--d:1]">{title}</h1>
        {intro && <p className="hero-line mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl [--d:2]">{intro}</p>}
        {children && <div className="hero-line [--d:3]">{children}</div>}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="glass-soft">
      <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-[1.3fr_1fr]">
        <h2 data-animate="fade-up" className="headline text-5xl sm:text-7xl">Ready to run with the pack?</h2>
        <div data-animate="fade-up" className="flex flex-col gap-4 sm:flex-row lg:justify-end">
          <Link href="/signup" className="btn-dark">Join as a creator</Link>
          <Link href="/companies" className="btn-outline">Find creators for your brand</Link>
        </div>
      </div>
    </section>
  );
}
