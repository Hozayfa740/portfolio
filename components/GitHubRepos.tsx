import { projects } from "@/data/projects";
interface Repo { name: string; html_url: string; description: string | null; stargazers_count: number; language: string | null; pushed_at: string; fork: boolean }
async function getRepos(): Promise<Repo[] | null> {
  const user = process.env.GITHUB_USERNAME ?? "Hozayfa740";
  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { next: { revalidate: 3600 }, headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return null;
    const data = (await res.json()) as Repo[];
    return data.filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);
  } catch { return null; }
}
export default async function GitHubRepos() {
  const repos = await getRepos();
  if (!repos || repos.length === 0) {
    return (<div className="grid gap-4 md:grid-cols-3">{projects.filter((p) => p.repo).map((p) => (
      <a key={p.slug} href={p.repo} className="card block"><h3 className="font-mono text-sm text-accent">{p.title.split(" — ")[0]}</h3><p className="mt-2 text-sm text-muted">{p.summary}</p></a>))}</div>);
  }
  return (
    <div className="grid gap-4 md:grid-cols-3">{repos.map((r) => (
      <a key={r.name} href={r.html_url} className="card block" target="_blank" rel="noopener noreferrer">
        <h3 className="font-mono text-sm text-accent">{r.name}</h3>
        <p className="mt-2 text-sm text-muted">{r.description ?? "No description"}</p>
        <p className="mt-3 font-mono text-xs text-muted">★ {r.stargazers_count} · {r.language ?? "—"} · {new Date(r.pushed_at).toISOString().slice(0, 10)}</p>
      </a>))}</div>
  );
}
