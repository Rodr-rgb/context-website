"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Camera, Check, ChevronDown, Lock } from "lucide-react";
import { CREATOR_STEPS } from "@/lib/data";

const STEP_MS = 6000; // how long each step stays before the next one plays

/**
 * "Getting started" walkthrough: numbered steps on the left with a progress bar that fills
 * while each step plays, and on the right a preview of the screen for that step, which
 * swaps with a soft blur-and-slide transition. Read-only: it plays on its own while in view
 * and nothing in it can be clicked.
 */
export function StepsShowcase() {
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const steps = CREATOR_STEPS;
  const track = "creators";
  const playing = inView;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Plays while any part of the section is in the middle of the screen. (A share-of-section
    // threshold never triggers on phones, where the stacked section is taller than the screen.)
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "-25% 0px -25% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const next = () => setStep((s) => (s + 1) % steps.length);

  return (
    <section ref={ref} id="how-it-works" className="container-x py-24" aria-labelledby="steps-title">
      <div data-animate="fade-up" className="text-center">
        <p className="eyebrow">Getting started</p>
        <h2 id="steps-title" className="headline mt-3 text-4xl sm:text-5xl">
          Join in 4 simple steps
        </h2>
      </div>

      <div
        className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16"
      >
        {/* Steps with progress */}
        <div data-animate="fade-up">
          <div className="flex gap-2" aria-hidden="true">
            {steps.map((_, i) => (
              <span key={`${track}-${i}`} className="h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10">
                <span
                  key={i === step ? `run-${track}-${step}` : `still-${i}`}
                  className={`block h-full rounded-full bg-ink ${i === step ? "step-progress" : ""}`}
                  style={{
                    width: i < step ? "100%" : i === step ? undefined : "0%",
                    animationDuration: `${STEP_MS}ms`,
                    animationPlayState: playing ? "running" : "paused",
                  }}
                  onAnimationEnd={i === step ? next : undefined}
                />
              </span>
            ))}
          </div>
          <ol className="mt-2">
            {steps.map((s, i) => {
              const active = i === step;
              return (
                <li key={`${track}-${s.title}`} className="border-b border-ink/10">
                  <div aria-current={active ? "step" : undefined} className="flex w-full items-start gap-5 py-6 text-left">
                    <span className={`grid size-11 shrink-0 place-items-center rounded-full font-display text-base font-extrabold transition-all duration-500 ${active ? "bg-ink text-mist" : "text-muted"}`}>
                      {String(i + 1).padStart(2, "0")}{active ? "" : "."}
                    </span>
                    <span className="pt-2">
                      <span className={`block font-display text-xl transition-colors duration-500 sm:text-2xl ${active ? "font-bold text-ink" : "font-semibold text-muted"}`}>{s.title}</span>
                      <span className={`grid transition-[grid-template-rows,opacity] duration-500 ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <span className="overflow-hidden"><span className="block pt-2 text-muted">{s.body}</span></span>
                      </span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Preview of the screen for the active step */}
        {/* Shown in a white box with a soft gradient frame (Daniel's reference); the one boxed panel on the site */}
        <div data-animate="scale" className="rounded-[1.75rem] bg-gradient-to-r from-[#c9e2f5] via-[#e4e7ec] to-[#efd9e0] p-2.5 shadow-[0_30px_70px_-40px_rgba(17,18,20,0.35)]">
          <div className="min-h-[440px] overflow-hidden rounded-[1.35rem] bg-white p-7 sm:p-9">
            <div key={`${track}-${step}`} className="step-panel">
              <CreatorPanel step={step} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Panels: illustrations of each screen only, no buttons or live forms ---------- */

function CreatorPanel({ step }: { step: number }) {
  if (step === 0) return (
    <Panel title="Create your account">
      <FakeField label="Full name" placeholder="Your full name" />
      <FakeField label="Email" placeholder="you@example.com" />
      <FakeField label="Password" placeholder="At least 8 characters" icon={<Lock className="size-4" />} />
      <FakeCheck label="I agree to the CONTEXT terms and privacy policy." />
    </Panel>
  );
  if (step === 1) return (
    <Panel title="Complete your profile">
      <div className="flex items-center gap-4">
        <span className="grid size-16 place-items-center rounded-full border-2 border-dashed border-ink/20"><Camera className="size-6 text-muted" aria-hidden="true" /></span>
        <span className="text-sm font-semibold text-muted">Profile photo</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FakeField label="Display name" placeholder="How brands will see you" />
        <FakeField label="Country" placeholder="Where you live" icon={<ChevronDown className="size-4" />} />
      </div>
      <div>
        <p className="field-label">Your niches</p>
        <div className="flex flex-wrap gap-2">
          {["Beauty", "Comedy", "Food", "Fashion", "Tech"].map((n, i) => (
            <span key={n} className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold ${i < 2 ? "border-ink bg-ink text-mist" : "border-ink/15"}`}>{n}</span>
          ))}
        </div>
      </div>
    </Panel>
  );
  if (step === 2) return (
    <Panel title="Get matched">
      <div className="flex items-center gap-3">
        <span className="relative flex size-3">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink/40" />
          <span className="relative inline-flex size-3 rounded-full bg-ink" />
        </span>
        <p className="font-medium">We&apos;re comparing your profile with company briefs</p>
      </div>
      <ExampleTag />
      <div>
        <p className="text-sm text-muted">New match</p>
        <p className="mt-1 font-display text-xl font-bold">A skincare brand launching a new line</p>
        <p className="mt-2 text-muted">Looking for: beauty creators, short-form video, audience aged 18–30</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {["Beauty", "Short-form video"].map((t) => <span key={t} className="inline-flex items-center gap-1.5 text-sm font-semibold"><Check className="size-4" aria-hidden="true" />{t}</span>)}
        </div>
      </div>
    </Panel>
  );
  return (
    <Panel title="Apply and start earning">
      <ExampleTag />
      <div>
        <p className="text-sm text-muted">Opportunity</p>
        <p className="mt-1 font-display text-xl font-bold">Three short clips for a skincare launch</p>
        <p className="mt-2 text-muted">Matched to your beauty content and audience</p>
        <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold"><Check className="size-4" aria-hidden="true" /> Applied</p>
      </div>
      <div className="space-y-5 border-l-2 border-ink/15 pl-5">
        <Bubble from="Company">You&apos;re in! Let&apos;s agree the details and get started.</Bubble>
        <Bubble from="You">Great, I&apos;m ready to create.</Bubble>
      </div>
    </Panel>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-2xl font-bold sm:text-3xl">{title}</h3>
      <div className="mt-6 space-y-4">{children}</div>
    </div>
  );
}

function FakeField({ label, placeholder, icon, tall }: { label: string; placeholder: string; icon?: ReactNode; tall?: boolean }) {
  return (
    <div aria-hidden="true">
      <p className="field-label">{label}</p>
      <div className={`flex items-start justify-between rounded-xl border border-ink/15 px-4 py-3 text-muted/70 ${tall ? "min-h-20" : "min-h-12 items-center"}`}>
        <span>{placeholder}</span>
        {icon && <span className="text-muted">{icon}</span>}
      </div>
    </div>
  );
}

function FakeCheck({ label }: { label: string }) {
  return (
    <p className="flex items-center gap-3 text-sm text-muted" aria-hidden="true">
      <span className="grid size-5 place-items-center rounded bg-ink text-mist"><Check className="size-3.5" /></span>
      {label}
    </p>
  );
}

function ExampleTag() {
  return <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Example</p>;
}

function Bubble({ from, children, align = "left" }: { from: string; children: ReactNode; align?: "left" | "right" }) {
  return (
    <div className={align === "right" ? "text-right" : ""}>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{from}</p>
      <p className="mt-1 text-lg">{children}</p>
    </div>
  );
}
