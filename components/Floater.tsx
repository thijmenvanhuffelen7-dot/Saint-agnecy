"use client";

import { useEffect, useState } from "react";
import Arrow from "./Arrow";

// Zwevende knop rechtsonder. Verdwijnt zodra het formulier in beeld is.
export default function Floater() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const target = document.getElementById("start");
    if (!target || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.15 });
    io.observe(target);
    return () => io.disconnect();
  }, []);
  return (
    <a href="/#start" className={`floater${hide ? " hide" : ""}`} aria-hidden={hide} tabIndex={hide ? -1 : 0}>
      <span>
        <b>Benieuwd wat je mist?</b>
        <small>Vraag een gratis analyse aan</small>
      </span>
      <i>
        <Arrow />
      </i>
    </a>
  );
}
