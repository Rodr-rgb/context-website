import Image from "next/image";
import Link from "next/link";
import { Check, Quote } from "lucide-react";
import { MATCH_TYPES, NICHES } from "@/lib/data";
import { StepsShowcase } from "@/components/steps-showcase";
import { CtaBand, SectionHeading } from "@/components/ui";
import { PhotoHero } from "@/components/photo-hero";
import { asset } from "@/lib/asset";

export default function Home() {
  return (
    <>
      {/* HERO: full-height photo slideshow */}
      <PhotoHero />

      <section className="relative">
        {/* Niche marquee */}
        <div className="marquee mt-6 overflow-hidden glass-soft py-5 text-ink" aria-label="Creator niches we match">
          <div className="marquee-track flex w-max items-center whitespace-nowrap font-display text-3xl font-extrabold sm:text-4xl">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
                {NICHES.map((n, i) => (
                  <span key={n} className="flex items-center">
                    <span className={`marquee-word ${i % 2 ? "marquee-word-outline" : ""}`}>{n}</span>
                    <span className="marquee-star mx-8 text-xl text-muted" aria-hidden="true">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS: animated step-by-step walkthrough */}
      <StepsShowcase />

      {/* WHAT WE MATCH */}
      <section className="glass-soft text-ink" id="what-we-match">
        <div className="container-x py-24">
          <SectionHeading tone="paper" eyebrow="What we match" title="Every kind of creator a brand might need" intro="From a creator for one launch to a long-term brand voice, we look for the right fit, not just the biggest following." />
          <div data-animate="items" className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {MATCH_TYPES.map((s, i) => (
              <article key={s.title} className="flex flex-col border-t-2 border-ink/15 pt-6">
                <span className="font-display text-sm font-bold text-muted">0{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-muted">{s.body}</p>
                <ul className="mt-6 space-y-2 text-sm text-ink-soft">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-ink" aria-hidden="true" />{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CONTEXT */}
      <section className="container-x py-24">
        <SectionHeading eyebrow="Why CONTEXT" title="Matching that goes beyond follower counts" />
        <div data-animate="items" className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Fit over fame", "We match on niche, style, language and audience, so smaller creators with the right voice get seen too."],
            ["Open to everyone", "Creators can join from anywhere and create in any language. We match on the audience a company wants to reach."],
            ["One profile, many matches", "Creators set up their profile once. Companies see a clear picture of who they are and what they make."],
          ].map(([t, b]) => (
            <article key={t}>
              <span className="block h-1.5 w-12 rounded-full bg-ink" aria-hidden="true" />
              <h3 className="mt-6 font-display text-2xl font-bold">{t}</h3>
              <p className="mt-3 text-muted">{b}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CULTURE STRIP */}
      <section aria-label="Creators" className="overflow-hidden pb-8">
        <div data-animate="items" className="grid grid-cols-2 gap-3 px-3 sm:grid-cols-4 md:grid-cols-6">
          {["/images/street.jpg", "/images/creator-ringlight.jpg", "/images/red-portrait.jpg", "/images/market.jpg", "/images/frame-stripes.jpg", "/images/laptop.jpg"].map((src, i) => (
            <div key={src} className={`relative aspect-[3/4] overflow-hidden rounded-2xl bg-paper-deep ${i > 3 ? "hidden md:block" : ""} ${i % 2 ? "md:translate-y-8" : ""}`}>
              <Image src={asset(src)} alt="" fill sizes="(min-width: 768px) 17vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* FOUNDER NOTE */}
      <section className="container-x grid items-center gap-12 py-28 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-animate="scale" className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] bg-paper-deep">
          <Image src={asset("/images/editor.jpg")} alt="Founder of CONTEXT at a video editing desk" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
        </div>
        <figure data-animate="fade-up">
          <Quote className="size-12 text-muted" aria-hidden="true" />
          <blockquote className="headline mt-6 text-3xl font-bold leading-tight sm:text-4xl">
            Some of the most original voices on the internet never get discovered. I started CONTEXT so the right companies can find them, and so every creator gets seen for what they actually make.
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <span className="h-px w-12 bg-ink" aria-hidden="true" />
            <span><strong className="block">Founder&apos;s name</strong><span className="text-muted">Founder, CONTEXT</span></span>
          </figcaption>
          <Link href="/about" className="btn-outline mt-10">Read our story</Link>
        </figure>
      </section>

      <CtaBand />
    </>
  );
}
