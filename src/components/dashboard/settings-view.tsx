"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Download, LogOut, Monitor, Moon, Sun, Trash2 } from "lucide-react";
import { deleteAccount, logOut, useCreator } from "@/lib/creator-store";
import { updateSettings, useSettings, type Settings, type Theme } from "@/lib/settings-store";
import { DashHeading } from "./ui";

const THEMES: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "Match my device", icon: Monitor },
];

export function SettingsView() {
  const creator = useCreator();
  const settings = useSettings();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);
  if (!creator) return null;

  const save = (patch: Partial<Settings>) => {
    updateSettings(patch);
    setSaved(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSaved(false), 2000);
  };
  const notify = (key: keyof Settings["notify"], on: boolean) => save({ notify: { ...settings.notify, [key]: on } });

  const downloadData = () => {
    const data = { account: { ...creator, loggedIn: undefined }, settings, exportedAt: new Date().toISOString() };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "context-my-data.json" });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <DashHeading title="Settings" intro="Choose how your dashboard looks, how we match you and what we tell you about." />
      <p role="status" aria-live="polite" className={`mt-4 h-6 font-semibold transition-opacity ${saved ? "opacity-100" : "opacity-0"}`}>
        {saved ? "Saved" : ""}
      </p>

      <Group title="Appearance" intro="Changes how the dashboard looks on this device.">
        <div>
          <p id="theme-label" className="font-semibold">Theme</p>
          <div role="radiogroup" aria-labelledby="theme-label" className="mt-3 flex flex-wrap gap-2">
            {THEMES.map(({ value, label, icon: Icon }) => {
              const on = settings.theme === value;
              return (
                <button key={value} type="button" role="radio" aria-checked={on} onClick={() => save({ theme: value })}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 px-5 font-semibold transition-colors ${on ? "border-ink bg-ink text-mist" : "border-ink/15 text-ink-soft hover:border-ink/40"}`}>
                  <Icon className="size-4" aria-hidden="true" /> {label}
                </button>
              );
            })}
          </div>
        </div>
        <Toggle label="Reduce motion" hint="Turns off the fades and slide-ins in your dashboard." on={settings.reduceMotion} onChange={(v) => save({ reduceMotion: v })} />
      </Group>

      <Group title="Matching" intro="Control whether companies can find you.">
        <Toggle label="Open to new matches" hint="Turn this off when you're busy. We'll pause new matches until you turn it back on." on={settings.openToMatches} onChange={(v) => save({ openToMatches: v })} />
        <Toggle label="Show my profile to companies" hint="When this is off, your profile is hidden from companies, even for matches you already have." on={settings.profileVisible} onChange={(v) => save({ profileVisible: v })} />
      </Group>

      <Group title="Email notifications" intro={<>Pick what we email you about at <span className="font-semibold text-ink">{creator.email}</span>.</>}>
        <Toggle label="New matches" hint="When a company is matched with you." on={settings.notify.matches} onChange={(v) => notify("matches", v)} />
        <Toggle label="Application updates" hint="When a company replies to something you applied to." on={settings.notify.applications} onChange={(v) => notify("applications", v)} />
        <Toggle label="Referrals" hint="When someone joins CONTEXT with your invite." on={settings.notify.referrals} onChange={(v) => notify("referrals", v)} />
        <Toggle label="Tips and CONTEXT news" hint="Occasional ideas to strengthen your profile, and what's new." on={settings.notify.news} onChange={(v) => notify("news", v)} />
      </Group>

      <Group title="Your account" intro="Your email and profile details can be changed on the Profile tab.">
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={downloadData} className="btn-outline"><Download className="size-4" aria-hidden="true" /> Download my data</button>
          <button type="button" onClick={() => { logOut(); router.push("/"); }} className="btn-outline"><LogOut className="size-4" aria-hidden="true" /> Log out</button>
        </div>
      </Group>

      <DeleteAccount onDeleted={() => router.push("/")} />
    </>
  );
}

function Group({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section data-animate="fade-up" className="mt-8 grid gap-6 border-t border-ink/10 pt-8 lg:grid-cols-[280px_1fr] lg:gap-12">
      <div>
        <h2 className="font-display text-2xl font-bold">{title}</h2>
        {intro && <p className="mt-1 text-muted">{intro}</p>}
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

function Toggle({ label, hint, on, onChange }: { label: string; hint?: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div>
        <p className="font-semibold">{label}</p>
        {hint && <p className="mt-0.5 text-sm text-muted">{hint}</p>}
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}
        className={`relative mt-0.5 h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors ${on ? "bg-ink" : "bg-ink/20"}`}>
        <span className={`absolute top-1 left-1 size-5 rounded-full bg-mist shadow transition-transform ${on ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}

function DeleteAccount({ onDeleted }: { onDeleted: () => void }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const ready = typed.trim().toUpperCase() === "DELETE";

  return (
    <section data-animate="fade-up" className="mt-8 grid gap-6 border-t border-ink/10 pt-8 lg:grid-cols-[280px_1fr] lg:gap-12">
      <div>
        <h2 className="font-display text-2xl font-bold">Delete account</h2>
        <p className="mt-1 text-muted">Permanently removes your account, profile and settings.</p>
      </div>
      <div>
        {!open ? (
          <button type="button" onClick={() => setOpen(true)} className="btn-outline"><Trash2 className="size-4" aria-hidden="true" /> Delete my account</button>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (ready) { deleteAccount(); onDeleted(); } }} className="max-w-md">
            <p className="font-semibold">Are you sure? This can&apos;t be undone.</p>
            <p className="mt-1 text-sm text-muted">Your profile, matches and preferences will be gone for good. Type DELETE to confirm.</p>
            <label htmlFor="confirm-delete" className="sr-only">Type DELETE to confirm</label>
            <input id="confirm-delete" className="field mt-4" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" placeholder="DELETE" />
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button type="submit" disabled={!ready} className="btn-dark"><Trash2 className="size-4" aria-hidden="true" /> Delete forever</button>
              <button type="button" onClick={() => { setOpen(false); setTyped(""); }} className="btn-outline">Keep my account</button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
