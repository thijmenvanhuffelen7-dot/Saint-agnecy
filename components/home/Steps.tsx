"use client";

import { useState } from "react";

// Vier stappen als harmonica: de open stap krijgt de ruimte.
export default function Steps({ steps }: { steps: { name: string; body: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ol className="acc rise">
      {steps.map((s, i) => (
        <li key={s.name} className={i === open ? "open" : ""}>
          <button type="button" aria-expanded={i === open} aria-controls={`stap-${i}`} onClick={() => setOpen(i)}>
            {s.name}
          </button>
          <div id={`stap-${i}`} className="acc-body">
            <p>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
