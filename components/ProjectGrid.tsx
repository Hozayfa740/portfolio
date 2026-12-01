"use client";
import Link from "next/link";
import { useState } from "react";
import type { Project, Tag } from "@/data/projects";
const tags: ("All" | Tag)[] = ["All", "Cryptography", "Blockchain", "AI/ML", "Web"];
export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [tag, setTag] = useState<"All" | Tag>("All");
  const shown = projects.filter((p) => tag === "All" || p.tags.includes(tag));
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {tags.map((t) => (<button key={t} onClick={() => setTag(t)} aria-pressed={tag === t} className={`rounded border px-3 py-1 font-mono text-sm ${tag === t ? "border-accent bg-accent text-bg" : "border-accent/30 text-accent"}`}>{t}</button>))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {shown.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="card block">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="mt-1 font-mono text-xs text-muted">{p.period}</p>
            <p className="mt-3 text-sm text-muted">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
