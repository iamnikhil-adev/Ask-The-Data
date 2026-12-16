"use client";
import { useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/** Scroll-driven decoration behind the page: a progress line and parallax shapes. */
export function Backdrop() {
  const { scrollYProgress, scrollY } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const y1 = useTransform(scrollY, [0, 1200], [0, -240]);
  const y2 = useTransform(scrollY, [0, 1200], [0, 180]);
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
        <motion.div style={{ y: y1 }} className="blob absolute -left-[10vw] top-[8vh] size-[44vw] rounded-full opacity-60 blur-3xl">
          <div className="size-full rounded-full" style={{ background: "var(--glow-1)" }} />
        </motion.div>
        <motion.div style={{ y: y2 }} className="blob absolute -right-[8vw] top-[40vh] size-[38vw] rounded-full opacity-60 blur-3xl [animation-delay:-8s]">
          <div className="size-full rounded-full" style={{ background: "var(--glow-2)" }} />
        </motion.div>
      </div>
    </>
  );
}
