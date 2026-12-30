"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [["Home", "home"], ["About", "about"], ["Patent", "patent"], ["Projects", "projects"], ["Skills", "skills"], ["GitHub", "github"], ["Contact", "contact"]];

// "auto" = 3 ta logo ghure ghure ashbe. Ekta fix korte: "stripe" | "classic" | "minimal"
type Variant = "stripe" | "classic" | "minimal";
const VARIANTS: Variant[] = ["stripe", "classic", "minimal"];
const LOGO_MODE: Variant | "auto" = "minimal";

const HEX = "M60 3L110 31.5V88.5L60 117L10 88.5V31.5Z";
const M = "M20 70H34L44 92L54 70H63V71.5C60 72 59 74 59 77V101C59 104 60 105.5 63 106V108H49V106C52 105.5 53 104 53 101V81L43 108H41L29 81V101C29 104 30.5 105.5 34 106V108H20V106C23 105.5 24.5 104 24.5 101V77C24.5 74 23 72 20 71.5Z";
const H = "M66 70H80V71.5C77 72 76 74 76 77V86H88V77C88 74 87 72 84 71.5V70H100V71.5C97 72 96 74 96 77V101C96 104 97 105.5 100 106V108H84V106C87 105.5 88 104 88 101V91H76V101C76 104 77 105.5 80 106V108H66V106C69 105.5 70 104 70 101V77C70 74 69 72 66 71.5Z";
const TRACES = "M10 46H24L32 38V22 M110 46H96L88 38V22 M10 74H20L28 82V100 M110 74H100L92 82V100 M60 117V110 M40 12V18L32 26 M80 12V18L88 26 M10 60H30 M110 60H90";
const NODES = [[32, 22], [88, 22], [28, 100], [92, 100], [30, 60], [90, 60], [32, 26], [88, 26]];

const CSS = `
.mh-float{animation:mh-float 4s ease-in-out infinite}
.mh-pulse{stroke-dasharray:6 30;animation:mh-flow 2.4s linear infinite}
.mh-node{animation:mh-blink 2.4s ease-in-out infinite}
.mh-eye{animation:mh-blink 1.8s ease-in-out infinite}
.mh-shine{animation:mh-shine 3.5s ease-in-out infinite}
@keyframes mh-float{50%{transform:translateY(-3px)}}
@keyframes mh-flow{to{stroke-dashoffset:-36}}
@keyframes mh-blink{50%{opacity:.25}}
@keyframes mh-shine{0%,40%{transform:translateX(-60px)}100%{transform:translateX(130px)}}
@media (prefers-reduced-motion:reduce){.mh-float,.mh-pulse,.mh-node,.mh-eye,.mh-shine{animation:none}.mh-shine{display:none}}
`;

function Logo({ variant }: { variant: Variant }) {
  const skull = variant !== "minimal";
  const gold = `url(#mh-gold-${variant})`;
  const bolt = "M0 0L16 -2L8 14L17 13L-4 40L3 21L-6 22Z";
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="h-full w-full drop-shadow-[0_0_10px_rgb(52_199_123/.55)]">
      <defs>
        <linearGradient id={`mh-gold-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1c4" /><stop offset="0.45" stopColor="#d9ac4e" /><stop offset="0.7" stopColor="#f8e29b" /><stop offset="1" stopColor="#a8761f" />
        </linearGradient>
        <clipPath id={`mh-c-${variant}`}><path d={M} /><path d={H} /></clipPath>
        <clipPath id={`mh-hex-${variant}`}><path d={HEX} /></clipPath>
      </defs>
      <path d={HEX} fill="#07090d" />
      <g clipPath={`url(#mh-hex-${variant})`} fill="none" stroke="#34c77b">
        <path d={TRACES} strokeWidth="1.2" opacity="0.35" />
        <path d={TRACES} strokeWidth="1.6" className="mh-pulse" />
        {NODES.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2" fill="#07090d" strokeWidth="1.2" className="mh-node" style={{ animationDelay: `${i * 0.3}s` }} />)}
      </g>
      <path d={HEX} fill="none" stroke="#34c77b" strokeWidth="3" strokeLinejoin="round" />

      {skull && (
        <>
          <g fill="#6ee7a8">
            <path transform="translate(22 32) rotate(18)" d={bolt} />
            <path transform="translate(98 32) scale(-1 1) rotate(18)" d={bolt} />
          </g>
          <path d="M37 37C37 24 47 18 60 18C73 18 83 24 83 37C83 46 79 50 75 53L73 64H68L66 60L63 64H57L54 60L52 64H47L45 53C41 50 37 46 37 37Z" fill="#e8edf2" />
          <path d="M42 36L57 42C55 51 43 50 42 36ZM78 36L63 42C65 51 77 50 78 36Z" fill="#07090d" />
          <g fill="#ff3b3b" className="mh-eye"><circle cx="50" cy="43" r="2.6" /><circle cx="70" cy="43" r="2.6" /></g>
          <path d="M60 47L56 54H64Z" fill="#07090d" />
          <g transform="rotate(-10 60 26)">
            <path d="M36 31C35 13 47 7 60 7C73 7 85 14 84 31Z" fill="#161f2a" stroke="#6ee7a8" strokeWidth="1.8" />
            <path d="M83 26C94 25 104 29 107 34C97 37 86 36 76 32Z" fill="#34c77b" />
            <path d="M36 31Q60 24 84 31V36Q60 29 36 36Z" fill="#34c77b" />
            <text x="60" y="22" textAnchor="middle" fontSize="10" fontWeight="bold" fontFamily="monospace" fill="#6ee7a8">&gt;_</text>
          </g>
        </>
      )}

      <g transform={skull ? undefined : "translate(60 60) scale(1.12) translate(-60 -89)"}>
        <path d={M + H} fill="none" stroke="#07090d" strokeWidth="5" strokeLinejoin="round" />
        <path d={M + H} fill={gold} opacity={variant === "classic" ? 1 : 0.28} />
        <g clipPath={`url(#mh-c-${variant})`}>
          {variant !== "classic" && (
            <g fill="none" stroke={gold} strokeWidth="2.1">
              {Array.from({ length: 36 }, (_, i) => <circle key={i} cx="128" cy="128" r={24 + i * 3.2} />)}
            </g>
          )}
          <g className="mh-shine"><path d="M14 66H24L10 110H0Z" fill="#fff" opacity="0.7" /></g>
        </g>
        <path d={M + H} fill="none" stroke={gold} strokeWidth="0.9" />
      </g>
    </svg>
  );
}

function AnimatedLogo() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (LOGO_MODE !== "auto" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % VARIANTS.length), 4000);
    return () => clearInterval(t);
  }, []);
  const current = LOGO_MODE === "auto" ? VARIANTS[i] : LOGO_MODE;
  return (
    <span className="mh-float relative block h-20 w-20">
      {VARIANTS.map((v) => (
        <span key={v} className={`absolute inset-0 transition-all duration-700 ${v === current ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
          <Logo variant={v} />
        </span>
      ))}
    </span>
  );
}

function Circuit() {
  const d = "M0 18H60L74 32H150L160 22H220 M20 70H90L104 56H180 M240 8V30L254 44H330L344 58H400";
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-[#34c77b]">
      <defs>
        <pattern id="mh-circuit" width="400" height="88" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor">
            <path d={d} opacity="0.14" />
            <path d={d} opacity="0.6" className="mh-pulse" />
            {[[220, 22], [180, 56], [240, 8], [20, 70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" opacity="0.35" />)}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mh-circuit)" />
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
      <style>{CSS}</style>
      <Circuit />
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" aria-label="Home" className="shrink-0 self-start lg:self-auto">
          <AnimatedLogo />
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