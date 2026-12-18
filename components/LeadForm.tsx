"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import Magnetic from "./Magnetic";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "url" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  full?: boolean;
};

type Props = {
  kind: "contact" | "analyse";
  fields: Field[];
  submitLabel: string;
};

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

export default function LeadForm({ kind, fields, submitLabel }: Props) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...data }),
      });
      if (res.status === 501) {
        // Nog geen mailservice ingesteld: open het mailprogramma met alles ingevuld.
        const subject = kind === "analyse" ? "Aanvraag gratis analyse" : "Nieuwe aanvraag via saintagency.nl";
        const body = fields.map((f) => `${f.label}: ${data[f.name] ?? ""}`).join("\n");
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus("mailto");
        return;
      }
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "mailto") {
    return (
      <div role="status" className="border-t border-bone/15 pt-10">
        <p className="font-display text-5xl md:text-7xl">
          {status === "mailto" ? "Bijna klaar" : "Dank je"}
          <span className="text-saint">.</span>
        </p>
        <p className="mt-4 max-w-md text-bone/70">
          {status === "mailto"
            ? `Je mailprogramma zou moeten openen met je gegevens. Verstuur die mail, of mail ons direct via ${site.email}.`
            : "Je bericht is binnen. We reageren binnen twee werkdagen."}
        </p>
      </div>
    );
  }

  const input =
    "peer w-full border-0 border-b border-bone/20 bg-transparent px-0 pb-3 pt-7 text-lg text-bone outline-none transition-colors placeholder:text-transparent focus:border-saint";
  const label =
    "pointer-events-none absolute left-0 top-7 text-bone/50 transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:tracking-[0.18em] peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.18em]";

  return (
    <form onSubmit={onSubmit} className="grid gap-x-10 gap-y-8 md:grid-cols-2" noValidate={false}>
      {/* Honeypot tegen spam */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {fields.map((f) => {
        const id = `${kind}-${f.name}`;
        const wrap = `relative ${f.full || f.type === "textarea" ? "md:col-span-2" : ""}`;
        if (f.type === "select") {
          return (
            <div key={f.name} className={wrap}>
              <label htmlFor={id} className="mb-2 block text-xs uppercase tracking-[0.18em] text-bone/50">
                {f.label}
              </label>
              <select
                id={id}
                name={f.name}
                required={f.required}
                defaultValue=""
                className="w-full appearance-none border-0 border-b border-bone/20 bg-transparent px-0 pb-3 pt-2 text-lg text-bone outline-none focus:border-saint"
              >
                <option value="" disabled className="bg-ink">Maak een keuze</option>
                {f.options?.map((o) => (
                  <option key={o} value={o} className="bg-ink">{o}</option>
                ))}
              </select>
            </div>
          );
        }
        return (
          <div key={f.name} className={wrap}>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} required={f.required} rows={4} placeholder={f.label} className={`${input} resize-none`} />
            ) : (
              <input id={id} name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.label} className={input} />
            )}
            <label htmlFor={id} className={label}>
              {f.label}
              {f.required && <span className="text-saint"> *</span>}
            </label>
          </div>
        );
      })}

      <div className="flex flex-col items-start gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="max-w-sm text-sm text-bone/50">
          We gebruiken je gegevens alleen om je terug te mailen.
        </p>
        <Magnetic>
          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex items-center gap-3 rounded-full bg-bone px-8 py-4 text-sm font-medium text-ink transition-opacity disabled:opacity-60"
          >
            {status === "sending" ? "Versturen…" : submitLabel}
            <span aria-hidden className="h-2 w-2 rounded-full bg-saint transition-transform duration-500 group-hover:scale-150" />
          </button>
        </Magnetic>
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-400 md:col-span-2">
          Er ging iets mis. Mail ons direct via {site.email}.
        </p>
      )}
    </form>
  );
}
