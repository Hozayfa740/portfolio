"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [["Home", "home"], ["About", "about"], ["Patent", "patent"], ["Projects", "projects"], ["Skills", "skills"], ["GitHub", "github"], ["Contact", "contact"]];

export default function Nav() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState("home");
  const path = usePathname();
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (path !== "/") { setActive(path === "/cv" ? "cv" : ""); return; }
    const onScroll = () => {
      let current = "home";
      for (const [, id] of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  const pill = (on: boolean) => `whitespace-nowrap rounded-full border px-4 py-2 ${on ? "border-fg/25 bg-fg/5 text-fg" : "border-transparent text-muted hover:text-fg"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-fg/10 bg-bg/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-[#d9bd8b] bg-[#0b0b0d] text-base font-extrabold text-white">M.H</span>
          <span>
            <span className="block font-bold leading-tight">Md. Hozayfa</span>
            <span className="block text-sm text-muted">Cybersecurity student and builder</span>
          </span>
        </Link>
        <ul className="flex items-center gap-1 overflow-x-auto text-sm">
          {links.map(([label, id]) => (
            <li key={id}><Link href={`/#${id}`} className={pill(active === id)}>{label}</Link></li>
          ))}
          <li><Link href="/cv" className={pill(active === "cv")}>CV</Link></li>
          <li><button aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="p-2 text-muted hover:text-fg">
            {mounted && resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button></li>
        </ul>
      </nav>
    </header>
  );
}