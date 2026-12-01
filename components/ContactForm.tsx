"use client";
import { useState } from "react";
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const body = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Failed");
      setStatus("ok"); setMsg("Message sent. Thank you!"); form.reset();
    } catch (err) { setStatus("error"); setMsg(err instanceof Error ? err.message : "Failed to send"); }
  }
  const f = "mt-1 w-full rounded border border-accent/30 bg-bg p-2";
  return (
    <form onSubmit={onSubmit} className="card space-y-4">
      <div><label htmlFor="name">Name</label><input id="name" name="name" required maxLength={80} className={f} /></div>
      <div><label htmlFor="email">Email</label><input id="email" name="email" type="email" required className={f} /></div>
      <div><label htmlFor="message">Message</label><textarea id="message" name="message" required minLength={10} maxLength={2000} rows={5} className={f} /></div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button disabled={status === "sending"} className="rounded bg-accent px-4 py-2 font-semibold text-bg disabled:opacity-50">{status === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status" className={status === "error" ? "text-red-400" : "text-accent"}>{msg}</p>
    </form>
  );
}
