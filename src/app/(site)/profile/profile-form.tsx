"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Camera, CheckCircle2, Plus, Trash2 } from "lucide-react";
import { NICHES } from "@/lib/data";
import { SocialsEditor } from "@/components/socials-editor";
import { socialUrl } from "@/lib/socials";
import { saveProfile, shrinkImage, useCreator, type CreatorProfile, type Social } from "@/lib/creator-store";

const STEPS = ["Basics", "Niches", "Platforms", "Portfolio"] as const;

// Frontend-only: answers are saved in this browser for now and will go to the database later.
export function ProfileForm() {
  const creator = useCreator();
  if (creator === undefined) return <div className="mt-10 h-96 animate-pulse rounded-xl bg-white/40" aria-busy="true" />;
  // Editing an existing profile starts from what the creator saved before
  return <ProfileFormInner initial={creator?.profile ?? (creator?.name ? { display: creator.name } : undefined)} lockName={!!creator?.profileComplete} />;
}

function ProfileFormInner({ initial, lockName }: { initial?: CreatorProfile; lockName: boolean }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [photo, setPhoto] = useState<string | null>(initial?.photo ?? null);
  const [niches, setNiches] = useState<string[]>(initial?.niches ?? []);
  const [socials, setSocials] = useState<Social[]>(initial?.socials?.length ? initial.socials : [{ platform: "TikTok", handle: "", followers: "" }]);
  const [links, setLinks] = useState<string[]>(initial?.links?.length ? initial.links : [""]);
  const [nicheError, setNicheError] = useState(false);
  // Answers from every step, keyed by field id, so going Back keeps what was typed
  const [data, setData] = useState<Record<string, string>>(() => {
    const i = initial ?? {};
    const out: Record<string, string> = {};
    const pairs: [string, string | undefined][] = [["display", i.display], ["phone", i.phone], ["country", i.country], ["gender", i.gender], ["dob", i.dob], ["languages", i.languages], ["bio", i.bio], ["content-types", i.contentTypes], ["audience", i.audience], ["brands", i.brands]];
    for (const [k, val] of pairs) if (val) out[k] = val;
    return out;
  });
  const v = (id: string) => data[id] ?? "";

  const toggleNiche = (n: string) => {
    setNicheError(false);
    setNiches((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : cur.length < 4 ? [...cur, n] : cur));
  };

  const next = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 1 && niches.length === 0) { setNicheError(true); return; }
    const fields: Record<string, string> = {};
    for (const el of Array.from(e.currentTarget.elements)) {
      if ((el instanceof HTMLInputElement && el.type !== "file") || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) {
        if (el.id) fields[el.id] = el.value;
      }
    }
    const all = { ...data, ...fields };
    setData(all);
    if (step < STEPS.length - 1) { setStep(step + 1); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    saveProfile({
      photo: photo ?? undefined,
      display: all.display, phone: all.phone, country: all.country, gender: all.gender, dob: all.dob,
      languages: all.languages, bio: all.bio, niches, contentTypes: all["content-types"], audience: all.audience,
      socials: socials.filter((x) => x.handle.trim() && socialUrl(x.platform, x.handle)), links: links.filter((x) => x.trim()), brands: all.brands,
    });
    setDone(true);
  };

  if (done) {
    return (
      <div className="mt-10 max-w-2xl" role="status">
        <CheckCircle2 className="size-12 text-ink" aria-hidden="true" />
        <p className="headline mt-4 text-4xl">You&apos;re all set</p>
        <p className="mt-3 text-lg text-muted">Your profile is complete. We&apos;ll be in touch when we find a company that matches your profile.</p>
        <Link href="/dashboard" className="btn-primary mt-8">Go to dashboard <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
      {/* Progress */}
      <nav aria-label="Profile steps" className="lg:sticky lg:top-28 lg:self-start">
        <div className="mb-5 h-2 overflow-hidden rounded-full bg-white/60" aria-hidden="true">
          <div className="h-full rounded-full bg-ink transition-[width] duration-300" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
        <ol className="flex gap-2 overflow-x-auto lg:flex-col">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                disabled={i > step}
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={`flex min-h-11 w-full items-center gap-3 whitespace-nowrap rounded-full px-4 text-left font-semibold transition-colors ${i === step ? "bg-ink text-mist" : i < step ? "cursor-pointer hover:bg-white/60" : "text-muted"} disabled:cursor-not-allowed`}
              >
                <span className={`grid size-7 place-items-center rounded-full text-sm ${i === step ? "bg-white text-ink" : i < step ? "bg-ink text-mist" : "border border-line"}`}>{i < step ? "✓" : i + 1}</span>
                {s}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <form onSubmit={next} noValidate={false}>
        <h2 className="font-display text-3xl font-bold">{STEPS[step]}</h2>

        {step === 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="flex items-center gap-5 sm:col-span-2">
              <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-full bg-paper-deep">
                {photo ? <Image src={photo} alt="Your profile photo" fill className="object-cover" unoptimized /> : <Camera className="size-8 text-muted" aria-hidden="true" />}
              </div>
              <div>
                <label htmlFor="photo" className="btn-outline cursor-pointer">Upload photo</label>
                <input id="photo" type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) void shrinkImage(f).then(setPhoto); }} />
                <p className="mt-2 text-sm text-muted">A clear, friendly headshot. JPG or PNG.</p>
              </div>
            </div>
            <Field id="display" label="Creator / display name" required><input id="display" defaultValue={v("display")} required readOnly={lockName} aria-describedby={lockName ? "display-locked" : undefined} className={`field ${lockName ? "cursor-not-allowed opacity-70" : ""}`} />{lockName && <p id="display-locked" className="mt-1.5 text-sm text-muted">Names can&apos;t be changed.</p>}</Field>
            <Field id="phone" label="Phone / WhatsApp" required><input id="phone" defaultValue={v("phone")} type="tel" required autoComplete="tel" placeholder="Include your country code" className="field" /></Field>
            <Field id="country" label="Country" required><input id="country" defaultValue={v("country")} required autoComplete="country-name" placeholder="Where you live" className="field" /></Field>
            <Field id="gender" label="Gender">
              <select id="gender" defaultValue={v("gender")} className="field cursor-pointer">
                <option value="">Prefer not to say</option>
                <option>Female</option><option>Male</option><option>Non-binary</option>
              </select>
            </Field>
            <Field id="dob" label="Date of birth" required help="You must be 18 or older to join."><input id="dob" defaultValue={v("dob")} type="date" required className="field" /></Field>
            <Field id="languages" label="Languages you create in"><input id="languages" defaultValue={v("languages")} placeholder="English, Spanish, French…" className="field" /></Field>
            <div className="sm:col-span-2">
              <Field id="bio" label="Short bio" required help="What do you make, and who watches it? 2–3 sentences."><textarea id="bio" defaultValue={v("bio")} required rows={4} maxLength={400} className="field" /></Field>
            </div>
          </div>
        )}

        {step === 1 && (
          <fieldset className="mt-8" aria-describedby="niche-help">
            <legend className="field-label">Pick up to 4 niches <span className="text-muted">*</span></legend>
            <p id="niche-help" className="text-sm text-muted">{niches.length}/4 selected</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {NICHES.map((n) => {
                const on = niches.includes(n);
                return (
                  <button key={n} type="button" aria-pressed={on} onClick={() => toggleNiche(n)}
                    className={`min-h-11 cursor-pointer rounded-full border-2 px-5 font-semibold transition-colors ${on ? "border-ink bg-ink text-mist" : "border-white/80 bg-white/60 backdrop-blur-md hover:border-ink"}`}>
                    {n}
                  </button>
                );
              })}
            </div>
            {nicheError && <p role="alert" className="mt-4 font-semibold text-ink">Choose at least one niche to continue.</p>}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <Field id="content-types" label="Content you make">
                <select id="content-types" defaultValue={v("content-types") || undefined} className="field cursor-pointer">
                  <option>Short-form video</option><option>Long-form video</option><option>Photography</option><option>UGC for ads</option><option>Podcasts</option><option>Writing / threads</option>
                </select>
              </Field>
              <Field id="audience" label="Who is your audience?" help="For example: students in your city, young mums, gamers."><input id="audience" defaultValue={v("audience")} className="field" /></Field>
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <div className="mt-8 space-y-4">
            <p className="text-muted">Add the accounts you want companies to see. They become links straight to your pages.</p>
            <SocialsEditor socials={socials} onChange={setSocials} />
          </div>
        )}

        {step === 3 && (
          <div className="mt-8 space-y-6">
            <p className="text-muted">Link to 1–5 pieces of work you&apos;re proud of: posts, brand collabs, a reel or a showreel.</p>
            {links.map((l, i) => (
              <div key={i} className="flex items-end gap-3">
                <div className="flex-1">
                  <Field id={`link-${i}`} label={`Portfolio link ${i + 1}`} required={i === 0}>
                    <input id={`link-${i}`} type="url" inputMode="url" required={i === 0} placeholder="https://" value={l} onChange={(e) => setLinks(links.map((x, j) => j === i ? e.target.value : x))} className="field" />
                  </Field>
                </div>
                {i > 0 && (
                  <button type="button" onClick={() => setLinks(links.filter((_, j) => j !== i))} aria-label={`Remove link ${i + 1}`} className="btn px-3 text-muted hover:bg-white/60 hover:text-ink"><Trash2 className="size-5" /></button>
                )}
              </div>
            ))}
            {links.length < 5 && (
              <button type="button" onClick={() => setLinks([...links, ""])} className="btn-outline"><Plus className="size-4" aria-hidden="true" /> Add link</button>
            )}
            <Field id="brands" label="What kind of companies would you like to be matched with?" help="For example: skincare, fintech, restaurants, fashion.">
              <textarea id="brands" defaultValue={v("brands")} rows={3} className="field" />
            </Field>
          </div>
        )}

        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-8 sm:flex-row sm:justify-between">
          {step > 0 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="btn px-4 hover:bg-white/60"><ArrowLeft className="size-4" aria-hidden="true" /> Back</button>
          ) : <span />}
          <button type="submit" className="btn-dark">
            {step === STEPS.length - 1 ? "Finish profile" : "Save and continue"} <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ id, label, required, help, children }: { id: string; label: string; required?: boolean; help?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label} {required && <span className="text-muted">*</span>}</label>
      {children}
      {help && <p className="mt-1.5 text-sm text-muted">{help}</p>}
    </div>
  );
}
