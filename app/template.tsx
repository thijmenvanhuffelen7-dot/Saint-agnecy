"use client";

import { useEffect } from "react";
import { useMotion } from "@/components/Providers";
import { ScrollTrigger } from "@/components/motion";

// template.tsx wordt bij elke navigatie opnieuw gemount: hier faden we de zwarte overgang weer uit.
export default function Template({ children }: { children: React.ReactNode }) {
  const { revealPage } = useMotion();
  useEffect(() => {
    revealPage();
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [revealPage]);
  return <>{children}</>;
}
