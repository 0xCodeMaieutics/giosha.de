"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "./icons";

const MAX = 5000;
type Status = { kind: "idle" | "sending" | "ok" | "err"; msg?: string };

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [len, setLen] = useState(0);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Senden fehlgeschlagen.");
      form.reset();
      setLen(0);
      setStatus({ kind: "ok", msg: "Danke! Ihre Nachricht ist angekommen." });
    } catch (err) {
      setStatus({ kind: "err", msg: err instanceof Error ? err.message : "Senden fehlgeschlagen." });
    }
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required maxLength={120} placeholder="Max Mustermann" autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="email">E-Mail</label>
        <input id="email" name="email" type="email" required maxLength={200} placeholder="max@firma.de" autoComplete="email" />
      </div>
      <div className="field full">
        <label htmlFor="message">
          Nachricht <span className="count">{len}/{MAX}</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={MAX}
          placeholder="Welche Stelle möchten Sie besetzen – und wie kann ich helfen?"
          onChange={(e) => setLen(e.target.value.length)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") formRef.current?.requestSubmit();
          }}
        />
      </div>
      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="form-actions">
        <button className="btn" type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Wird gesendet…" : "Nachricht senden"} <ArrowRight />
        </button>
        {status.msg && (
          <span role="status" className={`status ${status.kind === "ok" ? "ok" : "err"}`}>
            {status.msg}
          </span>
        )}
      </div>
    </form>
  );
}
