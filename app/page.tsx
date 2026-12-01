import { Github, Linkedin, Mail } from "lucide-react";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import HashPlayground from "@/components/HashPlayground";
import ProjectGrid from "@/components/ProjectGrid";
import GitHubRepos from "@/components/GitHubRepos";
import ContactForm from "@/components/ContactForm";
import { profile, skills, achievements } from "@/data/profile";
import { projects } from "@/data/projects";
export default function Home() {
  const p = profile.patent;
  return (
    <>
      <Hero />
      <Section id="about" title="About">
        <p className="max-w-3xl text-muted">{profile.bio}</p>
        <div className="mt-4 flex flex-wrap gap-2">{profile.interests.map((i) => <span key={i} className="chip">{i}</span>)}</div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">{profile.stats.map((s) => (<div key={s.label} className="card text-center"><p className="font-mono text-xl text-accent">{s.value}</p><p className="text-xs text-muted">{s.label}</p></div>))}</div>
        <p className="mt-4 text-sm text-muted">Languages: {profile.languages}</p>
      </Section>
      <Section id="education" title="Education">
        <div className="card"><h3 className="font-semibold">{profile.education.degree}</h3><p className="text-muted">{profile.education.school} · {profile.education.period}</p><p className="font-mono text-sm text-accent">{profile.education.detail}</p></div>
      </Section>
      <Section id="patent" title="Patent">
        <div className="card border-accent/60">
          <span className="chip">{p.status}</span>
          <h3 className="mt-3 font-semibold">{p.title}</h3>
          <p className="mt-2 text-sm text-muted">{p.role} · Application No. {p.number} · Filed {p.filed} · Applicant: {p.applicant}</p>
        </div>
      </Section>
      <Section id="projects" title="Projects"><ProjectGrid projects={projects} /></Section>
      <Section id="playground" title="Hash Playground"><HashPlayground /></Section>
      <Section id="skills" title="Skills">
        <div className="grid gap-5 md:grid-cols-3">{skills.map((g) => (<div key={g.group} className="card"><h3 className="mb-3 font-mono text-sm text-accent">{g.group}</h3><div className="flex flex-wrap gap-2">{g.items.map((i) => <span key={i} className="chip">{i}</span>)}</div></div>))}</div>
      </Section>
      <Section id="achievements" title="Achievements">
        <ol className="space-y-3 border-l border-accent/30 pl-5">{achievements.map((a) => (<li key={a.title}><span className="font-mono text-xs text-accent">{a.year}</span><p>{a.title}</p></li>))}</ol>
      </Section>
      <Section id="github" title="GitHub"><GitHubRepos /></Section>
      <Section id="contact" title="Contact">
        <div className="grid gap-8 md:grid-cols-2">
          <ContactForm />
          <ul className="space-y-3">
            <li><a className="flex items-center gap-2 hover:text-accent" href={`mailto:${profile.email}`}><Mail size={18} />{profile.email}</a></li>
            <li><a className="flex items-center gap-2 hover:text-accent" href={profile.github}><Github size={18} />GitHub</a></li>
            <li><a className="flex items-center gap-2 hover:text-accent" href={profile.linkedin}><Linkedin size={18} />LinkedIn</a></li>
          </ul>
        </div>
      </Section>
    </>
  );
}
