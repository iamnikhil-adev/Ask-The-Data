"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const WORD = "Ask the Data";

export const REPLAY_EVENT = "atd:replay-splash";

/** Intro shown once per visit (or on ?splash=1, or when the footer button asks for a replay). The wordmark rises letter by letter while a bar fills, then the screen lifts away with a rounded edge. */
export function Splash() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const [run, setRun] = useState(0); // 0 is the first visit; each replay adds one

  useEffect(() => {
    const replay = () => { setGone(false); setRun((n) => n + 1); };
    addEventListener(REPLAY_EVENT, replay);
    return () => removeEventListener(REPLAY_EVENT, replay);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const seen = run === 0 && sessionStorage.getItem("atd-splash") && !location.search.includes("splash");
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.display = "none"; return; }
    el.style.display = "";
    sessionStorage.setItem("atd-splash", "1");
    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({ onComplete: () => setGone(true) });
    gsap.set(el, { clipPath: "inset(0 0 0 0)" });
    tl.from(q("[data-ch]"), { yPercent: 110, rotate: 6, opacity: 0, duration: 0.8, stagger: 0.04, ease: "expo.out" })
      .from(q("[data-mark]"), { scale: 0, duration: 0.6, ease: "back.out(2.4)" }, 0.1)
      .to(q("[data-bar]"), { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.2)
      .fromTo(q("[data-count]"), { textContent: 0 }, { textContent: 100, duration: 1.1, ease: "power2.inOut", snap: { textContent: 1 } }, 0.2);
    tl.to(el, { clipPath: "inset(0 0 100% 0 round 0 0 40vw 40vw)", duration: 0.9, ease: "expo.inOut" }, "+=0.15");
    return () => { tl.revert(); };
  }, [run]);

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
