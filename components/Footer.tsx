"use client";
import { REPLAY_EVENT } from "./Splash";

const LINKS = [
  ["LinkedIn", "https://www.linkedin.com/in/nikhil-chandwani/"],
  ["Instagram", "https://www.instagram.com/i.am.nikhil._/"],
  ["Email", "mailto:chandwani.n.m@gmail.com"],
] as const;

/** Credit line, contact links and a button that replays the intro. */
export function Footer() {
  return (
    <footer className="mt-12 border-t border-line pt-8 pb-4">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-mute">Built by</p>
          <a href="https://github.com/iamnikhil-adev" target="_blank" rel="noopener noreferrer" className="byline font-display text-4xl sm:text-5xl">
            Nikhil Chandwani
          </a>
        </div>
        <nav aria-label="Contact" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base">
          {LINKS.map(([name, href]) => (
            <a key={name} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="link-sweep font-medium">{name}</a>
          ))}
          <button type="button" onClick={() => dispatchEvent(new Event(REPLAY_EVENT))} className="rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-odd hover:bg-card">
            Replay intro
          </button>
        </nav>
      </div>
      <p className="mt-8 text-sm text-mute">Chinook is a sample database of a fictional music store.</p>
    </footer>
  );
}
