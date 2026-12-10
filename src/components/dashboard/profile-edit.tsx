"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Camera, Lock, Plus, Trash2 } from "lucide-react";
import { NICHES } from "@/lib/data";
import { shrinkImage, updateDetails, type Creator, type Social } from "@/lib/creator-store";
import { socialUrl } from "@/lib/socials";
import { SocialsEditor } from "@/components/socials-editor";

const CONTENT_TYPES = ["Short-form video", "Long-form video", "Photography", "UGC for ads", "Podcasts", "Writing / threads"];

/** Edits every profile detail except the creator's names, which stay locked. */
export function ProfileEdit({ creator, onDone }: { creator: Creator; onDone: (saved: boolean) => void }) {
  const p = creator.profile ?? {};
  const [photo, setPhoto] = useState(p.photo);
  const [niches, setNiches] = useState<string[]>(p.niches ?? []);
  const [socials, setSocials] = useState<Social[]>(p.socials?.length ? p.socials : [{ platform: "TikTok", handle: "", followers: "" }]);
  const [links, setLinks] = useState<string[]>(p.links?.length ? p.links : [""]);
  const [nicheError, setNicheError] = useState(false);

  const toggleNiche = (n: string) => {
    setNicheError(false);
    setNiches((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : cur.length < 4 ? [...cur, n] : cur));
  };

  const save = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!niches.length) { setNicheError(true); return; }
    const f = new FormData(e.currentTarget);
    const val = (k: string) => String(f.get(k) ?? "").trim();
    updateDetails(val("email"), {
      photo,
      phone: val("phone"), country: val("country"), gender: val("gender"), dob: val("dob"),
      languages: val("languages"), bio: val("bio"), niches, contentTypes: val("contentTypes"),
      audience: val("audience"), brands: val("brands"),
      socials: socials.filter((x) => x.handle.trim() && socialUrl(x.platform, x.handle)),
      links: links.map((l) => l.trim()).filter(Boolean),
    });
    onDone(true);
  };

  return (
    <form onSubmit={save} className="mt-10 space-y-12" aria-label="Edit your profile">
      <Block title="Name">
        <div className="grid gap-6 sm:grid-cols-2">
          <Locked label="Full name" value={creator.name} />
          <Locked label="Creator / display name" value={p.display} />
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted"><Lock className="size-4" aria-hidden="true" /> Names can&apos;t be changed. Contact us if yours needs fixing.</p>
      </Block>

      <Block title="Photo and about">
        <div className="flex items-center gap-5">
          <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-full bg-white/60">
            {photo ? <Image src={photo} alt="Your profile photo" fill className="object-cover" unoptimized /> : <Camera className="size-8 text-muted" aria-hidden="true" />}
          </div>
          <div className="flex flex-wrap gap-3">
            <label htmlFor="edit-photo" className="btn-outline cursor-pointer">Change photo</label>
            <input id="edit-photo" type="file" accept="image/*" className="sr-only" onChange={(e) => { const file = e.target.files?.[0]; if (file) void shrinkImage(file).then(setPhoto); }} />
            {photo && <button type="button" onClick={() => setPhoto(undefined)} className="btn px-4 hover:bg-white/60">Remove</button>}
          </div>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field id="bio" label="Short bio" required><textarea id="bio" name="bio" required rows={4} maxLength={400} defaultValue={p.bio} className="field" /></Field>
          </div>
          <Field id="languages" label="Languages you create in"><input id="languages" name="languages" defaultValue={p.languages} className="field" /></Field>
          <Field id="gender" label="Gender">
            <select id="gender" name="gender" defaultValue={p.gender ?? ""} className="field cursor-pointer">
              <option value="">Prefer not to say</option>
              <option>Female</option><option>Male</option><option>Non-binary</option>
            </select>
          </Field>
          <Field id="dob" label="Date of birth" required><input id="dob" name="dob" type="date" required defaultValue={p.dob} className="field" /></Field>
        </div>
      </Block>

      <Block title="Contact">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="email" label="Email" required><input id="email" name="email" type="email" required autoComplete="email" defaultValue={creator.email} className="field" /></Field>
          <Field id="phone" label="Phone / WhatsApp" required><input id="phone" name="phone" type="tel" required autoComplete="tel" defaultValue={p.phone} placeholder="Include your country code" className="field" /></Field>
          <Field id="country" label="Country" required><input id="country" name="country" required autoComplete="country-name" defaultValue={p.country} className="field" /></Field>
        </div>
      </Block>

      <Block title="Content">
        <fieldset aria-describedby="edit-niche-help">
          <legend className="field-label">Niches, up to 4 <span className="text-muted">*</span></legend>
          <p id="edit-niche-help" className="text-sm text-muted">{niches.length}/4 selected</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {NICHES.map((n) => {
              const on = niches.includes(n);
              return (
                <button key={n} type="button" aria-pressed={on} onClick={() => toggleNiche(n)}
                  className={`min-h-11 cursor-pointer rounded-full border-2 px-5 font-semibold transition-colors ${on ? "border-ink bg-ink text-mist" : "border-ink/15 hover:border-ink"}`}>
                  {n}
                </button>
              );
            })}
          </div>
          {nicheError && <p role="alert" className="mt-3 font-semibold">Choose at least one niche.</p>}
        </fieldset>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Field id="contentTypes" label="Content you make">
            <select id="contentTypes" name="contentTypes" defaultValue={p.contentTypes ?? CONTENT_TYPES[0]} className="field cursor-pointer">
              {CONTENT_TYPES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field id="audience" label="Who is your audience?"><input id="audience" name="audience" defaultValue={p.audience} className="field" /></Field>
          <div className="sm:col-span-2">
            <Field id="brands" label="Companies you'd like to work with"><textarea id="brands" name="brands" rows={3} defaultValue={p.brands} className="field" /></Field>
          </div>
        </div>
      </Block>

      <Block title="Social accounts">
        <SocialsEditor socials={socials} onChange={setSocials} idPrefix="edit" />
      </Block>

      <Block title="Portfolio">
        <div className="space-y-4">
          {links.map((l, i) => (
            <div key={i} className="flex items-end gap-3">
              <div className="flex-1">
                <Field id={`edit-link-${i}`} label={`Portfolio link ${i + 1}`} required={i === 0}>
                  <input id={`edit-link-${i}`} type="url" inputMode="url" required={i === 0} placeholder="https://" value={l} onChange={(e) => setLinks(links.map((x, j) => (j === i ? e.target.value : x)))} className="field" />
                </Field>
              </div>
              {i > 0 && (
                <button type="button" onClick={() => setLinks(links.filter((_, j) => j !== i))} aria-label={`Remove link ${i + 1}`} className="btn px-3 text-muted hover:bg-white/60 hover:text-ink"><Trash2 className="size-5" /></button>
              )}
            </div>
          ))}
          {links.length < 5 && <button type="button" onClick={() => setLinks([...links, ""])} className="btn-outline"><Plus className="size-4" aria-hidden="true" /> Add link</button>}
        </div>
      </Block>

      <div className="flex flex-col-reverse gap-3 border-t border-ink/10 pt-8 sm:flex-row sm:justify-end">
        <button type="button" onClick={() => onDone(false)} className="btn px-5 hover:bg-white/60">Cancel</button>
        <button type="submit" className="btn-dark">Save changes</button>
      </div>
    </form>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Locked({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="field-label">{label}</p>
      <p className="flex min-h-12 items-center gap-2 border-b border-ink/10 font-medium">{value || <span className="text-muted">Not added</span>}</p>
    </div>
  );
}

function Field({ id, label, required, children }: { id: string; label: string; required?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label} {required && <span className="text-muted">*</span>}</label>
      {children}
    </div>
  );
}
