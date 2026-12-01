"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
const lines = ["$ whoami", profile.name, "$ cat role.txt", profile.role];
export default function Hero() {
  const [text, setText] = useState("");
  useEffect(() => {
    const full = lines.join("\n");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(full); return; }
    let i = 0;
    const t = setInterval(() => { i += 1; setText(full.slice(0, i)); if (i >= full.length) clearInterval(t); }, 35);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="mx-auto max-w-5xl px-5 pb-10 pt-20">
      <h1 className="sr-only">{profile.name} — {profile.role}</h1>
      <pre aria-hidden className="min-h-[7rem] whitespace-pre-wrap font-mono text-lg text-accent sm:text-2xl">{text}<span className="animate-pulse">▌</span></pre>
      <p className="mt-4 max-w-2xl text-muted">{profile.tagline}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/#projects" className="rounded bg-accent px-4 py-2 font-semibold text-bg">View Projects</Link>
        <a href="/Hozayfa_CV.pdf" download className="rounded border border-accent px-4 py-2 text-accent">Download CV</a>
        <Link href="/#contact" className="rounded border border-accent/40 px-4 py-2">Contact</Link>
      </div>
    </section>
  );
}
