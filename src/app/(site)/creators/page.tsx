import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CREATOR_STEPS, FAQS } from "@/lib/data";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { asset } from "@/lib/asset";

export const metadata: Metadata = { title: "For creators" };

const PERKS = [
  { title: "A profile that speaks for you", body: "One page with your niches, platforms, audience and best work, ready for companies to see." },
  { title: "Matched on fit", body: "We look at your style, niche and audience, not just your follower count." },
  { title: "You stay in control", body: "When we find a match, you decide whether you want to connect with that company." },
  { title: "Open to creators anywhere", body: "Wherever you live and whatever language you create in, you can build a profile and get matched." },
];

export default function CreatorsPage() {
  return (
    <>
      <PageHero eyebrow="For creators" title="Get matched with brands that fit you" intro="Join CONTEXT, build your creator profile, and we'll connect you with companies looking for creators like you.">
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/signup" className="btn-primary">Create your account</Link>
          <a href="#how-it-works" className="btn-outline">See how it works</a>
        </div>
      </PageHero>

      <section className="container-x py-24">
        <SectionHeading eyebrow="Why CONTEXT" title="Built around creators" />
        <div data-animate="items" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map(({ title, body }, i) => (
            <article key={title} className="border-t-2 border-ink/15 pt-6">
              <span className="block font-display text-6xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-ink)]" aria-hidden="true">0{i + 1}</span>
              <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 glass-soft">
        <div className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="How it works" title="Four steps to your first match" />
            <ol data-animate="items" className="mt-10 space-y-6">
              {CREATOR_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-5 border-b border-ink/10 pb-6">
                  <span className="font-display text-4xl font-extrabold text-muted">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-bold">{s.title}</h3>
                    <p className="mt-1 text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div data-animate="scale" className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src={asset("/images/camera.jpg")} alt="Creator holding a professional camera" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="faq" className="container-x scroll-mt-24 py-24">
        <SectionHeading eyebrow="FAQs" title="Questions creators ask" align="center" />
        <div data-animate="items" className="mx-auto mt-12 max-w-3xl divide-y divide-line border-y border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-bold">
                {f.q}
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 pr-12 text-lg text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
