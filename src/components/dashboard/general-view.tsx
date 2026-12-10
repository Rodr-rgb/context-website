"use client";

import Link from "next/link";
import { ArrowUpRight, Check, CheckCircle2, Search, Send, Users } from "lucide-react";
import { useCreator } from "@/lib/creator-store";
import { DashHeading } from "./ui";

export function GeneralView() {
  const creator = useCreator();
  if (!creator) return null;
  const p = creator.profile;
  const first = (p?.display || creator.name || "").trim().split(/\s+/)[0];

  // Real counts only: there is no backend yet, so everything starts at zero.
  const tiles = [
    { label: "Opportunities", value: 0, href: "/dashboard/opportunities", icon: Search },
    { label: "Applied", value: 0, href: "/dashboard/journey", icon: Send },
    { label: "Accepted", value: 0, href: "/dashboard/journey/accepted", icon: CheckCircle2 },
  ];

  const steps = [
    { label: "Create your account", done: true, href: undefined },
    { label: "Complete your profile", done: !!creator.profileComplete, href: "/profile" },
    { label: "Add at least 3 portfolio links", done: (p?.links?.length ?? 0) >= 3, href: "/dashboard/profile" },
    { label: "Invite a creator friend", done: false, href: "/dashboard/referrals" },
  ];

  return (
    <>
      <DashHeading
        title={first ? <>Welcome back, {first}!</> : "Welcome back!"}
        intro="Your matches, applications and profile, all in one place."
      />

      <section aria-label="Overview" data-animate="items" className="mt-10 grid gap-8 border-y border-ink/10 py-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ink/10">
        {tiles.map(({ label, value, href, icon: Icon }) => (
          <Link key={label} href={href} className="group flex items-center justify-between sm:px-8 sm:first:pl-0 sm:last:pr-0">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{label}</p>
              <p className="mt-2 font-display text-5xl font-extrabold">{value}</p>
            </div>
            <span className="grid size-12 place-items-center rounded-full bg-ink text-mist transition-transform group-hover:-rotate-12">
              <Icon className="size-5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </section>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <section data-animate="fade-up">
          <h2 className="font-display text-2xl font-bold">Your matches</h2>
          <p className="mt-2 text-muted">
            We&apos;re looking at your niches{p?.niches?.length ? <> ({p.niches.join(", ")})</> : null} and audience. When a company&apos;s brief fits, it will appear under Opportunities.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span className="relative flex size-3">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink/40" />
              <span className="relative inline-flex size-3 rounded-full bg-ink" />
            </span>
            <p className="font-medium">No matches yet. We&apos;ll let you know as soon as there is one.</p>
          </div>
          <Link href="/dashboard/opportunities" className="btn-outline mt-6">Go to opportunities <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </section>

        <section data-animate="fade-up">
          <h2 className="font-display text-2xl font-bold">Get match-ready</h2>
          <p className="mt-2 text-muted">A fuller profile helps us find the right fit for you.</p>
          <ul className="mt-6 space-y-3">
            {steps.map((s) => (
              <li key={s.label} className="flex items-center gap-3">
                <span className={`grid size-7 shrink-0 place-items-center rounded-full ${s.done ? "bg-ink text-mist" : "border-2 border-ink/20"}`}>
                  {s.done && <Check className="size-4" aria-hidden="true" />}
                </span>
                {s.done || !s.href ? (
                  <span className={s.done ? "text-muted line-through" : ""}>{s.label}</span>
                ) : (
                  <Link href={s.href} className="font-medium underline-offset-4 hover:underline">{s.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section data-animate="fade-up" className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-ink/10 pt-10 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-mist"><Users className="size-5" aria-hidden="true" /></span>
          <div>
            <h2 className="font-display text-xl font-bold">Know a creator who&apos;d fit in?</h2>
            <p className="text-muted">Share your invite link and help them get matched too.</p>
          </div>
        </div>
        <Link href="/dashboard/referrals" className="btn-dark">Invite a creator</Link>
      </section>
    </>
  );
}
