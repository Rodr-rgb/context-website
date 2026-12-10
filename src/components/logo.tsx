"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { asset } from "@/lib/asset";

/** Wolf mark rendered as a CSS mask so it can take any colour (ink on light, paper on dark). */
/** Always goes to the homepage; on the homepage itself it glides back to the top. */
export function Logo({ tone = "ink", className = "", markOnly = false, onClick }: { tone?: "ink" | "paper"; className?: string; markOnly?: boolean; onClick?: () => void }) {
  const pathname = usePathname();
  const handleClick = (e: React.MouseEvent) => {
    onClick?.();
    if (pathname === "/") {
      e.preventDefault();
      const lenis = (window as unknown as { lenis?: { scrollTo(t: number): void } }).lenis;
      if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const color = tone === "ink" ? "bg-ink" : "bg-paper";
  const text = tone === "ink" ? "text-ink" : "text-paper";
  return (
    <Link href="/" onClick={handleClick} aria-label="CONTEXT home" className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className={`block h-9 w-[26px] ${color}`}
        style={{
          maskImage: `url(${asset("/images/logo-mark.png")})`,
          WebkitMaskImage: `url(${asset("/images/logo-mark.png")})`,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      />
      {!markOnly && <span className={`font-display text-xl font-extrabold tracking-[0.14em] ${text}`}>CONTEXT</span>}
    </Link>
  );
}
