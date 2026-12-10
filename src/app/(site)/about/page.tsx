import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { asset } from "@/lib/asset";

export const metadata: Metadata = { title: "About" };

const VALUES = [
  ["Fit over fame", "Every creator deserves to be seen for what they make, not only for how many followers they have."],
  ["Local voices matter", "Creators who know their culture, language and audience make content that connects."],
  ["Run with the pack", "Like the wolf in our logo, we are stronger together: creators, companies and our team."],
  ["Honest matches", "We only introduce creators and companies when we believe the fit is real."],
];


export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About CONTEXT" title="We put creators in context" intro="CONTEXT is a new creator matching platform. We connect companies with the creators who can tell their story, and help creators get discovered by the right brands." />

      <section className="container-x grid gap-12 py-24 lg:grid-cols-2">
        <div data-animate="scale" className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
          <Image src={asset("/images/street.jpg")} alt="Creator posing on a street" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_20%]" />
        </div>
        <div className="flex flex-col justify-center">
          <SectionHeading eyebrow="Our story" title="Talent everywhere. Discovered, not yet." />
          <div data-animate="fade-up" className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>There are talented creators everywhere, yet many are never discovered by the companies that would love their work. At the same time, companies struggle to find the right creators beyond the same few big names.</p>
            <p>CONTEXT brings both sides together. Creators build one profile that shows who they are and what they make. Companies tell us what they are looking for. We make the match and introduce them.</p>
          </div>
        </div>
      </section>

      <section className="glass-soft text-ink">
        <div className="container-x py-24">
          <SectionHeading tone="paper" eyebrow="What we believe" title="Our values" />
          <div data-animate="items" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([t, b]) => (
              <article key={t} className="border-t-2 border-ink/15 pt-6">
                <h3 className="font-display text-xl font-bold text-ink">{t}</h3>
                <p className="mt-3 text-muted">{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
