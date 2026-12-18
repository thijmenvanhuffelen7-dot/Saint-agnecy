"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "./motion";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** "load": direct bij binnenkomst, "scroll": wanneer de kop in beeld komt */
  trigger?: "load" | "scroll";
  delay?: number;
  /** Blauwe stip achter het laatste woord, zoals in het logo */
  dot?: boolean;
};

export default function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
  trigger = "scroll",
  delay = 0,
  dot = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const lines = text.split("\n");
  let n = 0;

  useGSAP(
    () => {
      if (trigger === "load") return; // via CSS, zie globals.css
      const words = ref.current?.querySelectorAll(".split-inner");
      if (!words?.length) return;
      if (prefersReducedMotion()) {
        gsap.set(words, { y: 0 });
        return;
      }
      gsap.to(words, {
        y: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.07,
        delay,
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={`${trigger === "load" ? "split-load " : ""}${className}`} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => {
        const words = line.split(" ");
        return (
          <span key={li} className="block" aria-hidden>
            {words.map((w, wi) => {
              const last = dot && li === lines.length - 1 && wi === words.length - 1;
              return (
                <span key={wi} className="split-word">
                  <span
                    className="split-inner"
                    style={trigger === "load" ? { animationDelay: `${0.15 + delay + n++ * 0.07}s` } : undefined}
                  >
                    {w}
                    {last && (
                      <span className="ml-[0.05em] inline-block h-[0.15em] w-[0.15em] rounded-full bg-saint align-top" />
                    )}
                  </span>
                  {wi < words.length - 1 && "\u00a0"}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
