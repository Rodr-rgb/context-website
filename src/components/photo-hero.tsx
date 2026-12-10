"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

// Each photo with the point to keep in frame (the face) when it is cropped to the screen
const SLIDES = [
  { src: "/images/hero/slide-1.jpg", focus: "50% 28%" },
  { src: "/images/hero/slide-2.jpg", focus: "50% 30%" },
  { src: "/images/hero/slide-3.jpg", focus: "50% 38%" },
  { src: "/images/hero/slide-4.jpg", focus: "50% 36%" },
  { src: "/images/hero/slide-5.jpg", focus: "50% 28%" },
  { src: "/images/hero/slide-6.jpg", focus: "50% 45%" },
];
const HOLD = 5000; // ms each photo stays on screen

/**
 * Full-height photo hero. The photos crossfade from one to the next while each one slowly
 * drifts closer. As the visitor scrolls, the hero eases back into a rounded card with a
 * parallax drift, like the reference site.
 */
export function PhotoHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = sectionRef.current;
      if (!el) return;
      const p = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setActive((i) => (i + 1) % SLIDES.length), HOLD);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section ref={sectionRef} className="hero-stage relative -mt-[88px] h-[100svh] min-h-[600px] [--p:0]">
      <div className="hero-card absolute inset-0 overflow-hidden bg-paper-deep">
        {/* Background: on phones the photo itself fills the screen; on wider screens a soft,
            blurred wash of the same photo with the sharp photo on the right */}
        <div className="hero-video absolute inset-0" aria-hidden="true">
          {SLIDES.map((s, i) => (
            <div key={s.src} className={`hero-slide absolute inset-0 ${i === active ? "is-active" : ""}`}>
              <Image src={asset(s.src)} alt="" fill priority={i === 0} sizes="100vw" className="object-cover lg:scale-125 lg:blur-3xl" style={{ objectPosition: s.focus }} />
              {/* Wide screens: the photo itself, sharp on the right, melting into the wash behind the text */}
              <div className="hero-photo-right absolute inset-y-0 right-0 hidden w-[58%] lg:block">
                <Image src={asset(s.src)} alt="" fill priority={i === 0} sizes="58vw" className="object-cover" style={{ objectPosition: s.focus }} />
              </div>
            </div>
          ))}
        </div>
        {/* A light frosted veil over the photos; it thickens as the visitor scrolls away */}
        <div className="hero-veil absolute inset-0 z-[3] bg-white" aria-hidden="true" />
        {/* Soft light behind the words (no box), so black and grey text reads on every photo */}
        <div className="absolute inset-0 z-[3] bg-gradient-to-b from-white/75 via-white/60 to-white/75 lg:bg-gradient-to-r lg:from-white/80 lg:via-white/45 lg:to-transparent" aria-hidden="true" />

        <div className="hero-copy container-x relative z-[4] grid h-full items-center pt-[88px]">
          <div className="flex max-w-3xl flex-col items-center text-center lg:items-start lg:text-left">
            <p className="hero-line eyebrow [--d:0]">The creator matching platform</p>
            <h1 className="hero-line headline mt-6 text-[2.6rem] text-ink sm:text-6xl xl:text-[4.6rem] [--d:1]">
              The right creator for every <span className="text-muted">brand story.</span>
            </h1>
            <p className="hero-line mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl [--d:2]">
              CONTEXT matches content creators with companies that fit their style, niche and audience. Creators build one profile. Companies tell us what they need. We make the match.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
