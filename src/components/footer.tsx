import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "./logo";
import { SocialLinks } from "./social-links";

const COLS = [
  { title: "Creators", links: [["Join CONTEXT", "/signup"], ["How it works", "/creators"]] },
  { title: "Companies", links: [["Find creators", "/companies"], ["What we match", "/companies#what-we-match"], ["Get matched", "/companies#get-matched"]] },
  { title: "Company", links: [["About us", "/about"], ["Contact", "/contact"], ["FAQs", "/creators#faq"]] },
] as const;

export function Footer() {
  return (
    <footer className="glass-soft mt-0 text-ink">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-muted">
            The creator matching platform. We connect content creators with the companies that fit them.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink-soft">
            <li className="flex items-center gap-3"><Mail className="size-4 text-muted" aria-hidden="true" /> hello@context.co.ke</li>
          </ul>
        </div>
        {COLS.map((col) => (
          <div key={col.title}>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-muted">{col.title}</h2>
            <ul className="mt-5 space-y-3">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-ink-soft transition-colors hover:text-ink">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink/10">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>© 2026 CONTEXT. All rights reserved.</p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
