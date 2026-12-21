"use client";

import { useEffect } from "react";

// Sluit het mobiele menu zodra er een link in wordt aangetikt.
export default function MenuCloser() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest(".mob-panel a");
      if (a) a.closest("details")?.removeAttribute("open");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
