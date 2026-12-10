// Placeholder handles: replace with CONTEXT's real accounts.
const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/", short: "IG" },
  { label: "TikTok", href: "https://tiktok.com/", short: "TT" },
  { label: "YouTube", href: "https://youtube.com/", short: "YT" },
  { label: "X", href: "https://x.com/", short: "X" },
  { label: "LinkedIn", href: "https://linkedin.com/", short: "IN" },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`CONTEXT on ${s.label}`}
            className="grid size-11 place-items-center rounded-full border border-current/25 text-xs font-bold transition-colors hover:border-ink hover:bg-ink hover:text-mist"
          >
            {s.short}
          </a>
        </li>
      ))}
    </ul>
  );
}
