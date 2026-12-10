"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Lenis from "lenis";

type WithLenis = { lenis?: Lenis };

/**
 * Site-wide motion, in the spirit of the reference site:
 * - Lenis smooth scrolling
 * - elements marked with data-animate animate in every time they scroll into view and
 *   out again when they leave, in both directions ("fade-up", "scale", or "items" to
 *   stagger an element's children)
 * Daniel asked for the motion to run everywhere, so it does not switch off for
 * prefers-reduced-motion (his own PC has Windows animation effects turned off).
 */
export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: { offset: -88 } });
    (window as unknown as WithLenis).lenis = lenis;
    return () => {
      lenis.destroy();
      delete (window as unknown as WithLenis).lenis;
    };
  }, []);

  // Scroll to the top on every route change
  useEffect(() => {
    (window as unknown as WithLenis).lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  // Reveal elements as they enter the viewport and hide them again once they have fully
  // left it, so the animation replays on every pass, scrolling down or up. data-side says
  // which edge the element left by, so it comes back in from that side. New content
  // (route changes) is picked up through a MutationObserver. Hidden, cached routes are skipped.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const h = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-animate]").forEach((el) => {
        if (!el.getClientRects().length) return;
        const r = el.getBoundingClientRect();
        const shown = el.classList.contains("is-in");
        if (!shown && r.top < h * 0.9 && r.bottom > h * 0.1) {
          el.classList.add("is-in");
        } else if (shown && (r.top > h || r.bottom < 0)) {
          el.dataset.side = r.bottom < 0 ? "above" : "below";
          el.classList.remove("is-in");
        }
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(check); };
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
