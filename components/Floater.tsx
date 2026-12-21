"use client";

import { useEffect, useState } from "react";
import { t } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import Arrow from "./Arrow";

// Zwevende knop rechtsonder. Verdwijnt zodra het formulier in beeld is.
export default function Floater({ lang }: { lang: Lang }) {
  const c = t(lang).floater;
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const target = document.getElementById("start");
    if (!target || !("IntersectionObserver" in window)) {
      setHide(!target);
      return;
    }
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.15 });
    io.observe(target);
    return () => io.disconnect();
  }, []);
  return (
    <a href="#start" className={`floater${hide ? " hide" : ""}`} aria-hidden={hide} tabIndex={hide ? -1 : 0}>
      <span>
        <b>{c.title}</b>
        <small>{c.text}</small>
      </span>
      <i>
        <Arrow />
      </i>
    </a>
  );
}
