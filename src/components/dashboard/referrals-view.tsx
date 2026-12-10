"use client";

import { useState } from "react";
import { Check, Copy, Share2, Users } from "lucide-react";
import { useCreator } from "@/lib/creator-store";
import { DashHeading } from "./ui";

export function ReferralsView() {
  const creator = useCreator();
  const [copied, setCopied] = useState(false);
  if (!creator) return null;

  const code = (creator.profile?.display || creator.name || creator.email || "creator")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 24) || "creator";
  const link = `${typeof window !== "undefined" ? window.location.origin : ""}/signup?ref=${code}`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };
  const share = () => { void navigator.share?.({ title: "Join CONTEXT", text: "Join me on CONTEXT and get matched with companies that fit your content.", url: link }).catch(() => {}); };

  return (
    <>
      <DashHeading title="Referrals" intro="Know creators who would be a good fit? Invite them to join CONTEXT." />

      <section data-animate="fade-up" className="mt-10">
        <h2 className="font-display text-2xl font-bold">Your invite link</h2>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input readOnly value={link} aria-label="Your invite link" className="field flex-1 font-mono text-sm" onFocus={(e) => e.currentTarget.select()} />
          <button type="button" onClick={copy} className="btn-dark">
            {copied ? <><Check className="size-4" aria-hidden="true" /> Copied</> : <><Copy className="size-4" aria-hidden="true" /> Copy link</>}
          </button>
          {typeof navigator !== "undefined" && "share" in navigator && (
            <button type="button" onClick={share} className="btn-outline"><Share2 className="size-4" aria-hidden="true" /> Share</button>
          )}
        </div>
        <p className="mt-3 text-sm text-muted" aria-live="polite">{copied ? "Link copied to your clipboard." : "Share it with creators you think would be a good fit."}</p>
      </section>

      <section data-animate="fade-up" className="mt-12 flex flex-col items-center border-t border-ink/10 px-6 pt-14 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-ink text-mist"><Users className="size-7" aria-hidden="true" /></span>
        <h2 className="mt-6 font-display text-2xl font-bold">No referrals yet</h2>
        <p className="mt-2 max-w-md text-muted">Creators who sign up with your link will be listed here.</p>
      </section>
    </>
  );
}
