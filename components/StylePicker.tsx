"use client";
import { useEffect, useState } from "react";

const STYLES = [
  { id: "a", name: "Oxblood Noir", dots: ["#12080b", "#e4566c", "#8fe3c0"] },
  { id: "b", name: "Cobalt Night", dots: ["#060914", "#6f8dff", "#ff8a3d"] },
  { id: "c", name: "Sage and Plum", dots: ["#e9eee5", "#1f5a46", "#ff5d8f"] },
];

/** Sample switcher for comparing the three directions. Remove it once one is chosen. */
export function StylePicker() {
  const [cur, setCur] = useState("a");
  useEffect(() => setCur(document.documentElement.dataset.theme ?? "a"), []);
  const pick = (id: string) => {
    const h = document.documentElement;
    h.dataset.theme = id; h.classList.toggle("dark", id !== "c");
    localStorage.setItem("atd-style", id); setCur(id);
    document.querySelectorAll('link[rel="icon"]').forEach((l, i, all) => { if (i === all.length - 1) (l as HTMLLinkElement).href = `/favicons/${id}.svg`; });
  };
  return (
    <div role="radiogroup" aria-label="Style sample" className="flex items-center gap-1 rounded-full border border-line bg-card/70 p-1 backdrop-blur">
      {STYLES.map((s) => (
        <button key={s.id} role="radio" aria-checked={cur === s.id} aria-label={s.name} title={s.name} onClick={() => pick(s.id)}
          className={`flex items-center gap-1 rounded-full px-2 py-1.5 transition-colors ${cur === s.id ? "bg-ink/10 ring-1 ring-ink/30" : "hover:bg-ink/5"}`}>
          {s.dots.map((d) => <span key={d} className="size-2.5 rounded-full border border-ink/20" style={{ background: d }} />)}
        </button>
      ))}
    </div>
  );
}
