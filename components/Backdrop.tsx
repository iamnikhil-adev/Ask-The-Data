"use client";
import { useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

const TABLES = ["invoice", "track", "genre", "customer", "album", "artist", "playlist", "employee", "invoice_line", "media_type"];

/** Scroll-driven decoration behind the page: a progress line, parallax shapes, and (sample A) a slow ticker of table names. */
export function Backdrop() {
  const { scrollYProgress, scrollY } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const y1 = useTransform(scrollY, [0, 1200], [0, -240]);
  const y2 = useTransform(scrollY, [0, 1200], [0, 180]);
  const tx = useTransform(scrollY, [0, 1200], [0, -160]);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const c = (e.target as HTMLElement).closest?.<HTMLElement>(".spot");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);
  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-odd" style={{ scaleX: bar }} />
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div style={{ y: y1 }} className="blob absolute -left-[10vw] top-[8vh] size-[44vw] rounded-full opacity-60 blur-3xl data-[t=c]:opacity-40" data-b="1">
          <div className="size-full rounded-full" style={{ background: "var(--glow-1)" }} />
        </motion.div>
        <motion.div style={{ y: y2 }} className="blob absolute -right-[8vw] top-[40vh] size-[38vw] rounded-full opacity-60 blur-3xl [animation-delay:-8s]">
          <div className="size-full rounded-full" style={{ background: "var(--glow-2)" }} />
        </motion.div>
        <motion.div style={{ x: tx }} className="absolute inset-x-0 top-[12vh] hidden whitespace-nowrap font-display text-[16vw] leading-none text-transparent opacity-[0.07] [-webkit-text-stroke:1px_var(--ink)] [[data-theme=a]_&]:block">
          <div className="ticker">{[0, 1].map((k) => <span key={k} className="flex shrink-0 gap-[3vw] pr-[3vw]">{TABLES.map((t) => <span key={t}>{t}</span>)}</span>)}</div>
        </motion.div>
        <div className="absolute inset-0 hidden opacity-[0.35] [[data-theme=b]_&]:block" style={{ backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)", backgroundSize: "26px 26px", maskImage: "radial-gradient(ellipse at 50% 20%, black, transparent 70%)" }} />
      </div>
    </>
  );
}
