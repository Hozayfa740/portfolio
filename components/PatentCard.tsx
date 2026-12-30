"use client";
import { useRef } from "react";
import { profile } from "@/data/profile";

export default function PatentCard() {
  const p = profile.patent;
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="card block w-full border-accent/60 text-left">
        <span className="chip">{p.status}</span>
        <span className="mt-3 block font-semibold">{p.title}</span>
        <span className="mt-2 block text-sm text-muted">{p.role}, Application No. {p.number}, filed {p.filed}. Applicant: {p.applicant}</span>
        <span className="mt-3 block text-sm text-accent underline">View application</span>
      </button>
      <dialog ref={ref} aria-label="Patent application" className="h-[90vh] w-[min(900px,95vw)] rounded-lg border border-accent/30 bg-card p-3 text-fg backdrop:bg-black/70">
        <div className="mb-2 flex items-center justify-between text-sm">
          <a href="/patent.pdf" target="_blank" rel="noreferrer" className="text-accent underline">Open in new tab</a>
          <button type="button" onClick={() => ref.current?.close()}>Close</button>
        </div>
        <iframe src="/patent.pdf" title="Patent application" className="h-[calc(100%-2rem)] w-full rounded bg-white" />
      </dialog>
    </>
  );
}
