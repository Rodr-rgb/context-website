"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";

const NAV = [
  { href: "/creators", label: "For Creators" },
  { href: "/companies", label: "For Companies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the page changes
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) { setLastPath(pathname); setOpen(false); }

  useEffect(() => {
    const lenis = (window as unknown as { lenis?: { stop(): void; start(): void } }).lenis;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop(); else lenis?.start();
    return () => { document.body.style.overflow = ""; lenis?.start(); };
  }, [open]);

  return (
    <header data-scrolled={scrolled} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="nav-dissolve" aria-hidden="true" />
      {/* Floating frosted-glass bar: always visible; the page dissolves into it as you scroll */}
      <div className="glass relative mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-6 rounded-full pl-6 pr-3">
        <Logo onClick={() => setOpen(false)} />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-medium transition-colors hover:bg-white/60 ${active ? "bg-ink text-mist hover:bg-ink" : "text-ink-soft"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className="btn whitespace-nowrap px-4 text-ink hover:bg-white/60">Log in</Link>
          <Link href="/signup" className="btn-dark whitespace-nowrap">Join as a creator</Link>
        </div>
        <button
          type="button"
          className="btn px-3 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" data-lenis-prevent className="glass-strong !bg-white/85 fixed inset-x-3 top-[84px] z-50 h-[calc(100dvh-96px)] overflow-y-auto rounded-3xl text-ink sm:inset-x-5 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1 px-6 py-6">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-ink/10 py-4 font-display text-3xl font-bold">
                {item.label}
              </Link>
            ))}
            <div className="mt-8 grid gap-3">
              <Link href="/signup" onClick={() => setOpen(false)} className="btn-primary">Join as a creator</Link>
              <Link href="/login" onClick={() => setOpen(false)} className="btn-outline-light">Log in</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
