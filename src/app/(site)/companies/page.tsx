import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { COMPANY_STEPS, MATCH_TYPES } from "@/lib/data";
import { PageHero, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { asset } from "@/lib/asset";

export const metadata: Metadata = { title: "For companies" };

export default function CompaniesPage() {
  return (
    <>
      <PageHero eyebrow="For companies" title="Find creators who fit your brand" intro="Tell us who you are and who you want to reach. We match you with creators whose content, niche and audience fit.">
        <a href="#get-matched" className="btn-primary mt-10">Get matched</a>
      </PageHero>

      <section id="what-we-match" className="container-x scroll-mt-24 py-24">
        <SectionHeading eyebrow="What we match" title="The creators you can find through CONTEXT" />
        <div data-animate="items" className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {MATCH_TYPES.map((s, i) => (
            <article key={s.title} className="border-t-2 border-ink/15 pt-6">
              <span className="font-display text-sm font-bold text-muted">0{i + 1}</span>
              <h3 className="mt-4 font-display text-3xl font-bold">{s.title}</h3>
              <p className="mt-3 text-lg text-muted">{s.body}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-ink" aria-hidden="true" />{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="glass-soft text-ink">
        <div className="container-x grid gap-14 py-24 lg:grid-cols-[1fr_1.2fr]">
          <div data-animate="scale" className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src={asset("/images/creator-ringlight.jpg")} alt="Creator filming with a ring light" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading tone="paper" eyebrow="How it works" title="From your brief to your match" />
            <ol data-animate="items" className="mt-12 space-y-8">
              {COMPANY_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink font-display text-lg font-extrabold text-mist">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                    <p className="mt-1 text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="get-matched" className="container-x scroll-mt-24 py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading eyebrow="Get matched" title="Tell us what you're looking for" intro="Share a few details about your brand and the creators you have in mind, and we'll get back to you." />
          <div data-animate="fade-up"><ContactForm variant="company" /></div>
        </div>
      </section>
    </>
  );
}
