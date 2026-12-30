import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Lock } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
      <div>
        <p className="inline-block rounded-full border border-accent/30 bg-card px-4 py-2 font-mono text-xs text-accent">{profile.role}</p>
        <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
          Md.<br /><span className="text-accent">Hozayfa</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-muted">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#projects" className="rounded-full bg-black px-6 py-3 font-semibold text-white">View projects</Link>
          <a href="/Hozayfa_CV.pdf" download className="rounded-full border border-fg/20 bg-fg/5 px-6 py-3">Download CV</a>
        </div>
      </div>

      <div className="relative mx-auto aspect-[20/23] w-full max-w-md">
        {/* circle behind the photo */}
        <div className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-gradient-to-b from-[#2f7be8] to-[#0a1c40]" />
        {/* head stays above the circle, body is clipped to its curve */}
        <div className="absolute inset-0 overflow-hidden [border-radius:0_0_50%_50%/0_0_43.48%_43.48%]">
          <Image src="/me-v2.png" alt={profile.name} fill priority sizes="(max-width: 768px) 90vw, 448px" className="object-contain object-bottom" />
        </div>
        <span aria-hidden className="absolute left-0 top-[12%] grid h-14 w-14 place-items-center rounded-2xl border border-accent/50 bg-card text-accent shadow-lg"><Lock size={24} /></span>
        <span aria-hidden className="absolute right-0 top-[28%] grid h-14 w-14 place-items-center rounded-2xl border border-accent/50 bg-card text-accent shadow-lg"><ShieldCheck size={24} /></span>
      </div>
    </section>
  );
}