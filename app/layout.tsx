import type { Metadata } from "next";
import { Bodoni_Moda, Plus_Jakarta_Sans, Quicksand, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Three families per sample: A = Bodoni Moda + Plus Jakarta Sans, B = Plus Jakarta Sans + Quicksand, C = Fraunces (soft) + Plus Jakarta Sans.
const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--f-bodoni", axes: ["opsz"], style: ["normal", "italic"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-jakarta" });
const quicksand = Quicksand({ subsets: ["latin"], variable: "--f-quicksand" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--f-fraunces", axes: ["SOFT", "WONK", "opsz"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-jetbrains" });

export const metadata: Metadata = {
  title: "Ask the Data: ask a database in plain English",
  description: "Type a question. An AI writes the SQL, your browser runs it, and you get a table and a chart. Drop in your own CSV too.",
};

// Runs before first paint: picks the style sample (?style=a|b|c or the saved choice) and swaps the favicon.
const THEME_SCRIPT = `try{var p=new URLSearchParams(location.search).get("style"),t=(p&&"abc".includes(p)&&p)||localStorage.getItem("atd-style")||"a";if(p)localStorage.setItem("atd-style",t);var h=document.documentElement;h.dataset.theme=t;h.classList.toggle("dark",t!=="c");var l=document.createElement("link");l.rel="icon";l.href="/favicons/"+t+".svg";document.head.appendChild(l)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="a" className={`dark ${bodoni.variable} ${jakarta.variable} ${quicksand.variable} ${fraunces.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
