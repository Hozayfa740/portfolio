"use client";
import { useRef } from "react";
import { profile } from "@/data/profile";

const pages = [1, 2, 3];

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
      <dialog ref={ref} aria-label="Patent application" className="max-h-[90vh] w-[min(900px,95vw)] overflow-y-auto rounded-lg border border-accent/30 bg-card p-3 text-fg backdrop:bg-black/70">
        <div className="sticky top-0 mb-2 flex justify-end bg-card py-1">
          <button type="button" onClick={() => ref.current?.close()} className="rounded border border-accent px-3 py-1 text-sm text-accent">Close</button>
        </div>
        {pages.map((n) => (
          <img key={n} src={`/patent-${n}.jpg`} alt={`Patent application page ${n}`} loading="lazy" className="mb-3 w-full rounded bg-white" />
        ))}
      </dialog>
    </>
  );
}