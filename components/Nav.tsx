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
        if (el && el.getBoundingClientRect().top <= 180) current = id;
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
          <span className="grid h-14 w-14 place-items-center rounded-full bg-[conic-gradient(from_210deg,#d9bd8b,#fff3d6,#8a6a35,#4ade80,#d9bd8b)] p-[2px] shadow-[0_0_20px_rgb(74_222_128/.35)]">
            <span className="grid h-full w-full place-items-center rounded-full bg-[#0b0b0d]">
              <span className="bg-gradient-to-br from-white via-[#f1dcae] to-[#b8904f] bg-clip-text font-serif text-xl font-bold italic tracking-tighter text-transparent">
                M<span className="text-[#4ade80]">.</span>H
              </span>
            </span>
          </span>
          <span>
            <span className="block font-bold leading-tight">Md. Hozayfa</span>
            <span className="block text-sm text-muted">Computer Science Graduate</span>
          </span>
        </Link>
        <ul className="flex items-center gap-1 overflow-x-auto overflow-y-hidden text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map(([label, id]) => (
            <li key={id}><a href={`/#${id}`} className={pill(active === id)}>{label}</a></li>
          ))}
          <li><Link href="/cv" className={pill(active === "cv")}>CV</Link></li>
          <li><button aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="p-2 text-muted hover:text-fg">
            {mounted && resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button></li>
        </ul>
      </nav>
    </header>
  );
}