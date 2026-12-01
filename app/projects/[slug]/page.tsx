import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  return p ? { title: p.title, description: p.summary } : {};
}
export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const h = "mt-8 mb-2 font-mono text-accent";
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <Link href="/#projects" className="font-mono text-sm text-accent">← all projects</Link>
      <h1 className="mt-4 text-3xl font-bold">{p.title}</h1>
      <p className="mt-1 font-mono text-sm text-muted">{p.period}</p>
      <h2 className={h}># Overview</h2><p className="text-muted">{p.summary}</p>
      <h2 className={h}># Architecture & stack</h2><p className="text-muted">{p.architecture}</p>
      <div className="mt-3 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      <h2 className={h}># Security features</h2><ul className="list-disc space-y-1 pl-5 text-muted">{p.security.map((s) => <li key={s}>{s}</li>)}</ul>
      <h2 className={h}># Challenges</h2><p className="text-muted">{p.challenges}</p>
      <h2 className={h}># Outcomes</h2><p className="text-muted">{p.outcomes}</p>
      {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded bg-accent px-4 py-2 font-semibold text-bg">View on GitHub</a>}
    </article>
  );
}
