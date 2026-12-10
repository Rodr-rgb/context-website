"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle2, Send, XCircle } from "lucide-react";

export const JOURNEY_TABS = [
  { href: "/dashboard/journey", label: "Applied", icon: Send },
  { href: "/dashboard/journey/accepted", label: "Accepted", icon: CheckCircle2 },
  { href: "/dashboard/journey/denied", label: "Denied", icon: XCircle },
] as const;

/** Sub-tabs inside My journey: plain underlined tabs, no boxes. */
export function JourneyTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="My journey" className="mt-8 border-b border-ink/10">
      <ul className="-mb-px flex gap-6 overflow-x-auto [scrollbar-width:none]">
        {JOURNEY_TABS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? "page" : undefined}
                className={`flex min-h-12 items-center gap-2 whitespace-nowrap border-b-2 px-1 font-semibold transition-colors ${active ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"}`}>
                <Icon className="size-4" aria-hidden="true" /> {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
