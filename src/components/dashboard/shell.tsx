"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronsLeft, ChevronsRight, CircleHelp, LogOut } from "lucide-react";
import { Logo } from "@/components/logo";
import { initials, logOut, useCreator } from "@/lib/creator-store";
import { useSettings } from "@/lib/settings-store";
import { DASHBOARD_NAV } from "./nav";

/**
 * Creator dashboard frame: a frosted-glass side panel (collapsible on desktop, tabs on
 * mobile) and the page content beside it. Pages only show once a creator is signed in.
 */
export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const creator = useCreator();
  const [collapsed, setCollapsed] = useState(false);
  const tabsRef = useRef<HTMLElement>(null);
  const { theme, reduceMotion } = useSettings();

  // Apply the creator's appearance settings while the dashboard is open (cleared on the public site)
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => { root.dataset.dashTheme = theme === "dark" || (theme === "system" && mq.matches) ? "dark" : "light"; };
    apply();
    mq.addEventListener("change", apply);
    return () => { mq.removeEventListener("change", apply); delete root.dataset.dashTheme; };
  }, [theme]);
  useEffect(() => {
    const root = document.documentElement;
    if (reduceMotion) root.dataset.dashMotion = "reduced"; else delete root.dataset.dashMotion;
    return () => { delete root.dataset.dashMotion; };
  }, [reduceMotion]);

  // On mobile, keep the current tab in view in the scrollable tab row
  useEffect(() => {
    tabsRef.current?.querySelector<HTMLElement>('[aria-current="page"]')?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [pathname]);

  const isActive = (href: string) => (href === "/dashboard" ? pathname === href : pathname.startsWith(href));
  const name = creator?.profile?.display || creator?.name || "";
  const signOut = () => { logOut(); router.push("/"); };

  return (
    <div className="flex min-h-dvh gap-4 p-3 sm:p-4">
      {/* Side panel (desktop) */}
      <aside
        className={`glass-strong sticky top-4 hidden h-[calc(100dvh-2rem)] shrink-0 flex-col rounded-[2rem] p-4 transition-[width] duration-300 lg:flex ${collapsed ? "w-[88px]" : "w-[264px]"}`}
        aria-label="Dashboard"
      >
        <div className={`flex items-center ${collapsed ? "flex-col gap-4" : "justify-between"} px-2 pt-2`}>
          <Logo markOnly={collapsed} />
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand side panel" : "Collapse side panel"}
            className="glass grid size-9 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/80"
          >
            {collapsed ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
          </button>
        </div>

        <nav className="mt-8 flex-1">
          <ul className="space-y-1">
            {DASHBOARD_NAV.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    title={collapsed ? label : undefined}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center gap-3 rounded-2xl px-3.5 font-medium transition-colors ${collapsed ? "justify-center" : ""} ${active ? "bg-ink text-mist shadow-[0_10px_30px_-12px_rgba(17,18,20,0.55)]" : "text-ink-soft hover:bg-white/70"}`}
                  >
                    <Icon className="size-5 shrink-0" aria-hidden="true" />
                    {!collapsed && label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-1 border-t border-ink/10 pt-4">
          <SideLink href="/contact" icon={<CircleHelp className="size-5" aria-hidden="true" />} label="Support" collapsed={collapsed} />
          <button
            type="button"
            onClick={signOut}
            title={collapsed ? "Log out" : undefined}
            className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-2xl px-3.5 font-medium text-ink-soft transition-colors hover:bg-white/70 ${collapsed ? "justify-center" : ""}`}
          >
            <LogOut className="size-5" aria-hidden="true" />
            {!collapsed && "Log out"}
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Top bar (mobile): logo, avatar and scrollable tabs */}
        <div className="glass-strong sticky top-3 z-40 mb-4 rounded-[1.75rem] p-3 lg:hidden">
          <div className="flex items-center justify-between px-2">
            <Logo />
            <Avatar name={name} photo={creator?.profile?.photo} />
          </div>
          <nav ref={tabsRef} aria-label="Dashboard" className="-mx-1 mt-3 overflow-x-auto [scrollbar-width:none]" data-lenis-prevent>
            <ul className="flex gap-1 px-1">
              {DASHBOARD_NAV.map(({ href, label, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link href={href} aria-current={active ? "page" : undefined}
                      className={`flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium ${active ? "bg-ink text-mist" : "text-ink-soft hover:bg-white/70"}`}>
                      <Icon className="size-4" aria-hidden="true" /> {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <main id="main" className="mx-auto max-w-6xl px-1 pb-12 sm:px-4 lg:pt-4">
          {creator === undefined && (
            <div className="space-y-4" aria-busy="true" aria-label="Loading your dashboard">
              <div className="h-12 w-2/3 animate-pulse rounded-2xl bg-white/60" />
              <div className="h-40 animate-pulse rounded-3xl bg-white/50" />
            </div>
          )}
          {creator === null && <SignedOut />}
          {/* Always rendered (hidden until a creator is signed in) so pages stay prerenderable */}
          <div hidden={!creator}>
            <div className="mb-2 hidden justify-end lg:flex">
              <Link href="/dashboard/profile" aria-label="Your profile"><Avatar name={name} photo={creator?.profile?.photo} /></Link>
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function SideLink({ href, icon, label, collapsed }: { href: string; icon: ReactNode; label: string; collapsed: boolean }) {
  return (
    <Link href={href} title={collapsed ? label : undefined}
      className={`flex min-h-11 items-center gap-3 rounded-2xl px-3.5 font-medium text-ink-soft transition-colors hover:bg-white/70 ${collapsed ? "justify-center" : ""}`}>
      {icon}
      {!collapsed && label}
    </Link>
  );
}

export function Avatar({ name, photo, size = 44 }: { name: string; photo?: string; size?: number }) {
  return (
    <span className="glass relative grid shrink-0 place-items-center overflow-hidden rounded-full font-display font-bold text-ink" style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {photo ? <Image src={photo} alt="" fill className="object-cover" unoptimized /> : initials(name)}
    </span>
  );
}

function SignedOut() {
  return (
    <div className="mx-auto mt-16 max-w-xl text-center">
      <p className="headline text-4xl">You&apos;re not logged in</p>
      <p className="mt-3 text-lg text-muted">Log in or create a creator account to see your dashboard.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/login" className="btn-dark">Log in</Link>
        <Link href="/signup" className="btn-outline">Join as a creator</Link>
      </div>
    </div>
  );
}
