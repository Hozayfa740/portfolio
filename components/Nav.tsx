"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [["Home", "home"], ["About", "about"], ["Patent", "patent"], ["Projects", "projects"], ["Skills", "skills"], ["GitHub", "github"], ["Contact", "contact"]];

function Logo() {
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="MH" className="h-20 w-20 drop-shadow-[0_0_12px_rgb(52_199_123/.55)]">
<defs>
<linearGradient id="lg-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1c4" /><stop offset="0.45" stopColor="#d9ac4e" /><stop offset="0.7" stopColor="#f8e29b" /><stop offset="1" stopColor="#8a5f18" /></linearGradient>
<clipPath id="lg-hex"><path d="M60 3L110 31.5V88.5L60 117L10 88.5V31.5Z" /></clipPath>
</defs>
<path d="M60 3L110 31.5V88.5L60 117L10 88.5V31.5Z" fill="#07090d" />
<g clipPath="url(#lg-hex)"><text x="14" y="14" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">0011001100111000100001</text><text x="14" y="23" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">0111111010001011111110</text><text x="14" y="32" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">1010100110011010100111</text><text x="14" y="41" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">0001110010000011100111</text><text x="14" y="50" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">0111101101111101101001</text><text x="14" y="59" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">1111100011111010111110</text><text x="14" y="68" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">0010101010011010010110</text><text x="14" y="77" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">0001011010111111111010</text><text x="14" y="86" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">0011001110010000010010</text><text x="14" y="95" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">0100100101101000000100</text><text x="14" y="104" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">1101011011000000010011</text><text x="14" y="113" fontSize="7" fontFamily="monospace" fill="#34c77b" fillOpacity="0.28">0101111110110001000111</text><g transform="translate(0 30) rotate(38)" fill="none" stroke="#34c77b" strokeWidth="2.4" strokeOpacity="0.75"><rect x="0" y="-4" width="15" height="8" rx="4" /><rect x="11" y="-4" width="15" height="8" rx="4" /><rect x="22" y="-4" width="15" height="8" rx="4" /><rect x="33" y="-4" width="15" height="8" rx="4" /><rect x="44" y="-4" width="15" height="8" rx="4" /><rect x="55" y="-4" width="15" height="8" rx="4" /><rect x="66" y="-4" width="15" height="8" rx="4" /><rect x="77" y="-4" width="15" height="8" rx="4" /><rect x="88" y="-4" width="15" height="8" rx="4" /><rect x="99" y="-4" width="15" height="8" rx="4" /><rect x="110" y="-4" width="15" height="8" rx="4" /><rect x="121" y="-4" width="15" height="8" rx="4" /></g><g transform="translate(120 30) rotate(142)" fill="none" stroke="#34c77b" strokeWidth="2.4" strokeOpacity="0.75"><rect x="0" y="-4" width="15" height="8" rx="4" /><rect x="11" y="-4" width="15" height="8" rx="4" /><rect x="22" y="-4" width="15" height="8" rx="4" /><rect x="33" y="-4" width="15" height="8" rx="4" /><rect x="44" y="-4" width="15" height="8" rx="4" /><rect x="55" y="-4" width="15" height="8" rx="4" /><rect x="66" y="-4" width="15" height="8" rx="4" /><rect x="77" y="-4" width="15" height="8" rx="4" /><rect x="88" y="-4" width="15" height="8" rx="4" /><rect x="99" y="-4" width="15" height="8" rx="4" /><rect x="110" y="-4" width="15" height="8" rx="4" /><rect x="121" y="-4" width="15" height="8" rx="4" /></g></g>
<path d="M60 3L110 31.5V88.5L60 117L10 88.5V31.5Z" fill="none" stroke="#34c77b" strokeWidth="3" strokeLinejoin="round" />
<g fill="#6ee7a8" stroke="#07090d" strokeWidth="1.5">
<path transform="translate(22 36) rotate(18)" d="M0 0L16 -2L8 14L17 13L-4 44L3 21L-6 22Z" /><path transform="translate(98 36) scale(-1 1) rotate(18)" d="M0 0L16 -2L8 14L17 13L-4 44L3 21L-6 22Z" />
</g>
<path d="M36 40C36 25 46 18 60 18C74 18 84 25 84 40C84 50 80 54 76 57L74 68H68L66 63L63 68H57L54 63L52 68H46L44 57C40 54 36 50 36 40Z" fill="#e8edf2" stroke="#07090d" strokeWidth="2" />
<path d="M41 39L57 45C55 54 43 53 41 39ZM79 39L63 45C65 54 77 53 79 39Z" fill="#07090d" />
<circle cx="50" cy="47" r="3" fill="#ff3b3b" /><circle cx="70" cy="47" r="3" fill="#ff3b3b" />
<path d="M60 50L56 58H64Z" fill="#07090d" />
<g transform="rotate(-10 60 28)">
<path d="M35 34C34 14 47 7 60 7C74 7 86 15 85 34Z" fill="#161f2a" stroke="#6ee7a8" strokeWidth="1.8" />
<path d="M84 29C95 28 105 32 108 37C98 40 87 39 76 35Z" fill="#34c77b" />
<path d="M35 34Q60 27 85 34V39Q60 32 35 39Z" fill="#34c77b" />
<text x="60" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fontFamily="monospace" fill="#6ee7a8">&gt;_</text>
</g>
<g transform="translate(27 71) scale(0.69)"><path d="M4 60V0L18 4L32 28L46 4L60 0V26H78V4L92 0V68L78 60V40H60V60L46 66V30L32 52L18 30V60L4 68Z" fill="url(#lg-gold)" stroke="#07090d" strokeWidth="3" /></g>
    </svg>
  );
}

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
        <Link href="/" aria-label="Home" className="shrink-0 self-start lg:self-auto">
          <Logo />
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