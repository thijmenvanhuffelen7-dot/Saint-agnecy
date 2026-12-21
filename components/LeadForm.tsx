"use client";

import { useRef, useState, type FormEvent } from "react";
import { allServices, categories } from "@/lib/services";
import { platforms, revenueOptions, site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const labels: Record<string, string> = {
  naam: "Naam",
  email: "E-mailadres",
  webshop: "Webshop",
  telefoon: "Telefoon",
  platform: "Platform",
  omzet: "Omzet per maand",
  hulp: "Waar wil je hulp bij?",
  bericht: "Bericht",
};

export default function LeadForm({ topic }: { topic?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const doneRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "analyse", ...data }),
      });
      if (res.status === 501) {
        // Nog geen mailservice ingesteld: open het mailprogramma met alles ingevuld.
        const body = Object.entries(labels)
          .map(([k, l]) => `${l}: ${data[k] ?? ""}`)
          .join("\n");
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Aanvraag gratis analyse")}&body=${encodeURIComponent(body)}`;
        setStatus("mailto");
      } else if (res.ok) {
        form.reset();
        setStatus("sent");
      } else {
        throw new Error();
      }
      requestAnimationFrame(() => doneRef.current?.scrollIntoView({ block: "center", behavior: "smooth" }));
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "mailto") {
    return (
      <div ref={doneRef} role="status" className="form klaar">
        <p className="eyebrow">{status === "mailto" ? "Bijna klaar" : "Ontvangen"}</p>
        <p className="big">
          {status === "mailto" ? "Nog één klik." : (
            <>
              Dank je, <span className="grad">we hebben het.</span>
            </>
          )}
        </p>
        <p>
          {status === "mailto"
            ? `Je mailprogramma opent met je gegevens erin. Verstuur die mail, of mail ons direct via ${site.email}.`
            : "Je aanvraag is binnen. Je hoort binnen twee werkdagen van ons."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="form">
      {/* Honeypot tegen spam */}
      <div className="hp" aria-hidden>
        <label htmlFor="website">Laat dit leeg</label>
        <input id="website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="naam">Je naam</label>
          <input className="in" id="naam" name="naam" required autoComplete="name" placeholder="Naam" />
        </div>
        <div className="field">
          <label htmlFor="email">E-mailadres</label>
          <input className="in" id="email" name="email" type="email" required autoComplete="email" placeholder="jij@webshop.nl" />
        </div>
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="webshop">Webshop</label>
          <input className="in" id="webshop" name="webshop" required placeholder="webshop.nl" />
        </div>
        <div className="field">
          <label htmlFor="telefoon">
            Telefoon <span>(optioneel)</span>
          </label>
          <input className="in" id="telefoon" name="telefoon" type="tel" autoComplete="tel" placeholder="+31 6 12345678" />
        </div>
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="platform">Platform</label>
          <select className="in" id="platform" name="platform" required defaultValue="">
            <option value="" disabled>
              Kies er een
            </option>
            {platforms.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="omzet">Omzet per maand</label>
          <select className="in" id="omzet" name="omzet" required defaultValue="">
            <option value="" disabled>
              Kies er een
            </option>
            {revenueOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="hulp">Waar wil je hulp bij?</label>
        <select className="in" id="hulp" name="hulp" required defaultValue={topic ?? ""}>
          <option value="" disabled>
            Kies een dienst
          </option>
          <option>Weet ik nog niet, kijk met me mee</option>
          {categories.map((c) => (
            <optgroup key={c.key} label={c.title}>
              {allServices
                .filter((x) => x.cat === c.key)
                .map((x) => (
                  <option key={x.slug}>{x.title}</option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="bericht">
          Wil je nog iets kwijt? <span>(optioneel)</span>
        </label>
        <textarea className="in" id="bericht" name="bericht" placeholder="Wat loopt goed, wat wil je beter?" />
      </div>

      <button type="submit" className="btn o" disabled={status === "sending"}>
        {status === "sending" ? "Versturen…" : "Gratis analyse aanvragen"}
      </button>
      {status === "error" ? (
        <p role="alert" className="fout">
          Dat ging niet goed. Mail ons via <a href={`mailto:${site.email}`}>{site.email}</a>, dan pakken we het daar op.
        </p>
      ) : (
        <p className="note">We gebruiken je gegevens alleen om je terug te mailen.</p>
      )}
    </form>
  );
}
