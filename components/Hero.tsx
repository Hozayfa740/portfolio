import Link from "next/link";
import Image from "next/image";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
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
      <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
        <Image src="/me.jpg" alt={profile.name} fill priority sizes="(max-width: 768px) 90vw, 384px"
          className="object-cover object-top [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_75%)]" />
      </div>
    </section>
  );
}