"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ExternalLink, LogOut, Pencil } from "lucide-react";
import { logOut, useCreator } from "@/lib/creator-store";
import { socialLabel, socialUrl } from "@/lib/socials";
import { ProfileEdit } from "./profile-edit";
import { Avatar } from "./shell";
import { DashHeading } from "./ui";

export function ProfileView() {
  const creator = useCreator();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  if (!creator) return null;
  const p = creator.profile ?? {};
  const name = p.display || creator.name || "";

  return (
    <>
      <DashHeading title="Your profile" intro="This is what companies see when we match you." />

      <section data-animate="fade-up" className="mt-10 flex flex-col gap-6 border-b border-ink/10 pb-10 sm:flex-row sm:items-center">
        <Avatar name={name} photo={p.photo} size={96} />
        <div className="flex-1">
          <h2 className="font-display text-3xl font-bold">{name || "Your name"}</h2>
          {creator.name && p.display && creator.name !== p.display && <p className="text-muted">{creator.name}</p>}
          <p className="mt-1 text-muted">{[p.country, creator.email].filter(Boolean).join(" · ")}</p>
          {!!p.niches?.length && (
            <div className="mt-4 flex flex-wrap gap-2">{p.niches.map((n) => <span key={n} className="chip">{n}</span>)}</div>
          )}
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          {!editing && <button type="button" onClick={() => { setEditing(true); setSaved(false); }} className="btn-outline"><Pencil className="size-4" aria-hidden="true" /> Edit details</button>}
          <button type="button" onClick={() => { logOut(); router.push("/"); }} className="btn-dark"><LogOut className="size-4" aria-hidden="true" /> Log out</button>
        </div>
      </section>

      {saved && !editing && <p role="status" className="mt-6 font-semibold">Your changes are saved.</p>}

      {editing ? (
        <ProfileEdit creator={creator} onDone={(didSave) => { setEditing(false); setSaved(didSave); window.scrollTo({ top: 0 }); }} />
      ) : (
      <>
      {!creator.profileComplete && (
        <p data-animate="fade-up" className="mt-6 font-medium">
          Your profile isn&apos;t finished yet. <Link href="/profile" className="underline underline-offset-4">Complete it now</Link> so we can start matching you.
        </p>
      )}

      <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <Panel title="About">
          <Row label="Bio" value={p.bio} />
          <Row label="Languages" value={p.languages} />
          <Row label="Gender" value={p.gender || (creator.profileComplete ? "Prefer not to say" : undefined)} />
          <Row label="Date of birth" value={p.dob ? new Date(p.dob).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) : undefined} />
        </Panel>
        <Panel title="Contact">
          <Row label="Email" value={creator.email} />
          <Row label="Phone / WhatsApp" value={p.phone} />
          <Row label="Country" value={p.country} />
        </Panel>
        <Panel title="Content">
          <Row label="Niches" value={p.niches?.join(", ")} />
          <Row label="Content you make" value={p.contentTypes} />
          <Row label="Audience" value={p.audience} />
          <Row label="Companies you'd like to work with" value={p.brands} />
        </Panel>
        <Panel title="Platforms and work">
          <Row label="Accounts" value={p.socials?.length ? (
            <ul className="space-y-1">{p.socials.map((s, i) => {
              const url = socialUrl(s.platform, s.handle);
              return (
                <li key={i}>
                  <span className="font-semibold">{s.platform}</span>{" "}
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">{socialLabel(s.handle)} <ExternalLink className="size-3.5" aria-hidden="true" /></a>
                  ) : s.handle}
                  {s.followers ? <span className="text-muted"> · {Number(s.followers).toLocaleString()} followers</span> : null}
                </li>
              );
            })}</ul>
          ) : undefined} />
          <Row label="Portfolio" value={p.links?.length ? (
            <ul className="space-y-1">{p.links.map((l) => (
              <li key={l}><a href={l} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 break-all underline underline-offset-4">{l.replace(/^https?:\/\//, "")} <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" /></a></li>
            ))}</ul>
          ) : undefined} />
        </Panel>
      </div>
      </>
      )}
    </>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section data-animate="fade-up">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <dl className="mt-4 divide-y divide-ink/10">{children}</dl>
    </section>
  );
}

function Row({ label, value }: { label: string; value?: ReactNode }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[180px_1fr]">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="font-medium">{value || <span className="text-muted">Not added yet</span>}</dd>
    </div>
  );
}
