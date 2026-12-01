"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
const links = [["About", "/#about"], ["Projects", "/#projects"], ["Skills", "/#skills"], ["GitHub", "/#github"], ["Contact", "/#contact"], ["CV", "/cv"]];
export default function Nav() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <header className="sticky top-0 z-50 border-b border-accent/20 bg-bg/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <Link href="/" className="font-mono font-bold text-accent">~/hozayfa</Link>
        <ul className="flex flex-wrap items-center gap-4 text-sm">
          {links.map(([l, h]) => (<li key={l}><Link href={h} className="text-muted hover:text-accent">{l}</Link></li>))}
          <li><button aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="text-muted hover:text-accent">
            {mounted && resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button></li>
        </ul>
      </nav>
    </header>
  );
}
