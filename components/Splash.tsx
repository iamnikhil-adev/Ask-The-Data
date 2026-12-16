"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const WORD = "Ask the Data";

/** Intro shown once per visit. Each style sample enters and leaves differently: A drops a curtain, B counts up in a ring, C blooms from a dot. */
export function Splash() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const seen = sessionStorage.getItem("atd-splash") && !location.search.includes("splash");
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.display = "none"; return; }
    sessionStorage.setItem("atd-splash", "1");
    const theme = document.documentElement.dataset.theme ?? "a";
    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({ onComplete: () => setGone(true) });
    gsap.set(el, { clipPath: "inset(0 0 0 0)" });
    tl.from(q("[data-ch]"), { yPercent: 110, rotate: theme === "c" ? 6 : 0, opacity: 0, duration: 0.8, stagger: 0.04, ease: "expo.out" })
      .from(q("[data-mark]"), { scale: 0, duration: 0.6, ease: "back.out(2.4)" }, 0.1)
      .to(q("[data-bar]"), { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.2)
      .fromTo(q("[data-count]"), { textContent: 0 }, { textContent: 100, duration: 1.1, ease: "power2.inOut", snap: { textContent: 1 } }, 0.2);
    if (theme === "a") tl.to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.15");
    else if (theme === "b") tl.to(el, { clipPath: "circle(0% at 50% 50%)", duration: 0.9, ease: "expo.inOut" }, "+=0.15");
    else tl.to(el, { clipPath: "inset(0 0 100% 0 round 0 0 40vw 40vw)", duration: 0.9, ease: "expo.inOut" }, "+=0.15");
    return () => { tl.revert(); };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} role="presentation" className="splash fixed inset-0 z-[100] grid place-items-center bg-paper text-ink" style={{ backgroundImage: "radial-gradient(900px 600px at 50% 40%, var(--glow-1), transparent 70%)" }}>
      <div className="flex flex-col items-center gap-8 px-6">
        <span data-mark className="grid size-14 place-items-center rounded-full bg-odd text-on-odd" aria-hidden>
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></svg>
        </span>
        <p className="font-display text-5xl sm:text-7xl" aria-label={WORD}>
          {[...WORD].map((c, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden><span data-ch className="inline-block">{c === " " ? " " : c}</span></span>
          ))}
        </p>
        <div className="flex w-64 items-center gap-3">
          <span className="h-px flex-1 origin-left bg-line"><span data-bar className="block h-px origin-left scale-x-0 bg-odd" /></span>
          <span className="w-9 text-right font-mono text-xs tabular-nums text-mute"><span data-count>0</span>%</span>
        </div>
      </div>
    </div>
  );
}
