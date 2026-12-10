import Link from "next/link";
import type { ReactNode } from "react";

export function DashHeading({ title, intro }: { title: ReactNode; intro?: ReactNode }) {
  return (
    <div data-animate="fade-up">
      <h1 className="headline text-4xl sm:text-5xl">{title}</h1>
      {intro && <p className="mt-3 max-w-2xl text-lg text-muted">{intro}</p>}
    </div>
  );
}

/** Honest empty state: says what will appear here and when, never shows made-up items. */
export function EmptyState({ icon, title, body, action, plain }: { icon: ReactNode; title: string; body: string; action?: { href: string; label: string }; plain?: boolean }) {
  return (
    <div data-animate="fade-up" className={`flex flex-col items-center px-6 text-center ${plain ? "mt-4 pt-12" : "mt-12 border-t border-ink/10 pt-16"}`}>
      <span className="grid size-16 place-items-center rounded-full bg-ink text-mist">{icon}</span>
      <h2 className="mt-6 font-display text-2xl font-bold">{title}</h2>
      <p className="mt-2 max-w-md text-muted">{body}</p>
      {action && <Link href={action.href} className="btn-outline mt-8">{action.label}</Link>}
    </div>
  );
}
