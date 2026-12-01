"use client";
import { useEffect, useState } from "react";
const algos = ["SHA-256", "SHA-384", "SHA-512"] as const;
async function digest(algo: string, text: string): Promise<string> {
  const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
export default function HashPlayground() {
  const [text, setText] = useState("post-quantum");
  const [out, setOut] = useState<Record<string, string>>({});
  useEffect(() => {
    let live = true;
    Promise.all(algos.map(async (a) => [a, await digest(a, text)] as const)).then((r) => { if (live) setOut(Object.fromEntries(r)); });
    return () => { live = false; };
  }, [text]);
  return (
    <div className="card">
      <label htmlFor="hash-in" className="font-mono text-sm text-accent">{`$ echo -n "…" | hash`}</label>
      <textarea id="hash-in" value={text} onChange={(e) => setText(e.target.value)} rows={2} className="mt-2 w-full rounded border border-accent/30 bg-bg p-2 font-mono text-sm" />
      {algos.map((a) => (<div key={a} className="mt-3"><span className="chip">{a}</span><p className="mt-1 break-all font-mono text-xs text-muted">{out[a] ?? "…"}</p></div>))}
      <p className="mt-3 text-xs text-muted">Computed in your browser with the Web Crypto API. Nothing is sent anywhere.</p>
    </div>
  );
}
