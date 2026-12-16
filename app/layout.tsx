import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Fraunces (soft, high contrast) for headings, Plus Jakarta Sans for text, JetBrains Mono for SQL.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-jakarta" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--f-fraunces", axes: ["SOFT", "WONK", "opsz"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-jetbrains" });

export const metadata: Metadata = {
  title: "Ask the Data: ask a database in plain English",
  description: "Type a question. An AI writes the SQL, your browser runs it, and you get a table and a chart. Drop in your own CSV too.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
