import type { Metadata } from "next";
export const metadata: Metadata = { title: "CV" };
export default function CV() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14">
      <h1 className="font-mono text-2xl text-accent"># CV</h1>
      <a href="/Hozayfa_CV.pdf" download className="mt-4 inline-block rounded bg-accent px-4 py-2 font-semibold text-bg">Download PDF</a>
      <iframe src="/Hozayfa_CV.pdf" title="Curriculum vitae" className="mt-6 h-[80vh] w-full rounded border border-accent/30" />
    </div>
  );
}
