"use client";

import { useRef, useState, type FormEvent } from "react";
import { t } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { allServices, categories } from "@/lib/services";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

export default function LeadForm({ lang, topic, mailTool }: { lang: Lang; topic?: string; mailTool?: { label: string; options: string[]; wishLabel: string } }) {
  const f = t(lang).form;
  const [status, setStatus] = useState<Status>("idle");
  const doneRef = useRef<HTMLDivElement>(null);

  const labels: Record<string, string> = {
    naam: f.name,
    email: f.email,
    webshop: f.shop,
    ...(mailTool ? { mailprogramma: mailTool.label, wensen: mailTool.wishLabel } : { telefoon: f.phone, platform: f.platform, omzet: f.revenue, hulp: f.help }),
    bericht: f.message,
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    // De aangetikte punten staan buiten het formulier, maar horen erbij via form="analyse".
    if (mailTool) data.wensen = fd.getAll("wensen").join(", ");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "analyse", taal: lang, ...data }),
      });
      if (res.status === 501) {
        // Nog geen mailservice ingesteld: open het mailprogramma met alles ingevuld.
        const body = Object.entries(labels)
          .map(([k, l]) => `${l}: ${data[k] ?? ""}`)
          .join("\n");
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(f.mailSubject)}&body=${encodeURIComponent(body)}`;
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
        <p className="eyebrow">{status === "mailto" ? f.almost : f.received}</p>
        <p className="big">
          {status === "mailto" ? (
            f.oneClick
          ) : (
            <>
              {f.thanksA} <span className="grad">{f.thanksB}</span>
            </>
          )}
        </p>
        <p>{status === "mailto" ? f.mailtoText : f.thanksText}</p>
      </div>
    );
  }

  const mailField = mailTool && (
    <div className="field">
      <label htmlFor="mailprogramma">{mailTool.label}</label>
      <select className="in" id="mailprogramma" name="mailprogramma" required defaultValue="">
        <option value="" disabled>
          {f.choose}
        </option>
        {mailTool.options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );

  return (
    <form id="analyse" onSubmit={onSubmit} className="form">
      {/* Honeypot tegen spam */}
      <div className="hp" aria-hidden>
        <label htmlFor="website">{f.honeypot}</label>
        <input id="website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="naam">{f.name}</label>
          <input className="in" id="naam" name="naam" required autoComplete="name" placeholder={f.namePh} />
        </div>
        <div className="field">
          <label htmlFor="email">{f.email}</label>
          <input className="in" id="email" name="email" type="email" required autoComplete="email" placeholder={f.emailPh} />
        </div>
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="webshop">{f.shop}</label>
          <input className="in" id="webshop" name="webshop" required placeholder={f.shopPh} />
        </div>
        {mailTool ? (
          mailField
        ) : (
          <div className="field">
            <label htmlFor="telefoon">
              {f.phone} <span>{f.optional}</span>
            </label>
            <input className="in" id="telefoon" name="telefoon" type="tel" autoComplete="tel" placeholder="+31 6 12345678" />
          </div>
        )}
      </div>

      {!mailTool && (
        <div className="row2">
          <div className="field">
            <label htmlFor="platform">{f.platform}</label>
            <select className="in" id="platform" name="platform" required defaultValue="">
              <option value="" disabled>
                {f.choose}
              </option>
              {f.platforms.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="omzet">{f.revenue}</label>
            <select className="in" id="omzet" name="omzet" required defaultValue="">
              <option value="" disabled>
                {f.choose}
              </option>
              {f.revenues.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {!mailTool && (
        <div className="field">
          <label htmlFor="hulp">{f.help}</label>
          <select className="in" id="hulp" name="hulp" required defaultValue={topic ?? ""}>
            <option value="" disabled>
              {f.chooseService}
            </option>
            <option>{f.notSure}</option>
            {categories.map((c) => (
              <optgroup key={c.key} label={c[lang].title}>
                {allServices
                  .filter((x) => x.cat === c.key)
                  .map((x) => (
                    <option key={x.slug}>{x[lang].title}</option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>
      )}

      <div className="field">
        <label htmlFor="bericht">
          {f.message} <span>{f.optional}</span>
        </label>
        <textarea className="in" id="bericht" name="bericht" placeholder={f.messagePh} />
      </div>

      <button type="submit" className="btn o" disabled={status === "sending"}>
        {status === "sending" ? f.sending : f.submit}
      </button>
      {status === "error" ? (
        <p role="alert" className="fout">
          {f.error} <a href={`mailto:${site.email}`}>{lang === "nl" ? "e-mail" : "email"}</a>
          {f.errorAfter}
        </p>
      ) : (
        <p className="note">{f.note}</p>
      )}
    </form>
  );
}
